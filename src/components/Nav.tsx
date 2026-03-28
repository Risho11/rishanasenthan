import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const projects = [
  { label: 'Lotion Dispensing System', path: '/projects/lotion' },
  { label: 'CIV102 Bridge Design',     path: '/projects/bridge' },
  { label: 'Filmography Enabler',      path: '/projects/film'   },
]

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `font-body text-sm transition-colors duration-200 ${
    isActive ? 'text-passion' : 'text-paper opacity-60 hover:opacity-100'
  }`

export function Nav() {
  const [projectsOpen, setProjectsOpen] = useState(false)
  const [mobileOpen, setMobileOpen]     = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 nav-backdrop border-b border-edge-dk">
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Wordmark */}
        <Link
          to="/"
          className="font-display text-base font-semibold text-paper hover:text-passion transition-colors duration-200"
        >
          Rishan Asenthan
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          <NavLink to="/position" className={navLinkClass}>
            Position
          </NavLink>

          {/* Projects dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setProjectsOpen(true)}
            onMouseLeave={() => setProjectsOpen(false)}
          >
            <button
              className="font-body text-sm text-paper opacity-60 hover:opacity-100 transition-opacity duration-200 flex items-center gap-1.5"
              aria-haspopup="true"
              aria-expanded={projectsOpen}
            >
              Projects
              <span className="text-[10px] leading-none">▾</span>
            </button>

            {projectsOpen && (
              <div className="absolute top-full right-0 mt-3 bg-void border border-edge-dk rounded-md py-2 min-w-[220px] shadow-lg">
                {projects.map((p) => (
                  <Link
                    key={p.path}
                    to={p.path}
                    className="block px-5 py-2.5 font-body text-sm text-paper opacity-60 hover:opacity-100 hover:bg-white/5 transition-all duration-150"
                    onClick={() => setProjectsOpen(false)}
                  >
                    {p.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <NavLink to="/ctmfs" className={navLinkClass}>
            CTMFs
          </NavLink>

          <NavLink to="/references" className={navLinkClass}>
            References
          </NavLink>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-paper opacity-70 hover:opacity-100 transition-opacity"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        >
          <span className="text-lg">{mobileOpen ? '✕' : '☰'}</span>
        </button>
      </nav>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-void border-t border-edge-dk">
          <div className="max-w-6xl mx-auto px-6 py-6 space-y-4">
            <NavLink
              to="/position"
              className="block font-body text-sm text-paper opacity-70"
              onClick={() => setMobileOpen(false)}
            >
              Position
            </NavLink>
            <p className="font-body text-xs uppercase tracking-widest text-muted pt-2">Projects</p>
            {projects.map((p) => (
              <NavLink
                key={p.path}
                to={p.path}
                className="block font-body text-sm text-paper opacity-70 pl-3"
                onClick={() => setMobileOpen(false)}
              >
                {p.label}
              </NavLink>
            ))}
            <NavLink
              to="/ctmfs"
              className="block font-body text-sm text-paper opacity-70 pt-2"
              onClick={() => setMobileOpen(false)}
            >
              CTMFs
            </NavLink>
            <NavLink
              to="/references"
              className="block font-body text-sm text-paper opacity-70"
              onClick={() => setMobileOpen(false)}
            >
              References
            </NavLink>
          </div>
        </div>
      )}
    </header>
  )
}
