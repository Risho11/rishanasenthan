import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ctmfs, type Strand } from '../data/ctmfs'

// ─────────────────────────────────────────────────────────────────────────────
// CTMFs page — filterable by FDCR strand.
// Content is in src/data/ctmfs.ts (not MDX) — edit CTMF text there.
// ─────────────────────────────────────────────────────────────────────────────

type Filter = 'All' | Strand

const filters: Filter[] = ['All', 'Frame', 'Diverge', 'Converge', 'Represent']

const strandMeta: Record<Strand, { color: string; bg: string; desc: string }> = {
  Frame:     { color: 'var(--clr-passion)', bg: 'var(--clr-passion-glow)', desc: 'Identifying and shaping the design opportunity' },
  Diverge:   { color: 'var(--clr-purple)',  bg: 'var(--clr-purple-glow)',  desc: 'Generating a wide range of ideas without narrowing' },
  Converge:  { color: 'var(--clr-cyan)',    bg: 'var(--clr-cyan-glow)',    desc: 'Making defensible decisions and narrowing the space' },
  Represent: { color: 'var(--clr-amber)',   bg: 'var(--clr-amber-glow)',   desc: 'Communicating design work clearly to all audiences' },
}

const filterColors: Record<Filter, { active: string; border: string }> = {
  All:       { active: 'var(--clr-purple)',  border: 'var(--clr-purple)' },
  Frame:     { active: 'var(--clr-passion)', border: 'var(--clr-passion)' },
  Diverge:   { active: 'var(--clr-purple)',  border: 'var(--clr-purple)' },
  Converge:  { active: 'var(--clr-cyan)',    border: 'var(--clr-cyan)' },
  Represent: { active: 'var(--clr-amber)',   border: 'var(--clr-amber)' },
}

