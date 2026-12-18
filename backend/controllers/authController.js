
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

const login = async (req, res) => {
  try {
    const { password } = req.body

    if (!password) {
      return res.status(400).json({
        success: false,
        message: 'Please enter your upload password',
      })
    }

    const isValid = await bcrypt.compare(
      password,
      process.env.VIDEO_UPLOAD_PASSWORD_HASH
    )

    if (!isValid) {
      return res.status(401).json({
        success: false,
        message: 'Incorrect upload password',
      })
    }

    const token = jwt.sign(
      { purpose: 'video-upload' },
      process.env.JWT_SECRET,
      { expiresIn: '20m' }
    )

    return res.status(200).json({
      success: true,
      message: 'Authentication successful',
      token,
      expiresIn: 1200,
    })
  } catch (error) {
    console.error('Login error:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Authentication failed',
    })
  }
}

module.exports = { login }
