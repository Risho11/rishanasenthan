import { useState, useEffect, useCallback } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ctmfs, type Strand } from '../data/ctmfs'
import { CTMF_LINKS_ENABLED } from '../portfolio.config'

// ─────────────────────────────────────────────────────────────────────────────
// /projects/ctmfs — two sections:
//
//  1. Intro  — natural height, two-column (title left · FDCR right)
//  2. Carousel — exactly (100vh − NAV_H) tall, snaps into view via CSS
//
// Scroll "lock" = CSS scroll-snap on the document. Nothing to do with cards.
// Card navigation = ↑ / ↓ arrow buttons and keyboard arrows only.
// ─────────────────────────────────────────────────────────────────────────────

const NAV_H = 64

type Filter = Strand
const filters: Filter[] = ['Frame', 'Diverge', 'Converge', 'Represent']

const strandMeta: Record<Strand, { color: string; raw: string; bg: string; desc: string }> = {
  Frame:     { color: 'var(--clr-passion)', raw: '#FF4D6D', bg: 'rgba(255,77,109,0.08)',  desc: 'Identifying and shaping the design opportunity.' },
  Diverge:   { color: 'var(--clr-purple)',  raw: '#8B5CF6', bg: 'rgba(139,92,246,0.08)',  desc: 'Generating a wide range of ideas without premature closure.' },
  Converge:  { color: 'var(--clr-cyan)',    raw: '#22D3EE', bg: 'rgba(34,211,238,0.07)',  desc: 'Making defensible decisions and narrowing the design space.' },
  Represent: { color: 'var(--clr-amber)',   raw: '#F59E0B', bg: 'rgba(245,158,11,0.07)',  desc: 'Communicating design work clearly to all audiences.' },
}

const projectLabels: Record<string, string> = {
  '/projects/lotion': 'Lotion Dispensing',
  '/projects/bridge': 'Bridge Design',
  '/projects/film':   'Filmography Enabler',
}

const slideVariants = {
  enter:  (dir: number) => ({ y: dir > 0 ? '100%' : '-100%', opacity: 0 }),
  center:               ({ y: 0,                               opacity: 1 }),
  exit:   (dir: number) => ({ y: dir > 0 ? '-100%' : '100%', opacity: 0 }),
}

// ── Arrow button ──────────────────────────────────────────────────────────────
function ArrowBtn({ onClick, disabled, up, raw }: {
  onClick: () => void; disabled: boolean; up: boolean; raw: string
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={up ? 'Previous CTMF' : 'Next CTMF'}
      className="flex items-center justify-center select-none transition-all duration-150 active:scale-90"
      style={{
        width: 46, height: 46, borderRadius: 12,
        background: 'rgba(10,8,26,0.82)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        border: `1.5px solid ${disabled ? 'rgba(255,255,255,0.06)' : raw + '60'}`,
        boxShadow: disabled ? 'none' : `0 0 14px ${raw}38, 0 2px 8px rgba(0,0,0,0.5)`,
        opacity: disabled ? 0.18 : 1,
        cursor: disabled ? 'default' : 'pointer',
        pointerEvents: disabled ? 'none' : 'auto',
      }}
      onMouseEnter={e => { if (!disabled) (e.currentTarget as HTMLButtonElement).style.borderColor = raw + 'bb' }}
      onMouseLeave={e => { if (!disabled) (e.currentTarget as HTMLButtonElement).style.borderColor = raw + '60' }}
    >
      <span style={{ color: disabled ? 'rgba(255,255,255,0.18)' : raw, fontSize: 15, lineHeight: 1 }}>
        {up ? '↑' : '↓'}
      </span>
    </button>
  )
}

