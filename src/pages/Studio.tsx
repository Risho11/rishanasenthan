import { motion } from 'framer-motion'
import { projects, CTMF_LINKS_ENABLED, layout } from '../../site/portfolio.config'
import { ctmfs } from '../../site/ctmfs'
import { STRAND_META } from '../../site/strands'
import type { Strand } from '../../site/ctmfs'

// ── Helpers ───────────────────────────────────────────────────────────────────

function Chip({ label, color }: { label: string; color: string }) {
  return (
    <span
      className="inline-flex items-center px-3 py-1 rounded-full font-body text-[11px] uppercase tracking-widest"
      style={{ background: `${color}18`, color, border: `1px solid ${color}30` }}
    >
      {label}
    </span>
  )
}

function SectionLabel({ text }: { text: string }) {
  return (
    <p className="font-body text-xs uppercase tracking-[0.3em] text-muted mb-6" style={{ color: 'var(--clr-purple)' }}>
      {text}
    </p>
  )
}

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="rounded-xl p-6"
      style={{ background: 'var(--clr-surface)', border: '1px solid var(--clr-border)' }}
    >
      {children}
    </div>
  )
}

// ── File map — what each site/ file controls ───────────────────────────────

const FILE_MAP = [
  { path: 'site/portfolio.config.ts', controls: 'Project metadata, site text, feature flags, layout constants' },
  { path: 'site/ctmfs.ts',            controls: 'CTMF card content: explanation, evidence, assessment, images' },
  { path: 'site/ctmf-assignments.ts', controls: 'Which project each CTMF belongs to (primary + all)' },
  { path: 'site/strands.ts',          controls: 'Strand colours and descriptions (Frame / Diverge / Converge / Represent)' },
  { path: 'site/projects/lotion.mdx', controls: 'Lotion project prose, figures, and CTMFReference chips' },
  { path: 'site/projects/bridge.mdx', controls: 'Bridge project prose, figures, and CTMFReference chips' },
  { path: 'site/projects/film.mdx',   controls: 'Film project prose, figures, and CTMFReference chips' },
  { path: 'site/references.mdx',      controls: 'Reference list displayed on /references' },
  { path: 'site/GUIDE.md',            controls: 'Editing guide — start here for a walkthrough of the workflow' },
  { path: 'site/ctmf-map.md',         controls: 'Visual reference for CTMF assignment table (human-readable)' },
]

// ── Main page ─────────────────────────────────────────────────────────────────

