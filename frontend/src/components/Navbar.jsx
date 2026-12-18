
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'
import { sanityClient } from '../lib/sanityClient'
import { createImageUrlBuilder } from '@sanity/image-url'

const imageBuilder = createImageUrlBuilder(sanityClient)

const links = [
  { name: 'Home', href: '#home' },
  { name: 'Work', href: '#work' },
  { name: 'About', href: '#about' },
  { name: 'Contact', href: '#contact' },
]

export default function Navbar({ settings }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const navigate = useNavigate()
  const location = useLocation()

  const logoUrl = settings?.logo
    ? imageBuilder.image(settings.logo).width(300).url()
    : null

  const handleNavigation = (href) => {
    setMenuOpen(false)

    const sectionId = href.replace('#', '')

    if (location.pathname === '/') {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: 'smooth',
      })
    } else {
      navigate('/', {
        state: { scrollTo: sectionId },
      })
    }
  }

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 z-50 w-full px-5 md:px-12"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between border-b border-white/10 py-5">

        {/* Branding */}
        <button
          onClick={() => handleNavigation('#home')}
          className="text-xl font-bold tracking-tight text-white"
        >
          {logoUrl ? (
            <img
              src={logoUrl}
              alt={settings?.siteName || 'Portfolio logo'}
              className="h-10 w-auto object-contain"
            />
          ) : (
            <>
              {settings?.siteName || 'FRAME'}
              <span className="text-orange-500">.</span>
            </>
          )}
        </button>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-9 md:flex">
          {links.map((link) => (
            <button
              key={link.name}
              onClick={() => handleNavigation(link.href)}
              className="text-sm text-white/60 transition-colors duration-300 hover:text-orange-400"
            >
              {link.name}
            </button>
          ))}
        </div>

        {/* Contact button */}
        <button
          onClick={() => handleNavigation('#contact')}
          className="hidden items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm text-white transition-all duration-300 hover:border-orange-500 hover:bg-orange-500 md:flex"
        >
          Let's Talk <ArrowUpRight size={16} />
        </button>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-white md:hidden"
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      {/* Mobile navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute left-0 top-full w-full border-b border-white/10 bg-[#0a0a0a] px-6 py-8 md:hidden"
          >
            {links.map((link, index) => (
              <motion.button
                key={link.name}
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.08 }}
                onClick={() => handleNavigation(link.href)}
                className="block w-full border-b border-white/10 py-4 text-left text-lg text-white/80"
              >
                {link.name}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
