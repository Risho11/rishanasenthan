import { Link } from 'react-router-dom'

// ── Project card data ────────────────────────────────────────────────────────
// Edit the description and subtitle here — these appear on the home page cards.
// The full content lives in content/projects/*.mdx
const projectCards = [
  {
    id:          'lotion',
    title:       'Lotion Dispensing System',
    subtitle:    'Praxis I · Accessibility',
    description: '[One-line description of the project and its scope. Edit in Home.tsx]',
    path:        '/projects/lotion',
    accentClass: 'bg-passion',
  },
  {
    id:          'bridge',
    title:       'CIV102 Bridge Design',
    subtitle:    'CIV102 · Structural Engineering',
    description: '[One-line description of the project and its scope. Edit in Home.tsx]',
    path:        '/projects/bridge',
    accentClass: 'bg-structure',
  },
  {
    id:          'film',
    title:       'Filmography Enabler',
    subtitle:    'Praxis II · Accessibility',
    description: '[One-line description of the project and its scope. Edit in Home.tsx]',
    path:        '/projects/film',
    accentClass: 'bg-bridge',
  },
]

export function Home() {
  return (
    <div className="page-enter">

      {/* ══════════════════════════════════════════════════════════════════
          HERO — dark, full-viewport
          The orbs are decorative only (CSS classes in index.css).
          They hint at the circle-to-square metaphor before the Position page.
      ══════════════════════════════════════════════════════════════════ */}
      <section className="relative min-h-screen bg-void flex items-center overflow-hidden pt-16">

        {/* Ambient orbs — pure CSS, no JS */}
        <div className="orb-warm top-1/2 right-8 -translate-y-1/2 md:right-24" />
        <div className="orb-bridge top-1/3 right-16 md:right-48" />

        <div className="relative z-10 max-w-6xl mx-auto px-8 py-28">
          <p className="font-body text-[11px] uppercase tracking-[0.25em] text-muted mb-10">
            ESC102 — Engineering Design Portfolio · 2026
          </p>

          {/* Name */}
          <h1 className="font-display font-black leading-[0.92] text-paper mb-8"
              style={{ fontSize: 'clamp(3.5rem, 10vw, 7rem)' }}>
            Rishan<br />
            <span className="text-passion">Asenthan</span>
          </h1>

          {/* Tagline — edit this */}
          <p className="font-body text-lg max-w-md leading-relaxed mb-14"
             style={{ color: 'var(--clr-paper)', opacity: 0.55 }}>
            [Your tagline — the passion ↔ structure statement in one or two sentences.
            Edit directly in src/pages/Home.tsx]
          </p>

          {/* CTAs */}
          <div className="flex gap-4 flex-wrap">
            <Link
              to="/position"
              className="inline-flex items-center px-7 py-3.5 bg-passion text-paper font-body text-sm font-medium rounded-sm hover:opacity-90 transition-opacity duration-200"
            >
              My Position
            </Link>
            <Link
              to="/projects/lotion"
              className="inline-flex items-center px-7 py-3.5 font-body text-sm text-paper rounded-sm transition-all duration-200"
              style={{ border: '1px solid rgba(237,233,227,0.20)' }}
              onMouseOver={e => (e.currentTarget.style.borderColor = 'rgba(237,233,227,0.40)')}
              onMouseOut={e  => (e.currentTarget.style.borderColor = 'rgba(237,233,227,0.20)')}
            >
              View Projects →
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="font-body text-[10px] uppercase tracking-[0.2em] text-muted">Scroll</span>
          <div className="w-px h-8"
               style={{ background: 'linear-gradient(to bottom, var(--clr-muted), transparent)' }} />
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          HOW TO READ THIS PORTFOLIO — for the assessor
      ══════════════════════════════════════════════════════════════════ */}
      <section className="bg-surface border-b border-edge">
        <div className="max-w-6xl mx-auto px-8 py-20">
          <div className="max-w-2xl">
            <p className="font-body text-[11px] uppercase tracking-[0.2em] text-muted mb-5">
              Navigation guide
            </p>
            <h2 className="font-display text-4xl font-bold text-ink mb-6 leading-tight">
              How to read this portfolio
            </h2>
            <p className="font-body text-base text-muted leading-loose mb-10">
              [Brief guide for the assessor — explain how your position threads through
              the projects and CTMFs, and where to find specific evidence.
              Edit directly in src/pages/Home.tsx]
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {[
                {
                  label: 'Position',
                  link:  '/position',
                  desc:  'Start here — the lens through which all projects and CTMFs are interpreted.',
                },
                {
                  label: 'Projects',
                  link:  '/projects/lotion',
                  desc:  'Three design experiences with process annotations and CTMF references.',
                },
                {
                  label: 'CTMFs',
                  link:  '/ctmfs',
                  desc:  'Full assessments of tools and frameworks, organised by Frame·Diverge·Converge·Represent.',
                },
              ].map(item => (
                <Link key={item.label} to={item.link} className="group block border-t border-edge pt-5 hover:border-ink transition-colors duration-200">
                  <p className="font-display text-sm font-semibold text-ink mb-2 group-hover:text-passion transition-colors duration-200">
                    {item.label} →
                  </p>
                  <p className="font-body text-sm text-muted leading-relaxed">{item.desc}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          PROJECT CARDS
      ══════════════════════════════════════════════════════════════════ */}
      <section className="bg-canvas">
        <div className="max-w-6xl mx-auto px-8 py-24">
          <p className="font-body text-[11px] uppercase tracking-[0.2em] text-muted mb-14">
            Design projects
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {projectCards.map((project) => (
              <Link
                key={project.id}
                to={project.path}
                className="group block bg-canvas border border-edge hover:border-ink/20 rounded-md p-8 transition-all duration-300 hover:-translate-y-1.5"
              >
                {/* Accent line — color matches project's position in the passion→structure arc */}
                <div className={`h-px w-10 mb-7 ${project.accentClass}`} />

                <p className="font-body text-[10px] uppercase tracking-[0.2em] text-muted mb-3">
                  {project.subtitle}
                </p>
                <h3 className="font-display text-xl font-bold text-ink mb-4 leading-snug">
                  {project.title}
                </h3>
                <p className="font-body text-sm text-muted mb-8 leading-relaxed">
                  {project.description}
                </p>
                <span className="font-body text-sm text-ink group-hover:text-passion transition-colors duration-200">
                  View project →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

    </div>
  )
}
