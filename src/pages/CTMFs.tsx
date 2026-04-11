import { useState, useEffect, useCallback } from 'react'
import { createPortal } from 'react-dom'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ctmfs, type Strand } from '../../site/ctmfs'
import { CTMF_LINKS_ENABLED, layout } from '../../site/portfolio.config'
import { STRAND_META } from '../../site/strands'

// ─────────────────────────────────────────────────────────────────────────────
// /projects/ctmfs — two sections:
//
//  1. Intro  — natural height, two-column (title left · FDCR right)
//  2. Carousel — exactly (100vh − navHeight) tall, snaps into view via CSS
//
// Scroll "lock" = CSS scroll-snap on the document. Nothing to do with cards.
// Card navigation = ↑ / ↓ arrow buttons and keyboard arrows only.
// ─────────────────────────────────────────────────────────────────────────────

type Filter = Strand
const filters: Filter[] = ['Frame', 'Diverge', 'Converge', 'Represent']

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
  const m = STRAND_META[strand]
  const backLabel = projectPath ? (projectLabels[projectPath] ?? 'Project') : null

  // Evidence image carousel — resets to first image whenever this card is shown
  const [imgIdx, setImgIdx] = useState(0)
  useEffect(() => { setImgIdx(0) }, [id])

  // Lightbox
  const [lightbox, setLightbox] = useState(false)
  useEffect(() => {
    if (!lightbox) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setLightbox(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightbox])

  const imgs     = evidenceImages ?? []
  const hasMulti = imgs.length > 1
  const curImg   = imgs[imgIdx]

  return (
    <div id={id} className="flex w-full h-full min-h-0 overflow-hidden">

      {/* ── LEFT: image ─────────────────────────────────────────── */}
      <div
        className="flex-shrink-0 flex flex-col gap-3"
        style={{ flex: '0 0 40%', padding: '2rem', borderRight: `1px solid ${m.raw}15` }}
      >
        {/* Image box — fills remaining column height; click to expand */}
        <div
          className="rounded-lg overflow-hidden relative group"
          style={{ flex: 1, minHeight: 0, border: `1px solid ${m.raw}20`, cursor: imgs.length > 0 ? 'zoom-in' : 'default' }}
          onClick={() => imgs.length > 0 && setLightbox(true)}
        >
          {imgs.length > 0 ? (
            <>
              <img
                key={curImg.src}
                src={import.meta.env.BASE_URL + curImg.src.replace(/^\//, '')}
                alt={curImg.caption}
                className="absolute inset-0 w-full h-full object-cover"
                style={{ transition: 'opacity 0.2s ease' }}
              />

              {/* Hover expand hint */}
              <div
                className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-150 pointer-events-none"
                style={{ background: 'rgba(0,0,0,0.10)' }}
              >
                <div style={{
                  width: 34, height: 34, borderRadius: 9999,
                  background: 'rgba(10,8,26,0.75)',
                  backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)',
                  border: '1px solid rgba(255,255,255,0.22)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'white', fontSize: 15,
                }}>⤢</div>
              </div>

              {/* n/total counter — top-right, only when multiple images */}
              {hasMulti && (
                <div
                  className="font-body tabular-nums"
                  style={{
                    position: 'absolute', top: 8, right: 8,
                    display: 'inline-flex', alignItems: 'center', gap: 4,
                    padding: '2px 8px', borderRadius: 9999,
                    background: 'rgba(10,8,26,0.78)',
                    backdropFilter: 'blur(8px)',
                    WebkitBackdropFilter: 'blur(8px)',
                    border: `1px solid ${m.raw}30`,
                    fontSize: 10, letterSpacing: '0.06em',
                  }}
                >
                  <span style={{ color: m.color, fontWeight: 700 }}>{imgIdx + 1}</span>
                  <span style={{ color: 'rgba(255,255,255,0.25)' }}>/</span>
                  <span style={{ color: 'var(--clr-text2)' }}>{imgs.length}</span>
                </div>
              )}

              {/* Prev / Next arrows — bottom corners, only when multiple images */}
              {hasMulti && (
                <>
                  <button
                    onClick={e => { e.stopPropagation(); setImgIdx(i => Math.max(0, i - 1)) }}
                    disabled={imgIdx === 0}
                    aria-label="Previous evidence image"
                    style={{
                      position: 'absolute', bottom: 8, left: 8,
                      width: 28, height: 28, borderRadius: 8,
                      background: 'rgba(10,8,26,0.82)',
                      backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)',
                      border: `1.5px solid ${imgIdx === 0 ? 'rgba(255,255,255,0.06)' : m.raw + '55'}`,
                      color: imgIdx === 0 ? 'rgba(255,255,255,0.15)' : m.raw,
                      fontSize: 12, cursor: imgIdx === 0 ? 'default' : 'pointer',
                      opacity: imgIdx === 0 ? 0.3 : 1,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      transition: 'opacity 0.15s, border-color 0.15s',
                    }}
                  >←</button>
                  <button
                    onClick={e => { e.stopPropagation(); setImgIdx(i => Math.min(imgs.length - 1, i + 1)) }}
                    disabled={imgIdx === imgs.length - 1}
                    aria-label="Next evidence image"
                    style={{
                      position: 'absolute', bottom: 8, right: 8,
                      width: 28, height: 28, borderRadius: 8,
                      background: 'rgba(10,8,26,0.82)',
                      backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)',
                      border: `1.5px solid ${imgIdx === imgs.length - 1 ? 'rgba(255,255,255,0.06)' : m.raw + '55'}`,
                      color: imgIdx === imgs.length - 1 ? 'rgba(255,255,255,0.15)' : m.raw,
                      fontSize: 12, cursor: imgIdx === imgs.length - 1 ? 'default' : 'pointer',
                      opacity: imgIdx === imgs.length - 1 ? 0.3 : 1,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      transition: 'opacity 0.15s, border-color 0.15s',
                    }}
                  >→</button>
                </>
              )}
            </>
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

        {/* Caption — updates with the current image */}
        {curImg?.caption && (
          <p className="font-body text-[11px] text-dim leading-snug flex-shrink-0">
            {curImg.caption}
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

      {/* ── LIGHTBOX ────────────────────────────────────────────── */}
      {curImg && createPortal(
        <AnimatePresence>
          {lightbox && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setLightbox(false)}
              style={{
                position: 'fixed', inset: 0, zIndex: 9999,
                background: 'rgba(0,0,0,0.6)',
                display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center',
                gap: '1.25rem', padding: '2rem',
                cursor: 'zoom-out',
              }}
            >
              {/* Close button */}
              <button
                onClick={e => { e.stopPropagation(); setLightbox(false) }}
                style={{
                  position: 'absolute', top: 16, right: 16,
                  width: 36, height: 36, borderRadius: 9999,
                  background: 'rgba(255,255,255,0.1)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  color: 'white', fontSize: 20, cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}
              >×</button>

              {/* Full image */}
              <img
                src={import.meta.env.BASE_URL + curImg.src.replace(/^\//, '')}
                alt={curImg.caption}
                onClick={e => e.stopPropagation()}
                style={{
                  maxWidth: '94vw', maxHeight: '86vh',
                  objectFit: 'contain', borderRadius: 8,
                  cursor: 'default',
                }}
              />

              {/* Caption */}
              {curImg.caption && (
                <p className="font-body" style={{ color: 'rgba(255,255,255,0.9)', fontSize: 15, fontWeight: 500, textAlign: 'center', maxWidth: '70ch' }}>
                  {curImg.caption}
                </p>
              )}
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}

      {/* ── RIGHT: text ─────────────────────────────────────────── */}
      <div className="flex-1 min-w-0 flex flex-col" style={{ padding: '1.75rem 2.25rem', overflow: 'hidden', gap: '1.5rem' }}>

        {/* Group 1: Header + divider */}
        <div style={{ flexShrink: 0 }}>
          <p className="font-body text-[11px] uppercase tracking-[0.24em] mb-3 flex items-center gap-2.5"
             style={{ color: m.color }}>
            <span className="px-2 py-0.5 rounded text-[11px] font-bold"
                  style={{ background: m.bg, border: `1px solid ${m.raw}35` }}>
              {strand}
            </span>
            {projects.join(' · ')}
          </p>
          <h2 className="font-display font-extrabold text-primary leading-[0.95]"
              style={{ fontSize: 'clamp(1.35rem, 2.5vw, 2.1rem)' }}>
            {name}
          </h2>
          <div className="h-px" style={{ background: `${m.raw}1e`, marginTop: '1.25rem' }} />
        </div>

        {/* Group 2: What it is | Best used when */}
        <div className="grid grid-cols-2 gap-6" style={{ flexShrink: 0 }}>
          <div>
            <p className="font-body text-[12px] uppercase tracking-[0.2em] mb-2" style={{ color: m.color }}>
              What it is
            </p>
            <p className="font-body text-[15px] text-muted leading-[1.7] whitespace-pre-wrap line-clamp-3">{explanation}</p>
          </div>
          {bestUsedWhen && (
            <div>
              <p className="font-body text-[12px] uppercase tracking-[0.2em] mb-2" style={{ color: m.color }}>
                Best used when
              </p>
              <p className="font-body text-[15px] text-muted leading-[1.7] whitespace-pre-wrap">{bestUsedWhen}</p>
            </div>
          )}
        </div>

        {/* Group 3: Experience */}
        {evidence && (
          <div style={{ flexShrink: 0 }}>
            <p className="font-body text-[12px] uppercase tracking-[0.2em] mb-2" style={{ color: m.color }}>
              Experience
            </p>
            <p className="font-body text-[15px] text-muted leading-[1.7] whitespace-pre-wrap">{evidence}</p>
          </div>
        )}

        {/* Group 4: Assessment — grows to fill remaining space, scrolls if text is long */}
        <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
          <p className="font-body text-[12px] uppercase tracking-[0.2em] mb-2" style={{ color: m.color, flexShrink: 0 }}>
            Assessment
          </p>
          <p className="font-body text-[15px] text-muted leading-[1.7] whitespace-pre-wrap" style={{ flex: 1, minHeight: 0, overflowY: 'auto', paddingRight: '6px' }}>
            {assessment}
          </p>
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
  const m        = current ? STRAND_META[current.strand] : STRAND_META.Frame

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
    // 10vw side margins. justifyContent:center distributes remaining space
    // evenly above/below the content row (arrows are inside the card column
    // so they center to the card, not the full row).
    <section
      style={{
        height: `calc(100vh - ${layout.navHeight}px)`,
        scrollSnapAlign: 'start',
        padding: `${layout.carousel.verticalPadding} ${layout.carousel.sidePadding}`,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
      }}
    >
      {/* Content row fills all remaining height — no cap, card is as tall as possible */}
      <div
        style={{
          height: `clamp(${layout.carousel.cardMinHeight}px, ${layout.carousel.cardPreferredHeight}, ${layout.carousel.cardMaxHeight}px)`,
          minHeight: 0,
          display: 'flex',
          gap: '2.25rem',
        }}
      >

        {/* ── Filter column ─────────────────────────────────────── */}
        <div
          style={{
            width: '210px',
            flexShrink: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'stretch',
            justifyContent: 'center',
          }}
        >
          {/* Inner wrapper: label + buttons, tightly grouped */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <p
              className="font-body"
              style={{
                fontSize: 11,
                textTransform: 'uppercase',
                letterSpacing: '0.22em',
                color: 'rgba(255,255,255,0.38)',
                marginBottom: 2,
              }}
            >
              Strand
            </p>

            {filters.map(f => {
              const isActive = active === f
              const fm = STRAND_META[f]
              return (
                <button
                  key={f}
                  onClick={() => handleFilter(f)}
                  style={{
                    height: 76,
                    width: '100%',
                    padding: '0 28px',
                    borderRadius: 9999,
                    background: isActive ? `${fm.raw}3a` : `${fm.raw}18`,
                    border: `2px solid ${isActive ? fm.raw + '90' : fm.raw + '38'}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexDirection: 'column',
                    gap: 3,
                    outline: 'none',
                    cursor: 'pointer',
                    transform: 'scale(1)',
                    boxShadow: isActive ? `0 0 28px ${fm.raw}50, 0 6px 20px rgba(0,0,0,0.5)` : 'none',
                    transition: 'background 0.18s, border-color 0.18s, box-shadow 0.18s, transform 0.15s',
                  }}
                  onMouseEnter={e => {
                    if (!isActive) {
                      const el = e.currentTarget as HTMLButtonElement
                      el.style.background = `${fm.raw}2a`
                      el.style.borderColor = `${fm.raw}68`
                      el.style.transform = 'scale(1.03)'
                      el.style.boxShadow = `0 0 18px ${fm.raw}32`
                    }
                  }}
                  onMouseLeave={e => {
                    if (!isActive) {
                      const el = e.currentTarget as HTMLButtonElement
                      el.style.background = `${fm.raw}18`
                      el.style.borderColor = `${fm.raw}38`
                      el.style.transform = 'scale(1)'
                      el.style.boxShadow = 'none'
                    }
                  }}
                >
                  <span className="font-display" style={{ fontSize: 17, fontWeight: 700, color: isActive ? fm.color : 'var(--clr-text2)', lineHeight: 1.2 }}>
                    {f}
                  </span>
                  <span className="font-body" style={{ fontSize: 13, color: isActive ? `${fm.raw}cc` : 'rgba(255,255,255,0.32)', marginTop: 2 }}>
                    {ctmfs.filter(c => c.strand === f).length} CTMFs
                  </span>
                </button>
              )
            })}
          </div>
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
            gap: '0.875rem',
          }}
        >
          {/* ↑ arrow — centered in card column */}
          <div style={{ display: 'flex', justifyContent: 'center', flexShrink: 0 }}>
            <ArrowBtn onClick={goPrev} disabled={idx === 0} up raw={m.raw} />
          </div>

          {/* Card */}
          <div style={{ flex: 1, minHeight: 0, position: 'relative' }}>

            {/* Counter — floats top-right just above the card */}
            <div
              className="font-body tabular-nums"
              style={{
                position: 'absolute', top: '-2rem', right: 0,
                display: 'inline-flex', alignItems: 'center', gap: 5,
                padding: '3px 12px', borderRadius: 9999,
                background: `${m.raw}14`, border: `1px solid ${m.raw}30`,
                fontSize: 12, letterSpacing: '0.06em',
              }}
            >
              <span style={{ color: m.color, fontWeight: 700 }}>{idx + 1}</span>
              <span style={{ color: 'rgba(255,255,255,0.25)' }}>/</span>
              <span style={{ color: 'var(--clr-text2)' }}>{filtered.length}</span>
            </div>

            <div
              style={{
                position: 'absolute', inset: 0,
                borderRadius: 20, overflow: 'hidden',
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
    html.style.scrollPaddingTop = `${layout.navHeight}px`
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
              const fm = STRAND_META[f]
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
