import { type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useReveal } from '../hooks/useReveal'
import type { ProjectConfig, AccentColor } from '../../site/portfolio.config'

// ── One-Pager Section ─────────────────────────────────────────────────────────
// Always rendered between the hero and the project prose.
// - If onePager images are configured in portfolio.config.ts → shows real images
// - If not yet configured → shows a styled placeholder matching the real layout
// To activate: uncomment the onePager block in portfolio.config.ts and add paths.

type OnePager = NonNullable<ProjectConfig['onePager']>
type AccentVars = { clr: string; glow: string }

function OnePagerSection({ onePager, accent }: { onePager?: OnePager; accent: AccentVars }) {
  const pageLabels = ['Page 1 — Front', 'Page 2 — Back']

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.15 }}
      className="not-prose max-w-4xl mx-auto px-8 pt-16 pb-4"
    >
      {/* Section label */}
      <p
        className="font-body text-xs uppercase tracking-[0.28em] mb-6"
        style={{ color: accent.clr }}
      >
        One-Pager Summary · Double-sided US Letter
      </p>

      {/* Two-column page spread */}
      <div className="grid grid-cols-2 gap-6">
        {pageLabels.map((label, i) => {
          const imgSrc = [onePager?.front, onePager?.back][i]
  ? `${import.meta.env.BASE_URL}${[onePager?.front, onePager?.back][i]}`
  : '';
          const imgAlt = i === 0
            ? (onePager?.altFront ?? 'One-pager front')
            : (onePager?.altBack  ?? 'One-pager back')
          return (
            <div key={label}>
              <p className="font-body text-[11px] uppercase tracking-[0.18em] mb-3 text-muted">{label}</p>
              <div
                className="rounded-xl overflow-hidden"
                style={{
                  background: 'var(--clr-surface)',
                  border: `1px solid ${accent.clr}33`,
                  boxShadow: `0 0 40px ${accent.glow}22, 0 8px 32px rgba(0,0,0,0.35)`,
                }}
              >
                {imgSrc ? (
                  <img
                    src={imgSrc}
                    alt={imgAlt}
                    className="w-full h-auto block"
                    loading="lazy"
                  />
                ) : (
                  /* Placeholder — shown until image paths are added to portfolio.config.ts */
                  <div
                    className="flex flex-col items-center justify-center gap-3"
                    style={{
                      height: 320,
                      background: `${accent.clr}06`,
                      borderRadius: 0,
                    }}
                  >
                    <div
                      className="rounded-lg flex items-center justify-center"
                      style={{
                        width: 48, height: 48,
                        background: `${accent.clr}14`,
                        border: `1.5px dashed ${accent.clr}40`,
                      }}
                    >
                      <span style={{ color: accent.clr, fontSize: 22, opacity: 0.5 }}>+</span>
                    </div>
                    <p className="font-body text-xs text-center leading-relaxed px-8" style={{ color: accent.clr, opacity: 0.45 }}>
                      Add image path in<br />
                      <code style={{ fontFamily: 'monospace', fontSize: 11 }}>portfolio.config.ts → onePager</code>
                    </p>
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Divider before prose */}
      <div className="h-px mt-16" style={{ background: `${accent.clr}18` }} />
    </motion.section>
  )
}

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

      {/* ── One-Pager ─────────────────────────────────────────────────── */}
      {/* Shows real images when onePager is configured in portfolio.config.ts,  */}
      {/* or a styled placeholder until then.                                   */}
      <OnePagerSection onePager={meta.onePager} accent={accent} />

      {/* ── MDX Content ──────────────────────────────────────────────── */}
      <div className="relative max-w-4xl mx-auto px-8 py-24 prose-port overflow-visible">
        {children}
      </div>

      {/* CTMFReference chips inline in the MDX handle all CTMF navigation */}
    </div>
  )
}
