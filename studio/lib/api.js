
const API_URL =
  import.meta.env.SANITY_STUDIO_UPLOAD_API_URL ||
  'http://localhost:5000'

// Temporary JWT stored only in memory
let uploadToken = null
let tokenExpiresAt = null

// Authenticate using upload password
export const authenticateUpload = async (password) => {
  const response = await fetch(`${API_URL}/api/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ password }),
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Authentication failed')
  }

  uploadToken = data.token
  tokenExpiresAt = Date.now() + data.expiresIn * 1000

  return data
}

// Check authentication status
export const isUploadAuthenticated = () => {
  if (!uploadToken || !tokenExpiresAt) {
    return false
  }

  if (Date.now() >= tokenExpiresAt) {
    clearUploadSession()
    return false
  }

  return true
}

// Clear authentication session
export const clearUploadSession = () => {
  uploadToken = null
  tokenExpiresAt = null
}

// Upload video using JWT
export const uploadVideo = async (file) => {
  if (!isUploadAuthenticated()) {
    throw new Error(
      'Your upload session has expired. Please authenticate again.'
    )
  }

  const formData = new FormData()
  formData.append('video', file)

  const response = await fetch(`${API_URL}/api/videos/upload`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${uploadToken}`,
    },
    body: formData,
  })

  const data = await response.json()

  if (response.status === 401) {
    clearUploadSession()
  }

  if (!response.ok) {
    throw new Error(data.message || 'Video upload failed')
  }

  return data
}
