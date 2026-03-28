// ProjectLayout — shared wrapper for all three project pages.
// Each project page passes its own `meta` and its MDX content as children.

import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

export type AccentColor = 'passion' | 'structure' | 'bridge'

export interface ProjectMeta {
  title: string
  /** e.g. "Praxis I — Accessibility Design" */
  subtitle: string
  accentColor: AccentColor
  /** One sentence shown in the dark header */
  oneLiner: string
  /** CTMF ids that link to /ctmfs#<id> for the strip at the bottom */
  ctmfIds: { id: string; name: string }[]
}

const accentBg: Record<AccentColor, string> = {
  passion:   'bg-passion',
  structure: 'bg-structure',
  bridge:    'bg-bridge',
}

const accentText: Record<AccentColor, string> = {
  passion:   'text-passion',
  structure: 'text-structure',
  bridge:    'text-bridge',
}

const accentBorder: Record<AccentColor, string> = {
  passion:   'border-passion',
  structure: 'border-structure',
  bridge:    'border-bridge',
}

interface ProjectLayoutProps {
  meta: ProjectMeta
  children: ReactNode
}

export function ProjectLayout({ meta, children }: ProjectLayoutProps) {
  return (
    <div className="pt-16 page-enter">
      {/* ── Dark header ────────────────────────────────────────────────── */}
      <section className="bg-void text-paper py-28 px-8">
        <div className="max-w-4xl mx-auto">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-body text-[11px] uppercase tracking-widest text-muted hover:text-paper transition-colors duration-200 mb-12"
          >
            ← Projects
          </Link>

          <p className="font-body text-[11px] uppercase tracking-[0.2em] text-muted mb-5">
            {meta.subtitle}
          </p>

          <h1 className="font-display text-5xl md:text-6xl font-black leading-[0.95] mb-8">
            {meta.title}
          </h1>

          <div className={`h-px w-14 ${accentBg[meta.accentColor]} mb-8`} />

          <p className="font-body text-lg max-w-xl leading-relaxed" style={{ color: 'var(--clr-paper)', opacity: 0.6 }}>
            {meta.oneLiner}
          </p>
        </div>
      </section>

      {/* ── MDX Content ────────────────────────────────────────────────── */}
      <div className="max-w-4xl mx-auto px-8 py-24 prose-port">
        {children}
      </div>

      {/* ── CTMF reference strip ───────────────────────────────────────── */}
      {meta.ctmfIds.length > 0 && (
        <div className="bg-void border-t border-edge-dk">
          <div className="max-w-4xl mx-auto px-8 py-14">
            <p className="font-body text-[11px] uppercase tracking-[0.2em] text-muted mb-5">
              CTMFs referenced in this project
            </p>
            <div className="flex gap-3 flex-wrap">
              {meta.ctmfIds.map(({ id, name }) => (
                <Link
                  key={id}
                  to={`/ctmfs#${id}`}
                  className={`
                    font-body text-sm border px-5 py-2 rounded-sm transition-all duration-200
                    ${accentBorder[meta.accentColor]} ${accentText[meta.accentColor]}
                    hover:bg-white/5
                  `}
                >
                  {name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
