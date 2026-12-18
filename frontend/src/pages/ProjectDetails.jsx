
import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import { PortableText } from '@portabletext/react'
import { createImageUrlBuilder } from '@sanity/image-url'

import { getProjectBySlug } from '../services/sanityService'
import { sanityClient } from '../lib/sanityClient'

const imageBuilder = createImageUrlBuilder(sanityClient)

const getVideoEmbedUrl = (url) => {
  if (!url) return null

  try {
    const parsedUrl = new URL(url)

    if (parsedUrl.hostname.includes('youtube.com')) {
      const videoId = parsedUrl.searchParams.get('v')

      return videoId
        ? `https://www.youtube-nocookie.com/embed/${videoId}`
        : null
    }

    if (parsedUrl.hostname.includes('youtu.be')) {
      return `https://www.youtube-nocookie.com/embed/${parsedUrl.pathname.slice(1)}`
    }

    if (parsedUrl.hostname.includes('vimeo.com')) {
      const videoId = parsedUrl.pathname.split('/').filter(Boolean).pop()

      return videoId
        ? `https://player.vimeo.com/video/${videoId}`
        : null
    }

    return null
  } catch {
    return null
  }
}

function ProjectDetails() {
  const { slug } = useParams()

  const [project, setProject] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProject = async () => {
      setLoading(true)

      try {
        const data = await getProjectBySlug(slug)
        setProject(data)
      } catch (error) {
        console.error('Error fetching project:', error)
        setProject(null)
      } finally {
        setLoading(false)
      }
    }

    fetchProject()
  }, [slug])

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0a0a0a] text-white">
        <p className="text-sm text-white/50">Loading project...</p>
      </div>
    )
  }

  if (!project) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-[#0a0a0a] text-white">
        <h1 className="text-3xl font-semibold">Project not found</h1>

        <Link
          to="/#work"
          className="text-sm text-orange-500 transition hover:text-orange-400"
        >
          Back to projects
        </Link>
      </div>
    )
  }

  const isVideoProject = project.category?.toLowerCase() === 'video'

  const videoUrl = project.videoUrl

  const videoEmbedUrl = getVideoEmbedUrl(videoUrl)

  const isDirectVideo = /\.(mp4|webm|ogg)(\?.*)?$/i.test(videoUrl || '')

  const mainImageUrl = project.thumbnail
    ? imageBuilder.image(project.thumbnail).width(1800).url()
    : null

  const galleryImages = project.gallery || []

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">

      <div className="mx-auto max-w-7xl px-5 pb-24 pt-32 md:px-12 md:pt-36">

        {/* Back navigation */}
        <Link
          to="/#work"
          className="mb-12 inline-flex items-center gap-2 text-sm text-white/50 transition-colors hover:text-orange-500"
        >
          <ArrowLeft size={18} />
          Back to projects
        </Link>

        {/* Project heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-12"
        >
          <p className="mb-5 text-xs uppercase tracking-[0.3em] text-orange-500">
            {project.category}
          </p>

          <h1 className="mb-6 text-4xl font-semibold tracking-[-0.04em] text-white md:text-6xl lg:text-7xl">
            {project.title}
          </h1>

          {project.shortDescription && (
            <p className="max-w-3xl text-base leading-8 text-white/50 md:text-lg">
              {project.shortDescription}
            </p>
          )}
        </motion.div>

        {/* Video project */}
        {isVideoProject && (
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mb-20"
          >
            {videoUrl ? (
              <div className="aspect-video w-full overflow-hidden rounded-xl bg-black">
                {isDirectVideo ? (
                  <video
                    src={videoUrl}
                    controls
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-contain"
                  />
                ) : videoEmbedUrl ? (
                  <iframe
                    src={videoEmbedUrl}
                    title={project.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="h-full w-full"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center p-6 text-center text-white/50">
                    Unsupported video URL. Please use YouTube, Vimeo or a direct video link.
                  </div>
                )}
              </div>
            ) : (
              <div className="flex aspect-video items-center justify-center rounded-xl bg-[#151515] text-white/40">
                No video added yet.
              </div>
            )}
          </motion.section>
        )}

        {/* Photography main image */}
        {!isVideoProject && mainImageUrl && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mb-20"
          >
            <img
              src={mainImageUrl}
              alt={project.title}
              className="max-h-[800px] w-full rounded-xl object-contain"
            />
          </motion.div>
        )}

        {/* Project description */}
        {project.description && (
          <motion.section
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto mb-24 max-w-3xl"
          >
            <p className="mb-5 text-xs uppercase tracking-[0.3em] text-orange-500">
              About the project
            </p>

            <div className="text-base leading-8 text-white/55">
              <PortableText value={project.description} />
            </div>
          </motion.section>
        )}

        {/* Photography gallery */}
        {!isVideoProject && galleryImages.length > 0 && (
          <section>
            <div className="mb-10">
              <p className="mb-4 text-xs uppercase tracking-[0.3em] text-orange-500">
                Behind the lens
              </p>

              <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
                Project Gallery
              </h2>
            </div>

            <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2">
              {galleryImages.map((image, index) => (
                <motion.img
                  key={image.asset._ref}
                  src={imageBuilder.image(image).width(1400).url()}
                  alt={`${project.title} - ${index + 1}`}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="h-auto w-full rounded-xl"
                  loading="lazy"
                />
              ))}
            </div>
          </section>
        )}

        {/* Video project supporting gallery */}
        {isVideoProject && galleryImages.length > 0 && (
          <section>
            <div className="mb-10">
              <p className="mb-4 text-xs uppercase tracking-[0.3em] text-orange-500">
                More visuals
              </p>

              <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
                Project Gallery
              </h2>
            </div>

            <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2">
              {galleryImages.map((image, index) => (
                <motion.img
                  key={image.asset._ref}
                  src={imageBuilder.image(image).width(1400).url()}
                  alt={`${project.title} - ${index + 1}`}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="h-auto w-full rounded-xl"
                  loading="lazy"
                />
              ))}
            </div>
          </section>
        )}

      </div>
    </div>
  )
}

export default ProjectDetails
