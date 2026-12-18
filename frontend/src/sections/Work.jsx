
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { getProjects } from '../services/sanityService'
import { sanityClient } from '../lib/sanityClient'
import { createImageUrlBuilder } from '@sanity/image-url'

const imageBuilder = createImageUrlBuilder(sanityClient)

const filters = ['All', 'Video', 'Photography']

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
}

const cardAnimation = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
  exit: {
    opacity: 0,
    y: 15,
    scale: 0.98,
    transition: {
      duration: 0.25,
      ease: 'easeOut',
    },
  },
}

export default function Work() {
  const navigate = useNavigate()

  const [activeFilter, setActiveFilter] = useState('All')
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const data = await getProjects()
        setProjects(data || [])
      } catch (error) {
        console.error('Error fetching projects:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchProjects()
  }, [])

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter(
          (project) =>
            project.category?.toLowerCase() === activeFilter.toLowerCase()
        )

  const openProject = (project) => {
    if (project.slug?.current) {
      navigate(`/projects/${project.slug.current}`)
    }
  }

  return (
    <section id="work" className="bg-[#0a0a0a] px-5 py-28 md:px-12 md:py-36">
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end"
        >
          <div>
            <p className="mb-5 text-xs uppercase tracking-[0.3em] text-orange-500">
              01 / Selected Works
            </p>

            <h2 className="text-5xl font-semibold tracking-[-0.05em] text-white md:text-7xl">
              Things I've
              <br />
              <span className="text-white/35">Created.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-white/45">
            A collection of visual stories, creative experiments and
            moments captured through the lens.
          </p>
        </motion.div>

        {/* Category filters */}
        <div className="mb-10 flex flex-wrap gap-3">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              aria-pressed={activeFilter === filter}
              className={`rounded-full border px-6 py-2.5 text-sm transition-all duration-300 ${
                activeFilter === filter
                  ? 'border-orange-500 bg-orange-500 text-black'
                  : 'border-white/15 text-white/60 hover:border-white/50 hover:text-white'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Project grid */}
        {loading ? (
          <p className="py-16 text-center text-sm text-white/50">
            Loading projects...
          </p>
        ) : filteredProjects.length === 0 ? (
          <p className="py-16 text-center text-sm text-white/50">
            No projects available yet.
          </p>
        ) : (
          <motion.div
            layout
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 items-start gap-5 md:grid-cols-2"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => {
                const imageUrl = project.thumbnail
                  ? imageBuilder
                      .image(project.thumbnail)
                      .width(1400)
                      .url()
                  : null

                return (
                  <motion.article
                    layout
                    key={project._id}
                    variants={cardAnimation}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    onClick={() => openProject(project)}
                    className={`group relative cursor-pointer overflow-hidden bg-[#151515] ${
                      project.featured ? 'md:col-span-2' : ''
                    }`}
                  >
                    <div className="relative">
                      {imageUrl ? (
                        <img
                          src={imageUrl}
                          alt={project.title}
                          loading="lazy"
                          decoding="async"
                          className="block h-auto w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.02] motion-reduce:transform-none motion-reduce:transition-none"
                        />
                      ) : (
                        <div className="flex aspect-video items-center justify-center text-white/40">
                          No thumbnail available
                        </div>
                      )}

                      {/* Image overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent transition-opacity duration-500 group-hover:from-black/90" />

                      {/* Project information */}
                      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 md:p-8">
                        <div className="min-w-0">
                          <p className="mb-3 text-xs uppercase tracking-[0.2em] text-orange-400">
                            {project.shortDescription || project.category}
                          </p>

                          <h3 className="text-2xl font-semibold text-white md:text-3xl">
                            {project.title}
                          </h3>
                        </div>

                        <div className="ml-4 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/40 text-white transition-all duration-300 ease-out group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:border-orange-500 group-hover:bg-orange-500 group-hover:text-black">
                          <ArrowUpRight size={20} />
                        </div>
                      </div>
                    </div>
                  </motion.article>
                )
              })}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Bottom text */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-12 text-center text-xs uppercase tracking-[0.2em] text-white/35"
        >
          More creative work coming soon
        </motion.p>
      </div>
    </section>
  )
}