// ── Card interior ─────────────────────────────────────────────────────────────
function CTMFCard({ ctmf }: { ctmf: typeof ctmfs[0] }) {
  const { id, name, strand, projects, explanation, evidence, assessment, bestUsedWhen, evidenceImages, projectPath } = ctmf
  const m = strandMeta[strand]
  const backLabel = projectPath ? (projectLabels[projectPath] ?? 'Project') : null

  return (
    <div id={id} className="flex w-full h-full min-h-0 overflow-hidden">

      {/* ── LEFT: image ─────────────────────────────────────────── */}
      <div
        className="flex-shrink-0 flex flex-col gap-3"
        style={{ flex: '0 0 32%', padding: '1.25rem', borderRight: `1px solid ${m.raw}15` }}
      >
        {/* Image box — flex-1 but capped so it doesn't balloon on tall windows */}
        <div
          className="rounded-lg overflow-hidden relative"
          style={{ flex: 1, maxHeight: '240px', border: `1px solid ${m.raw}20` }}
        >
          {evidenceImages && evidenceImages.length > 0 ? (
            <img
              src={evidenceImages[0].src}
              alt={evidenceImages[0].caption}
              className="absolute inset-0 w-full h-full object-cover"
            />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2"
                 style={{ background: m.bg }}>
              <p className="font-display text-xs font-semibold" style={{ color: m.color, opacity: 0.4 }}>
                Evidence figure
              </p>
              <p className="font-body text-[10px] text-dim text-center leading-snug px-4">
                Add via <code>evidenceImages</code> in ctmfs.ts
              </p>
            </div>
          )}
        </div>

        {/* Caption */}
        {evidenceImages?.[0]?.caption && (
          <p className="font-body text-[11px] text-dim leading-snug flex-shrink-0">
            {evidenceImages[0].caption}
          </p>
        )}

        {/* Back to project */}
        {projectPath && CTMF_LINKS_ENABLED && (
          <Link
            to={`${projectPath}#${id}`}
            className="flex-shrink-0 font-body text-xs flex items-center gap-1 group transition-opacity duration-150"
            style={{ color: m.color, opacity: 0.6 }}
            onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.opacity = '1'}
            onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.opacity = '0.6'}
          >
            <span className="group-hover:-translate-x-0.5 transition-transform duration-150 inline-block">←</span>
            Back to {backLabel}
          </Link>
        )}
      </div>

      {/* ── RIGHT: text ─────────────────────────────────────────── */}
      <div className="flex-1 min-w-0 overflow-y-auto flex flex-col gap-4" style={{ padding: '1.25rem 1.5rem' }}>

        {/* Header */}
        <div className="flex-shrink-0">
          <p className="font-body text-[10px] uppercase tracking-[0.24em] mb-2 flex items-center gap-2.5"
             style={{ color: m.color }}>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold"
                  style={{ background: m.bg, border: `1px solid ${m.raw}35` }}>
              {strand}
            </span>
            {projects.join(' · ')}
          </p>
          <h2 className="font-display font-extrabold text-primary leading-[0.95]"
              style={{ fontSize: 'clamp(1.1rem, 2vw, 1.75rem)' }}>
            {name}
          </h2>
        </div>

        {/* Divider */}
        <div className="h-px flex-shrink-0" style={{ background: `${m.raw}1e` }} />

        {/* Row: What it is | Best used when */}
        <div className="grid grid-cols-2 gap-6 flex-shrink-0">
          <div>
            <p className="font-body text-[10px] uppercase tracking-[0.2em] mb-1.5" style={{ color: m.color }}>
              What it is
            </p>
            <p className="font-body text-xs text-muted leading-relaxed">{explanation}</p>
          </div>
          {bestUsedWhen && (
            <div>
              <p className="font-body text-[10px] uppercase tracking-[0.2em] mb-1.5" style={{ color: m.color }}>
                Best used when
              </p>
              <p className="font-body text-xs text-muted leading-relaxed">{bestUsedWhen}</p>
            </div>
          )}
        </div>

        {/* Evidence */}
        <div className="flex-shrink-0">
          <p className="font-body text-[10px] uppercase tracking-[0.2em] mb-1.5" style={{ color: m.color }}>
            Evidence of use
          </p>
          <p className="font-body text-xs text-muted leading-relaxed">{evidence}</p>
        </div>

        {/* Assessment */}
        <div className="flex-shrink-0">
          <p className="font-body text-[10px] uppercase tracking-[0.2em] mb-1.5" style={{ color: m.color }}>
            Assessment
          </p>
          <p className="font-body text-xs text-muted leading-relaxed">{assessment}</p>
        </div>
      </div>
    </div>
  )
}

