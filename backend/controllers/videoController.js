
const cloudinary = require('../config/cloudinary')

const uploadVideo = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Please select a video to upload',
      })
    }

    // Upload original video to Cloudinary
    const uploadResult = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          resource_type: 'video',
          folder: 'portfolio/videos',
        },
        (error, result) => {
          if (error) return reject(error)
          resolve(result)
        }
      )

      stream.end(req.file.buffer)
    })

    // Generate an MP4 delivery URL
    const mp4Url = cloudinary.url(uploadResult.public_id, {
      resource_type: 'video',
      format: 'mp4',
      secure: true,
    })

    return res.status(200).json({
      success: true,
      message: 'Video uploaded successfully',
      video: {
        url: mp4Url,
        originalUrl: uploadResult.secure_url,
        publicId: uploadResult.public_id,
        originalFormat: uploadResult.format,
        duration: uploadResult.duration,
      },
    })
  } catch (error) {
    console.error('Video upload error:', error)

    return res.status(500).json({
      success: false,
      message: 'Video upload failed. Please try another video.',
    })
  }
}

module.exports = { uploadVideo }