export function Studio() {
  const strands = Object.keys(STRAND_META) as Strand[]
  const totalCTMFs = ctmfs.length

  return (
    <div className="pt-16">

      {/* ── Header ─────────────────────────────────────────────────────── */}
      <section className="relative bg-bg dot-grid overflow-hidden py-28 px-8">
        <div className="orb orb-purple" style={{ top: '-15%', right: '5%' }} />
        <div className="relative z-10 max-w-4xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            className="font-body text-xs uppercase tracking-[0.3em] mb-7"
            style={{ color: 'var(--clr-purple)' }}
          >
            Developer Control Panel
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display font-extrabold text-primary leading-[0.9] mb-6"
            style={{ fontSize: 'clamp(3rem, 8vw, 5.5rem)' }}
          >
            Studio
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}
            className="font-body text-base text-muted max-w-md leading-relaxed"
          >
            Live config — reflects the current state of files in <code className="font-mono text-sm text-purple">site/</code>.
            Not linked in the nav — access at <code className="font-mono text-sm text-purple">/studio</code>.
          </motion.p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-8 py-16 space-y-20">

        {/* ── Stats row ──────────────────────────────────────────────────── */}
        <section>
          <SectionLabel text="At a glance" />
          <div className="flex flex-wrap gap-3">
            <Chip label={`${projects.filter(p => p.enabled).length} projects active`} color="var(--clr-purple)" />
            <Chip label={`${projects.filter(p => !p.enabled).length} projects hidden`} color="var(--clr-amber)" />
            <Chip label={`${totalCTMFs} CTMFs`} color="var(--clr-cyan)" />
            <Chip
              label={`CTMF links ${CTMF_LINKS_ENABLED ? 'ON' : 'OFF'}`}
              color={CTMF_LINKS_ENABLED ? 'var(--clr-cyan)' : 'var(--clr-amber)'}
            />
          </div>
        </section>

        {/* ── Projects ───────────────────────────────────────────────────── */}
        <section>
          <SectionLabel text="Projects" />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {projects.map(p => {
              const projectCTMFCount = p.ctmfIds.length
              const accentColors: Record<string, string> = {
                passion: 'var(--clr-passion)',
                purple:  'var(--clr-purple)',
                cyan:    'var(--clr-cyan)',
              }
              const clr = accentColors[p.accentColor]
              return (
                <Card key={p.id}>
                  <div className="flex items-start justify-between mb-3">
                    <div className="w-6 h-0.5" style={{ background: clr }} />
                    <span
                      className="font-body text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full"
                      style={{
                        background: p.enabled ? 'rgba(34,211,238,0.1)' : 'rgba(245,158,11,0.1)',
                        color:      p.enabled ? 'var(--clr-cyan)' : 'var(--clr-amber)',
                      }}
                    >
                      {p.enabled ? 'enabled' : 'hidden'}
                    </span>
                  </div>
                  <p className="font-display text-sm font-bold text-primary mb-1 leading-snug">{p.title}</p>
                  <p className="font-body text-[11px] text-muted mb-3">{p.path}</p>
                  <p className="font-body text-[11px] text-muted">
                    {projectCTMFCount} CTMF{projectCTMFCount !== 1 ? 's' : ''} ·{' '}
                    <span style={{ color: clr }}>{p.accentColor}</span>
                  </p>
                  <p className="font-mono text-[10px] text-dim mt-2">site/projects/{p.id}.mdx</p>
                </Card>
              )
            })}
          </div>
        </section>

        {/* ── CTMF Map ───────────────────────────────────────────────────── */}
        <section>
          <SectionLabel text="CTMF assignment map" />
          <div className="space-y-6">
            {strands.map(strand => {
              const meta = STRAND_META[strand]
              const strandCTMFs = ctmfs.filter(c => c.strand === strand)
              if (strandCTMFs.length === 0) return null
              return (
                <Card key={strand}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-1 h-5 rounded-full" style={{ background: meta.color }} />
                    <p className="font-display text-sm font-bold" style={{ color: meta.color }}>{strand}</p>
                    <p className="font-body text-[11px] text-muted">{meta.desc}</p>
                  </div>
                  <div className="space-y-2">
                    {strandCTMFs.map(ctmf => (
                      <div
                        key={ctmf.id}
                        className="flex items-center justify-between py-2 px-3 rounded-lg"
                        style={{ background: meta.bg }}
                      >
                        <div>
                          <p className="font-body text-sm text-primary">{ctmf.name}</p>
                          <p className="font-mono text-[10px] text-dim">{ctmf.id}</p>
                        </div>
                        <div className="text-right">
                          {ctmf.projects.map(proj => (
                            <p key={proj} className="font-body text-[11px] text-muted">{proj}</p>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              )
            })}
          </div>
        </section>

        {/* ── Layout config ──────────────────────────────────────────────── */}
        <section>
          <SectionLabel text="Layout config (site/portfolio.config.ts → layout)" />
          <Card>
            <pre
              className="font-mono text-xs text-muted leading-relaxed overflow-x-auto"
              style={{ whiteSpace: 'pre-wrap' }}
            >
              {JSON.stringify(layout, null, 2)}
            </pre>
          </Card>
        </section>

        {/* ── File map ───────────────────────────────────────────────────── */}
        <section>
          <SectionLabel text="File map — what lives where" />
          <Card>
            <div className="space-y-0">
              {FILE_MAP.map((row, i) => (
                <div
                  key={row.path}
                  className="flex gap-4 py-3"
                  style={{ borderBottom: i < FILE_MAP.length - 1 ? '1px solid var(--clr-border)' : undefined }}
                >
                  <code className="font-mono text-[11px] text-purple flex-shrink-0 w-56">{row.path}</code>
                  <p className="font-body text-xs text-muted leading-relaxed">{row.controls}</p>
                </div>
              ))}
            </div>
          </Card>
        </section>

      </div>
    </div>
  )
}