// ── Carousel — card navigation only (arrows + keyboard) ───────────────────────
// The section-to-section scroll behaviour is handled by CSS snap on the page.
function Carousel({ initialFilter, initialId }: { initialFilter: Filter; initialId: string | null }) {
  const [active, setActive] = useState<Filter>(initialFilter)
  const [idx,    setIdx]    = useState(0)
  const [dir,    setDir]    = useState(1)

  const filtered = ctmfs.filter(c => c.strand === active)
  const current  = filtered[idx] ?? filtered[0]
  const m        = current ? strandMeta[current.strand] : strandMeta.Frame

  // Deep-link: jump to the right strand + card on mount
  useEffect(() => {
    if (!initialId) return
    const found = ctmfs.find(c => c.id === initialId)
    if (!found) return
    setActive(found.strand)
    const newFiltered = ctmfs.filter(c => c.strand === found.strand)
    const newIdx = newFiltered.findIndex(c => c.id === initialId)
    if (newIdx !== -1) setIdx(newIdx)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const goNext = useCallback(() => {
    if (idx < filtered.length - 1) { setDir(1);  setIdx(i => i + 1) }
  }, [idx, filtered.length])

  const goPrev = useCallback(() => {
    if (idx > 0) { setDir(-1); setIdx(i => i - 1) }
  }, [idx])

  // Keyboard
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) return
      if (e.key === 'ArrowDown') { e.preventDefault(); goNext() }
      if (e.key === 'ArrowUp')   { e.preventDefault(); goPrev() }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [goNext, goPrev])

  const handleFilter = (f: Filter) => {
    if (f === active) return
    setDir(1); setActive(f); setIdx(0)
  }

  return (
    // Equal 15vw margins. justifyContent:center distributes remaining space
    // evenly above/below the content row (arrows are now inside the card
    // column so they center to the card, not the full row).
    <section
      style={{
        height: `calc(100vh - ${NAV_H}px)`,
        scrollSnapAlign: 'start',
        padding: '1.25rem 15vw',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
      }}
    >
      {/* Content row fills all remaining height — no cap, card is as tall as possible */}
      <div
        style={{
          height: 'clamp(480px, 75vh, 700px)',
          minHeight: 0,
          display: 'flex',
          gap: '3.25rem',   // gap ≈ filter button height
        }}
      >

        {/* ── Filter column ─────────────────────────────────────── */}
        <div
          style={{
            width: '22vw',
            flexShrink: 0,
            display: 'flex',
            flexDirection: 'column',
            gap: 0,
            justifyContent: 'space-between',  // spread buttons using actual whitespace
          }}
        >
          <p
            className="font-body"
            style={{
              fontSize: 10,
              textTransform: 'uppercase',
              letterSpacing: '0.2em',
              color: 'rgba(255,255,255,0.3)',
              flexShrink: 0,
              marginBottom: 0,
            }}
          >
            Strand
          </p>

          {filters.map(f => {
            const isActive = active === f
            const fm = strandMeta[f]
            return (
              <button
                key={f}
                onClick={() => handleFilter(f)}
                style={{
                  height: 68,      // fixed — space-between distributes the gaps
                  textAlign: 'left',
                  padding: '0 16px',
                  borderRadius: 10,
                  background: isActive ? fm.bg : `${fm.raw}0c`,
                  border: `1px solid ${isActive ? fm.raw + '55' : fm.raw + '25'}`,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  outline: 'none',
                  cursor: 'pointer',
                  boxShadow: isActive ? `0 0 20px ${fm.raw}28` : 'none',
                  transition: 'background 0.18s, border-color 0.18s, box-shadow 0.18s',
                }}
                onMouseEnter={e => { if (!isActive) (e.currentTarget as HTMLButtonElement).style.background = `${fm.raw}18` }}
                onMouseLeave={e => { if (!isActive) (e.currentTarget as HTMLButtonElement).style.background = `${fm.raw}0c` }}
              >
                <span style={{
                  width: isActive ? 4 : 3, height: '36%', minHeight: 20,
                  borderRadius: 9999, background: fm.color,
                  flexShrink: 0, opacity: isActive ? 1 : 0.5, transition: 'all 0.18s',
                }} />
                <span>
                  <span className="font-display" style={{ display: 'block', fontSize: 13, fontWeight: 700, color: isActive ? fm.color : 'var(--clr-text2)', lineHeight: 1.2 }}>
                    {f}
                  </span>
                  <span className="font-body" style={{ display: 'block', fontSize: 11, color: 'rgba(255,255,255,0.28)', marginTop: 3 }}>
                    {ctmfs.filter(c => c.strand === f).length} CTMFs
                  </span>
                </span>
              </button>
            )
          })}

          <p className="font-body text-dim tabular-nums" style={{ fontSize: 11, flexShrink: 0 }}>
            <span style={{ color: m.color }}>{idx + 1}</span>
            <span style={{ opacity: 0.4 }}> / </span>
            {filtered.length}
          </p>
        </div>

        {/* ── Card column: ↑ arrow · card · ↓ arrow ─────────────
              Arrows live here so they center to the card, not the full row.
              Gap between arrow and card is controlled by column gap.        ───────────────────────────────────────────────────── */}
        <div
          style={{
            flex: 1,
            minWidth: 0,
            display: 'flex',
            flexDirection: 'column',
            gap: '1.5rem',   // breathing room between arrow and card
          }}
        >
          {/* ↑ arrow — centered in card column */}
          <div style={{ display: 'flex', justifyContent: 'center', flexShrink: 0 }}>
            <ArrowBtn onClick={goPrev} disabled={idx === 0} up raw={m.raw} />
          </div>

          {/* Card */}
          <div style={{ flex: 1, minHeight: 0, position: 'relative' }}>
            <div
              style={{
                position: 'absolute', inset: 0,
                borderRadius: 14, overflow: 'hidden',
                background: 'var(--clr-surface)',
                border: `1px solid rgba(139,92,246,0.08)`,
                boxShadow: `0 0 60px ${m.raw}14, 0 16px 48px rgba(0,0,0,0.4)`,
                transition: 'box-shadow 0.4s ease',
              }}
            >
              <AnimatePresence custom={dir} initial={false}>
                <motion.div
                  key={current?.id ?? 'empty'}
                  custom={dir}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                  style={{ position: 'absolute', inset: 0 }}
                >
                  {current && <CTMFCard ctmf={current} />}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* ↓ arrow — centered in card column */}
          <div style={{ display: 'flex', justifyContent: 'center', flexShrink: 0 }}>
            <ArrowBtn onClick={goNext} disabled={idx >= filtered.length - 1} up={false} raw={m.raw} />
          </div>
        </div>
      </div>
    </section>
  )
}

