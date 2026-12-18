
require('dotenv').config()

const express = require('express')
const cors = require('cors')
const multer = require('multer')
const helmet = require('helmet')
const rateLimit = require('express-rate-limit')

const videoRoutes = require('./routes/videoRoutes')
const authRoutes = require('./routes/authRoutes')

const app = express()

// Trust Render's reverse proxy
app.set('trust proxy', 1)

// Security headers
app.use(helmet())

// CORS configuration
app.use(
  cors({
    origin: [
      'http://localhost:3333',
      'http://localhost:5173',
      'https://inframecuts.sanity.studio',
    ],
  })
)

// Parse JSON requests
app.use(express.json({ limit: '10kb' }))

// General API rate limiter
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many requests. Please try again later.',
  },
})

// Apply rate limiting to API routes
app.use('/api/', apiLimiter)

// Health check
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Video upload server is running',
  })
})

// Cloudinary connection test
app.get('/api/cloudinary-test', async (req, res) => {
  try {
    const { v2: cloudinary } = require('cloudinary')

    const result = await cloudinary.api.ping()

    res.status(200).json({
      success: true,
      message: 'Cloudinary connected successfully',
      status: result.status,
    })
  } catch (error) {
    console.error('Cloudinary connection error:', error.message)

    res.status(500).json({
      success: false,
      message: 'Cloudinary connection failed',
    })
  }
})

// Authentication routes
app.use('/api/auth', authRoutes)

// Video upload routes
app.use('/api/videos', videoRoutes)

// Handle upload and server errors
app.use((error, req, res, next) => {
  console.error('Server error:', error.message)

  if (error instanceof multer.MulterError) {
    if (error.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({
        success: false,
        message: 'Video size must not exceed 50 MB',
      })
    }

    return res.status(400).json({
      success: false,
      message: error.message,
    })
  }

  if (
    error.message.startsWith('Unsupported video format')
  ) {
    return res.status(400).json({
      success: false,
      message: error.message,
    })
  }

  return res.status(500).json({
    success: false,
    message: 'Something went wrong',
  })
})

// Start server
const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
