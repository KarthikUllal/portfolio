
import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { createImageUrlBuilder } from '@sanity/image-url'
import { sanityClient } from '../lib/sanityClient'

const imageBuilder = createImageUrlBuilder(sanityClient)

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const item = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

export default function Hero({ settings }) {
  const backgroundImage = settings?.heroBackgroundImage
    ? imageBuilder
        .image(settings.heroBackgroundImage)
        .width(2000)
        .url()
    : null

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#0a0a0a] px-5 pb-20 pt-32 md:px-12"
    >
      {/* Background video */}
      {settings?.heroBackgroundVideo && (
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        >
          <source src={settings.heroBackgroundVideo} type="video/mp4" />
        </video>
      )}

      {/* Background image */}
      {!settings?.heroBackgroundVideo && backgroundImage && (
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: `url("${backgroundImage}")` }}
        />
      )}

      {/* Dark overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/80 to-[#0a0a0a]/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-[#0a0a0a]/40" />

      {/* Decorative glow */}
      <div className="pointer-events-none absolute right-[-10%] top-[20%] h-96 w-96 rounded-full bg-orange-600/10 blur-[120px]" />

      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="max-w-5xl"
        >
          <motion.div variants={item} className="mb-8 flex items-center gap-3">
            <span className="h-2 w-2 animate-pulse rounded-full bg-orange-500" />
            <span className="text-xs uppercase tracking-[0.3em] text-white/60">
              Independent Creative Studio
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="whitespace-pre-line text-5xl font-semibold leading-[1.05] tracking-[-0.06em] text-white sm:text-7xl md:text-8xl lg:text-[110px]"
          >
            {settings?.heroHeading || 'WE CREATE VISUALS THAT MOVE YOU.'}
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-8 max-w-lg text-base leading-7 text-white/55 md:text-lg"
          >
            {settings?.heroSubtitle ||
              'Turning ordinary moments into extraordinary visuals. Creative video editing, photography and visual storytelling.'}
          </motion.p>

          <motion.div
            variants={item}
            className="mt-10 flex flex-wrap items-center gap-5"
          >
            <a
              href={settings?.heroButtonLink || '#work'}
              className="group flex items-center gap-3 rounded-full bg-orange-500 px-7 py-4 text-sm font-semibold text-black transition-all duration-300 hover:bg-orange-400"
            >
              {settings?.heroButtonText || 'Explore My Work'}
              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            <a
              href="#about"
              className="text-sm text-white/70 transition-colors hover:text-white"
            >
              Discover more
            </a>
          </motion.div>
        </motion.div>

        {/* Bottom information */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="mt-24 flex flex-col justify-between gap-6 border-t border-white/15 pt-6 sm:flex-row sm:items-center"
        >
          <p className="text-xs uppercase tracking-[0.2em] text-white/40">
            Video Editing / Photography / Visual Design
          </p>

          <a
            href="#work"
            className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-white/60 transition-colors hover:text-orange-400"
          >
            Scroll to explore
            <ArrowDown size={15} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
