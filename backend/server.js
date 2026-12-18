
require('dotenv').config()

const express = require('express')
const cors = require('cors')
const multer = require('multer')

const cloudinary = require('./config/cloudinary')
const videoRoutes = require('./routes/videoRoutes')

const app = express()
const authRoutes = require('./routes/authRoutes')
// Middleware
app.use(
  cors({
    origin: [
      'http://localhost:3333',
      'http://localhost:5173',
    ],
  })
)

app.use(express.json())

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
    error.message ===
    'Only MP4, MOV and WebM videos are allowed'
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

app.use('/api/auth', authRoutes)

// Start server
const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
