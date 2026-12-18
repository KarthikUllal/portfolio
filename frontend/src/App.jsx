
import { Fragment, useEffect, useState } from 'react'
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom'
import { getSiteSettings } from './services/sanityService'

import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import Work from './sections/Work'
import About from './sections/About'
import Contact from './sections/Contact'
import ProjectDetails from './pages/ProjectDetails'

const defaultSections = [
  { sectionId: 'hero', enabled: true, order: 1 },
  { sectionId: 'work', enabled: true, order: 2 },
  { sectionId: 'about', enabled: true, order: 3 },
  { sectionId: 'contact', enabled: true, order: 4 },
]

function HomePage({ settings }) {
  const configuredSections = defaultSections.map((defaultSection) => {
    const savedSection = settings?.sections?.find(
      (section) => section.sectionId === defaultSection.sectionId
    )

    return savedSection
      ? { ...defaultSection, ...savedSection }
      : defaultSection
  })

  const sortedSections = configuredSections
    .filter((section) => section.enabled !== false)
    .sort((a, b) => a.order - b.order)

  const sectionComponents = {
    hero: <Hero settings={settings} />,
    work: <Work />,
    about: <About settings={settings} />,
    contact: <Contact settings={settings} />,
  }

  return (
    <>
      {sortedSections.map((section) => (
        <Fragment key={section.sectionId}>
          {sectionComponents[section.sectionId]}
        </Fragment>
      ))}
    </>
  )
}

function App() {
  const [settings, setSettings] = useState(null)

  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const data = await getSiteSettings()
        setSettings(data)
      } catch (error) {
        console.error('Error fetching site settings:', error)
      }
    }

    fetchSettings()
  }, [])

  // Scroll to the requested homepage section after navigation
  useEffect(() => {
    if (location.pathname !== '/' || !location.state?.scrollTo) {
      return
    }

    const sectionId = location.state.scrollTo

    const timeout = setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: 'smooth',
      })

      navigate('/', {
        replace: true,
        state: null,
      })
    }, 100)

    return () => clearTimeout(timeout)
  }, [location.pathname, location.state, navigate])

  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      <Navbar settings={settings} />

      <Routes>
        <Route path="/" element={<HomePage settings={settings} />} />
        <Route path="/projects/:slug" element={<ProjectDetails />} />
      </Routes>
    </main>
  )
}

export default App
