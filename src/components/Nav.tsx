import { useState, useEffect, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const projects = [
  { label: 'Lotion Dispensing System', path: '/projects/lotion' },
  { label: 'CIV102 Bridge Design',     path: '/projects/bridge' },
  { label: 'Filmography Enabler',      path: '/projects/film'   },
]

export function Nav() {
  const [scrolled,     setScrolled]     = useState(false)
  const [projectsOpen, setProjectsOpen] = useState(false)
  const [mobileOpen,   setMobileOpen]   = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const location    = useLocation()

  // Close everything on route change
  useEffect(() => {
    setProjectsOpen(false)
    setMobileOpen(false)
  }, [location])

  // Scroll-triggered glass background
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  // Click-outside closes dropdown
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setProjectsOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `font-display text-sm font-medium transition-all duration-200 ${
      isActive
        ? 'text-purple'
        : 'text-muted hover:text-primary'
    }`

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'nav-glass' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Wordmark */}
        <Link
          to="/"
          className="font-display text-base font-bold text-primary hover:text-purple transition-colors duration-200"
        >
          Rishana Senthan
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          <NavLink to="/position" className={linkClass}>Position</NavLink>

          {/* Projects dropdown — click to open, click-outside to close */}
          <div ref={dropdownRef} className="relative">
            <button
              onClick={() => setProjectsOpen(v => !v)}
              className={`font-display text-sm font-medium transition-colors duration-200 flex items-center gap-1.5 ${
                projectsOpen ? 'text-purple' : 'text-muted hover:text-primary'
              }`}
            >
              Projects
              <motion.span
                animate={{ rotate: projectsOpen ? 180 : 0 }}
                transition={{ duration: 0.2 }}
                className="text-[10px]"
              >
                ▾
              </motion.span>
            </button>

            <AnimatePresence>
              {projectsOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{  opacity: 0, y: -8, scale: 0.97 }}
                  transition={{ duration: 0.18, ease: 'easeOut' }}
                  className="absolute top-full right-0 mt-3 bg-surface rounded-xl py-2 min-w-[220px]"
                  style={{ boxShadow: '0 24px 64px rgba(0,0,0,0.6), 0 0 0 1px rgba(139,92,246,0.1)' }}
                >
                  {projects.map((p) => (
                    <Link
                      key={p.path}
                      to={p.path}
                      className="block px-5 py-2.5 font-body text-sm text-muted hover:text-primary hover:bg-surface2 transition-all duration-150"
                    >
                      {p.label}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <NavLink to="/ctmfs"      className={linkClass}>CTMFs</NavLink>
          <NavLink to="/references" className={linkClass}>References</NavLink>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-muted hover:text-primary transition-colors p-2"
          onClick={() => setMobileOpen(v => !v)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        >
          <motion.div animate={mobileOpen ? 'open' : 'closed'}>
            <span className="text-lg font-light">{mobileOpen ? '✕' : '☰'}</span>
          </motion.div>
        </button>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{  opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden nav-glass overflow-hidden"
          >
            <div className="max-w-6xl mx-auto px-6 py-6 space-y-1">
              <NavLink to="/position"  className="block py-3 font-display text-sm text-muted hover:text-primary transition-colors">Position</NavLink>
              <p className="pt-3 pb-1 font-body text-[11px] uppercase tracking-widest text-dim">Projects</p>
              {projects.map((p) => (
                <NavLink key={p.path} to={p.path} className="block py-2.5 font-display text-sm text-muted hover:text-purple transition-colors pl-4">
                  {p.label}
                </NavLink>
              ))}
              <NavLink to="/ctmfs"      className="block py-3 font-display text-sm text-muted hover:text-primary transition-colors">CTMFs</NavLink>
              <NavLink to="/references" className="block py-3 font-display text-sm text-muted hover:text-primary transition-colors">References</NavLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