// ── Page ─────────────────────────────────────────────────────────────────────
export function CTMFs() {
  const { hash } = useLocation()

  // CSS scroll-snap — snaps sections into full view without touching card navigation.
  // Cleaned up when navigating away so other pages are unaffected.
  useEffect(() => {
    const html = document.documentElement
    const prevSnap = html.style.scrollSnapType
    const prevPad  = html.style.scrollPaddingTop
    html.style.scrollSnapType   = 'y proximity'
    html.style.scrollPaddingTop = `${NAV_H}px`
    return () => {
      html.style.scrollSnapType   = prevSnap
      html.style.scrollPaddingTop = prevPad
    }
  }, [])

  let initialFilter: Filter = 'Frame'
  let initialId: string | null = null
  if (hash) {
    const id = hash.slice(1)
    const found = ctmfs.find(c => c.id === id)
    if (found) { initialFilter = found.strand; initialId = id }
  }

  return (
    <div className="pt-16">

      {/* ══════════════════════════════════════════════════
          SECTION 1 — Intro, natural height, two columns
      ══════════════════════════════════════════════════ */}
      <section
        className="relative dot-grid overflow-hidden px-10 md:px-16 py-20 pb-28"
        style={{ scrollSnapAlign: 'start' }}
      >
        <div className="orb orb-purple" style={{ top: '-20%', right: '0%'  }} />
        <div className="orb orb-cyan"   style={{ bottom: '-30%', left: '4%' }} />

        <div className="relative z-10 flex items-start gap-16 max-w-6xl mx-auto">

          {/* Left: title */}
          <div className="flex-1 min-w-0">
            <motion.p
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
              className="font-body text-xs uppercase tracking-[0.3em] text-purple mb-6"
            >
              Projects · Concepts, Tools, Models &amp; Frameworks
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.07 }}
              className="font-display font-extrabold text-primary leading-[0.88] mb-8"
              style={{ fontSize: 'clamp(2.8rem, 6vw, 5rem)' }}
            >
              <span className="gradient-text-purple">CTMFs</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.14 }}
              className="font-body text-sm text-muted leading-relaxed max-w-xs"
            >
              [Your philosophy on CTMF selection — how passion and structure inform which tools you reach for.]
            </motion.p>
          </div>

          {/* Right: FDCR definitions */}
          <div className="flex-shrink-0 flex flex-col gap-7" style={{ width: '42%' }}>
            {filters.map((f, i) => {
              const fm = strandMeta[f]
              return (
                <motion.div
                  key={f}
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.12 + i * 0.07 }}
                >
                  <div className="h-px w-7 mb-2.5" style={{ background: fm.color }} />
                  <p className="font-display text-xs font-bold mb-1" style={{ color: fm.color }}>{f}</p>
                  <p className="font-body text-xs text-muted leading-snug">{fm.desc}</p>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7, duration: 0.5 }}
          className="absolute bottom-8 left-10 md:left-16 flex items-center gap-3"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }} transition={{ duration: 1.5, repeat: Infinity }}
            className="w-px h-7 bg-gradient-to-b from-purple to-transparent"
          />
          <p className="font-body text-[10px] uppercase tracking-[0.28em]"
             style={{ color: 'rgba(255,255,255,0.75)' }}>
            Scroll to explore
          </p>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════════
          SECTION 2 — Carousel (rendered by Carousel component)
      ══════════════════════════════════════════════════ */}
      <Carousel initialFilter={initialFilter} initialId={initialId} />

    </div>
  )
}
