import { type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useReveal } from '../hooks/useReveal'
import type { ProjectConfig, AccentColor } from '../portfolio.config'

// ProjectMeta is now an alias for ProjectConfig so project pages can pass
// their config entry directly without any local re-declaration.
export type ProjectMeta = ProjectConfig

const accentVars: Record<AccentColor, { clr: string; glow: string }> = {
  passion: { clr: 'var(--clr-passion)', glow: 'var(--clr-passion-glow)' },
  purple:  { clr: 'var(--clr-purple)',  glow: 'var(--clr-purple-glow)'  },
  cyan:    { clr: 'var(--clr-cyan)',    glow: 'var(--clr-cyan-glow)'    },
}

export function ProjectLayout({ meta, children }: { meta: ProjectMeta; children: ReactNode }) {
  useReveal()
  const accent = accentVars[meta.accentColor]

  return (
    <div className="pt-16">

      {/* ── Hero header ──────────────────────────────────────────────── */}
      <section className="relative bg-bg dot-grid overflow-hidden py-36 px-8 min-h-[60vh] flex items-end">
        <div className="orb orb-purple" style={{ top: '-15%', right: '0%' }} />
        <div
          className="orb"
          style={{
            width: 500, height: 500,
            top: '-10%', right: '15%',
            background: `radial-gradient(circle, ${accent.glow} 0%, transparent 70%)`,
            animation: 'floatA 12s ease-in-out infinite',
          }}
        />

        <div className="relative z-10 max-w-4xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link
              to="/"
              className="inline-flex items-center gap-2 font-body text-xs uppercase tracking-widest text-muted hover:text-primary transition-colors duration-200 mb-14 group"
            >
              <span className="group-hover:-translate-x-1 transition-transform duration-200">←</span>
              All projects
            </Link>

            <p className="font-body text-xs uppercase tracking-[0.25em] mb-5" style={{ color: accent.clr }}>
              {meta.subtitle}
            </p>

            <h1
              className="font-display font-extrabold text-primary leading-[0.9] mb-8"
              style={{ fontSize: 'clamp(2.8rem, 7vw, 5.5rem)' }}
            >
              {meta.title}
            </h1>

            <div className="h-0.5 w-16 mb-8" style={{ background: accent.clr }} />

            <p className="font-body text-lg text-muted max-w-xl leading-relaxed">
              {meta.oneLiner}
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── MDX Content ──────────────────────────────────────────────── */}
      <div className="max-w-4xl mx-auto px-8 py-24 prose-port">
        {children}
      </div>

      {/* CTMFReference chips inline in the MDX handle all CTMF navigation */}
    </div>
  )
}
