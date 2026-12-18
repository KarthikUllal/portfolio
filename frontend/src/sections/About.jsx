
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { PortableText } from '@portabletext/react'
import { sanityClient } from '../lib/sanityClient'
import { createImageUrlBuilder } from '@sanity/image-url'

const imageBuilder = createImageUrlBuilder(sanityClient)

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function About({ settings }) {
  const aboutImage = settings?.aboutImage
    ? imageBuilder.image(settings.aboutImage).width(1000).url()
    : null

  const skills = settings?.skills || []
  const stats = settings?.statistics || []

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#101010] px-5 py-28 md:px-12 md:py-36"
    >
      <div className="pointer-events-none absolute -left-40 top-40 h-96 w-96 rounded-full bg-orange-600/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <p className="mb-5 text-xs uppercase tracking-[0.3em] text-orange-500">
            02 / About Me
          </p>

          <h2 className="max-w-5xl text-5xl font-semibold leading-[1.1] tracking-[-0.05em] text-white md:text-7xl">
            {settings?.aboutHeading || 'Not just editing. Creating an experience.'}
          </h2>
        </motion.div>

        {/* Main content */}
        <div className="mt-16 grid gap-12 md:grid-cols-2 md:items-center">

          {/* Profile image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="group relative"
          >
            <div className="aspect-[4/5] overflow-hidden bg-[#1c1c1c]">
              {aboutImage && (
                <img
                  src={aboutImage}
                  alt="Creative professional portrait"
                  loading="lazy"
                  className="h-full w-full object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                />
              )}
            </div>

            <div className="absolute -bottom-5 -right-3 border border-orange-500 bg-orange-500 px-5 py-4 text-sm font-semibold text-black md:-right-5">
              Creative Mind. Visual Soul.
            </div>
          </motion.div>

          {/* Description */}
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="md:pl-10"
          >
            <div className="text-lg leading-9 text-white/65 md:text-xl">
              {settings?.aboutDescription?.length > 0 ? (
                <PortableText value={settings.aboutDescription} />
              ) : (
                <p>
                  I believe every image has a story, and every frame has
                  the power to create an emotion.
                </p>
              )}
            </div>

            {/* Skills */}
            <div className="mt-10">
              <p className="mb-5 text-xs uppercase tracking-[0.25em] text-white/40">
                What I Do
              </p>

              <div className="flex flex-wrap gap-3">
                {skills.map((skill, index) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.08 }}
                    className="border border-white/15 px-4 py-3 text-sm text-white/65 transition-colors duration-300 hover:border-orange-500 hover:text-orange-400"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>

            <a
              href="#contact"
              className="group mt-10 inline-flex items-center gap-3 text-sm font-medium text-orange-400"
            >
              Let's create something together
              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </motion.div>
        </div>

        {/* Statistics */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.15 } },
          }}
          className="mt-28 grid grid-cols-1 border-t border-white/10 sm:grid-cols-3"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat._key || stat.label}
              variants={reveal}
              className="border-b border-white/10 py-10 sm:border-b-0 sm:border-r sm:px-8 sm:first:pl-0 last:border-r-0"
            >
              <h3 className="text-5xl font-semibold tracking-tight text-white md:text-6xl">
                {stat.value}
              </h3>

              <p className="mt-3 text-xs uppercase tracking-[0.2em] text-white/40">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}
