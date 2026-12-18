
import { useState } from 'react'
import { set } from 'sanity'
import { Stack, Text, TextInput, Button, Card } from '@sanity/ui'

import {
  authenticateUpload,
  isUploadAuthenticated,
  clearUploadSession,
  uploadVideo,
} from '../lib/api'

import './VideoUploadInput.css'

export default function VideoUploadInput(props) {
  const { value, onChange, readOnly } = props

  const [password, setPassword] = useState('')
  const [authenticated, setAuthenticated] = useState(
    isUploadAuthenticated()
  )
  const [authenticating, setAuthenticating] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [message, setMessage] = useState('')
  const [messageTone, setMessageTone] = useState('primary')

  const handleAuthenticate = async () => {
    if (!password.trim()) {
      setMessage('Please enter the upload password.')
      setMessageTone('caution')
      return
    }

    try {
      setAuthenticating(true)
      setMessage('Authenticating...')
      setMessageTone('primary')

      await authenticateUpload(password)

      setAuthenticated(true)
      setPassword('')

      setMessage('Authentication successful. You can now upload videos.')
      setMessageTone('positive')
    } catch (error) {
      setMessage(error.message || 'Authentication failed')
      setMessageTone('critical')
    } finally {
      setAuthenticating(false)
    }
  }

  const handleLogout = () => {
    clearUploadSession()
    setAuthenticated(false)
    setPassword('')

    setMessage('Upload session ended.')
    setMessageTone('primary')
  }

  const handleUpload = async (event) => {
    const file = event.target.files?.[0]

    if (!file) return

    if (!isUploadAuthenticated()) {
      setAuthenticated(false)
      setMessage('Your upload session has expired. Please authenticate again.')
      setMessageTone('caution')
      event.target.value = ''
      return
    }

    try {
      setUploading(true)
      setMessage('Uploading video to Cloudinary...')
      setMessageTone('primary')

      const data = await uploadVideo(file)

      onChange(set(data.video.url))

      setMessage('Video uploaded successfully!')
      setMessageTone('positive')
    } catch (error) {
      setAuthenticated(isUploadAuthenticated())
      setMessage(error.message || 'Video upload failed')
      setMessageTone('critical')
    } finally {
      setUploading(false)
      event.target.value = ''
    }
  }

  return (
    <div className="video-upload-container">

      {/* Authentication Card */}
      <div className="video-upload-card">
        <div className="video-upload-heading">
          <Text size={2} weight="semibold">
            Video Upload Authentication
          </Text>

          <Text size={1} muted>
            Authenticate to enable video uploads to Cloudinary.
          </Text>
        </div>

        {!authenticated ? (
          <div className="video-upload-section">
            <TextInput
              type="password"
              value={password}
              onChange={(event) =>
                setPassword(event.currentTarget.value)
              }
              placeholder="Enter upload password"
              disabled={authenticating || uploading || readOnly}
            />

            <Button
              className="video-upload-button"
              text="Authenticate"
              tone="primary"
              onClick={handleAuthenticate}
              disabled={authenticating || uploading || readOnly}
              loading={authenticating}
            />
          </div>
        ) : (
          <div className="video-upload-section">
            <Card padding={3} radius={2} tone="positive">
              <Text size={1}>
                Authenticated. Your upload session is valid for 20 minutes.
              </Text>
            </Card>

            <Button
              text="End Upload Session"
              mode="ghost"
              tone="critical"
              onClick={handleLogout}
              disabled={uploading || readOnly}
            />
          </div>
        )}
      </div>

      {/* Video Upload Card */}
      <div className="video-upload-card">
        <div className="video-upload-heading">
          <Text size={2} weight="semibold">
            Upload Project Video
          </Text>

          <Text size={1} muted>
            Select a video to upload directly to Cloudinary.
          </Text>
        </div>

        <div className="video-upload-section">
          <input
            className="video-upload-file"
            type="file"
            accept="video/*"
            onChange={handleUpload}
            disabled={!authenticated || uploading || readOnly}
          />

          <Text size={1} muted>
            Maximum file size: 50 MB. Supported formats depend on the backend.
          </Text>
        </div>

        {uploading && (
          <Card padding={3} radius={2} tone="primary">
            <Text size={1}>
              Uploading video to Cloudinary...
            </Text>
          </Card>
        )}

        {value && (
          <div className="video-upload-section">
            <Text size={1} weight="medium">
              Current Video URL
            </Text>

            <TextInput value={value} readOnly />

            <Button
              as="a"
              href={value}
              target="_blank"
              rel="noopener noreferrer"
              text="Preview uploaded video"
              mode="ghost"
            />
          </div>
        )}
      </div>

      {/* Status Message */}
      {message && (
        <Card padding={3} radius={2} tone={messageTone}>
          <Text size={1}>{message}</Text>
        </Card>
      )}

    </div>
  )
}
