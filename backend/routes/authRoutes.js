
const express = require('express')
const rateLimit = require('express-rate-limit')

const { login } = require('../controllers/authController')

const router = express.Router()

// Limit login attempts to 5 per 15 minutes
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many login attempts. Please try again after 15 minutes.',
  },
})

router.post('/login', loginLimiter, login)

module.exports = router
