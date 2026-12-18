
const express = require('express')
const multer = require('multer')

const { uploadVideo } = require('../controllers/videoController')
const { verifyUploadToken } = require('../middlewares/authMiddleware')

const router = express.Router()

// Store uploaded files in memory
const storage = multer.memoryStorage()

// Allowed video formats
const allowedTypes = [
  'video/mp4',
  'video/quicktime',       // MOV
  'video/webm',
  'video/x-msvideo',       // AVI
  'video/avi',
  'video/x-matroska',      // MKV
  'video/mpeg',
  'video/3gpp',
  'video/x-m4v',
]

// Validate video file type
const fileFilter = (req, file, cb) => {
  if (allowedTypes.includes(file.mimetype)) {
    return cb(null, true)
  }

  cb(
    new Error(
      'Unsupported video format. Please upload MP4, MOV, WebM, AVI, MKV, MPEG or M4V.'
    )
  )
}

// Configure Multer
const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 50 * 1024 * 1024,
  },
})

// Protected video upload route
router.post(
  '/upload',
  verifyUploadToken,
  upload.single('video'),
  uploadVideo
)

module.exports = router