// Editorial list row — no card borders, pure typography + colour
function CTMFRow({ id, name, strand, projects, explanation, evidence, assessment, bestUsedWhen, index }: (typeof ctmfs)[0] & { index: number }) {
  const [expanded, setExpanded] = useState(false)
  const meta = strandMeta[strand]
  const num = String(index + 1).padStart(2, '0')

  return (
    <motion.article
      layout
      id={id}
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 10 }}
      transition={{ duration: 0.22, delay: Math.min(index * 0.04, 0.3) }}
      className="scroll-mt-24 border-b"
      style={{ borderBottomColor: 'rgba(139,92,246,0.12)' }}
    >
      <button
        onClick={() => setExpanded(v => !v)}
        className="w-full text-left py-6 flex items-start gap-5 group rounded-lg transition-colors duration-150 hover:bg-white/[0.025] px-3 -mx-3"
      >
        {/* Index number */}
        <span
          className="font-display text-2xl font-black flex-shrink-0 w-9 leading-none pt-0.5 transition-opacity duration-200"
          style={{ color: meta.color, opacity: expanded ? 1 : 0.36 }}
        >
          {num}
        </span>

        {/* Name + one-line preview */}
        <div className="flex-1 min-w-0">
          <h3 className="font-display text-lg font-bold text-primary leading-snug mb-1.5 group-hover:text-white transition-colors duration-150">
            {name}
          </h3>
          <p className="font-body text-sm text-muted leading-relaxed line-clamp-1 pr-4">
            {explanation}
          </p>
        </div>

        {/* Strand badge + project chips */}
        <div className="hidden sm:flex flex-col items-end gap-2 flex-shrink-0">
          <span
            className="font-display text-[10px] font-bold uppercase tracking-[0.18em] px-2.5 py-1 rounded"
            style={{ background: meta.bg, color: meta.color }}
          >
            {strand}
          </span>
          <div className="flex gap-1 flex-wrap justify-end">
            {projects.map(p => (
              <span
                key={p}
                className="font-body text-[10px] text-dim px-2 py-0.5 rounded"
                style={{ background: 'rgba(255,255,255,0.06)' }}
              >
                {p}
              </span>
            ))}
          </div>
        </div>

        {/* Chevron */}
        <motion.span
          animate={{ rotate: expanded ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="flex-shrink-0 text-sm mt-1.5"
          style={{ color: meta.color, opacity: 0.7 }}
        >
          ▾
        </motion.span>
      </button>

      {/* Expanded detail panel */}
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div
              className="ml-14 mb-8 mt-2 p-5 rounded-xl grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5"
              style={{
                background: `rgba(139,92,246,0.05)`,
                borderLeft: `2px solid ${meta.color}`,
              }}
            >
              {[
                { label: 'What it is',      text: explanation },
                { label: 'Evidence of use', text: evidence },
                { label: 'Assessment',      text: assessment },
                ...(bestUsedWhen ? [{ label: 'Best used when', text: bestUsedWhen }] : []),
              ].map(({ label, text }) => (
                <div key={label}>
                  <p
                    className="font-body text-[10px] uppercase tracking-[0.2em] mb-1.5"
                    style={{ color: meta.color }}
                  >
                    {label}
                  </p>
                  <p className="font-body text-sm text-muted leading-relaxed">{text}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  )
}

export function CTMFs() {
  const [active, setActive] = useState<Filter>('All')

  const filtered = active === 'All' ? ctmfs : ctmfs.filter(c => c.strand === active)

  return (
    <div className="pt-16">

      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="relative dot-grid overflow-hidden py-36 px-8">
        <div className="orb orb-purple" style={{ top: '-10%', right: '5%' }} />
        <div className="orb orb-cyan"   style={{ bottom: '-20%', left: '10%' }} />

        <div className="relative z-10 max-w-4xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            className="font-body text-xs uppercase tracking-[0.3em] text-purple mb-7"
          >
            Concepts, Tools, Models &amp; Frameworks
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display font-extrabold text-primary leading-[0.9] mb-8"
            style={{ fontSize: 'clamp(3rem, 8vw, 6rem)' }}
          >
            <span className="gradient-text-purple">CTMFs</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}
            className="font-body text-lg text-muted max-w-xl leading-loose"
          >
            [Intro — your philosophy around CTMF selection and how these tools connect to
            your position. Edit in src/pages/CTMFs.tsx]
          </motion.p>
        </div>
      </section>

      {/* ── Strand info strip — color only, no badges ───────────── */}
      <div>
        <div className="max-w-5xl mx-auto px-8 py-10 grid grid-cols-2 md:grid-cols-4 gap-8">
          {(Object.entries(strandMeta) as [Strand, typeof strandMeta[Strand]][]).map(([strand, meta]) => (
            <button
              key={strand}
              onClick={() => setActive(strand)}
              className="text-left group transition-all duration-200"
              style={{ opacity: active === 'All' || active === strand ? 1 : 0.35 }}
            >
              {/* Color bar — the only visual accent */}
              <div
                className="h-0.5 w-8 mb-4 transition-all duration-300 group-hover:w-12"
                style={{ background: meta.color }}
              />
              <p className="font-display text-sm font-bold mb-1.5" style={{ color: meta.color }}>{strand}</p>
              <p className="font-body text-xs text-muted leading-snug">{meta.desc}</p>
            </button>
          ))}
        </div>
      </div>

      {/* ── Filter tabs ──────────────────────────────────────────── */}
      <div className="max-w-5xl mx-auto px-8 pt-10 pb-4">
        <div className="flex gap-2 flex-wrap">
          {filters.map((f) => {
            const isActive = active === f
            const col = filterColors[f]
            return (
              <button
                key={f}
                onClick={() => setActive(f)}
                className="font-display text-sm font-semibold px-5 py-2 rounded-full transition-all duration-200"
                style={{
                  background:   isActive ? col.active : 'var(--clr-surface)',
                  color:        isActive ? '#fff' : 'var(--clr-text2)',
                  border:       `1px solid ${isActive ? col.border : 'var(--clr-border)'}`,
                  boxShadow:    isActive ? `0 0 20px ${col.active}55` : 'none',
                }}
              >
                {f}
                <span className="ml-2 text-xs opacity-60">
                  {f === 'All' ? ctmfs.length : ctmfs.filter(c => c.strand === f).length}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* ── CTMF List ────────────────────────────────────────────── */}
      <div className="max-w-5xl mx-auto px-8 pb-28">
        {/* Count line */}
        <div className="flex items-center justify-between py-4 mb-2 border-b" style={{ borderColor: 'rgba(139,92,246,0.15)' }}>
          <p className="font-body text-xs uppercase tracking-[0.2em] text-dim">
            {filtered.length} {filtered.length === 1 ? 'ctmf' : 'ctmfs'}
            {active !== 'All' && (
              <span style={{ color: filterColors[active].active }}> · {active}</span>
            )}
          </p>
        </div>
        <motion.div layout>
          <AnimatePresence mode="popLayout">
            {filtered.map((ctmf, i) => (
              <CTMFRow key={ctmf.id} {...ctmf} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  )
}
