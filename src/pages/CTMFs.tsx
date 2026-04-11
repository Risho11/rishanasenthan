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

type Filter = Strand | 'All'
const strandFilters: Strand[] = ['Frame', 'Diverge', 'Converge', 'Represent']
const filters: Filter[] = ['All', ...strandFilters]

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

// ── Strand helpers ────────────────────────────────────────────────────────────

function getStrands(strand: Strand | Strand[]): Strand[] {
  return Array.isArray(strand) ? strand : [strand]
}

function getPrimaryStrand(strand: Strand | Strand[]): Strand {
  return Array.isArray(strand) ? strand[0] : strand
}

/** Smooth gradient with colors evenly distributed from 0% to 100%.
 *  No flat zones — the blend stretches continuously across the full width. */
function makeEvenGradient(raws: string[], angle = 135): string {
  const n = raws.length
  if (n === 1) return raws[0]
  const stops = raws.map((r, i) => `${r} ${Math.round((i / (n - 1)) * 100)}%`)
  return `linear-gradient(${angle}deg, ${stops.join(', ')})`
}

/** Returns a style object for strand-colored text.
 *  Single strand → solid color. Multi strand → gradient text.
 *  width:fit-content is critical: block elements (p, div) otherwise stretch to
 *  full container width so the gradient spans 400px+ but the 60px of text only
 *  sees the leftmost colour. fit-content collapses the box to text width so both
 *  colours are always visible regardless of how short the label is. */
function strandTextStyle(strands: Strand[]): React.CSSProperties {
  if (strands.length === 1) return { color: STRAND_META[strands[0]].color }
  const raws = strands.map(s => STRAND_META[s].raw)
  return {
    background: makeEvenGradient(raws, 90),
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    width: 'fit-content',
  }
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
        width: 100, height: 150, borderRadius: 100,
        background: 'rgba(10,8,26,0.82)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        border: `2px solid ${disabled ? 'rgba(255,255,255,0.06)' : raw + '20'}`,
        boxShadow: disabled ? 'none' : `0 0 14px ${raw}60, 0 2px 8px rgba(0,0,0,0.5)`,
        opacity: disabled ? 0.18 : 1,
        cursor: disabled ? 'default' : 'pointer',
        pointerEvents: disabled ? 'none' : 'auto',
      }}
      onMouseEnter={e => { if (!disabled) (e.currentTarget as HTMLButtonElement).style.borderColor = raw + 'bb' }}
      onMouseLeave={e => { if (!disabled) (e.currentTarget as HTMLButtonElement).style.borderColor = raw + '60' }}
    >
      <span style={{ color: disabled ? 'rgba(255,255,255,0.18)' : raw, fontSize: 25, lineHeight: 1 }}>
        {up ? '↑' : '↓'}
      </span>
    </button>
  )
}

// ── Card interior ─────────────────────────────────────────────────────────────
function CTMFCard({ ctmf }: { ctmf: typeof ctmfs[0] }) {
  const { id, name, strand, projects, explanation, evidence, assessment, bestUsedWhen, evidenceImages, projectPaths } = ctmf
  const strands  = getStrands(strand)
  const m        = STRAND_META[strands[0]]
  const isMulti  = strands.length > 1

  // Evidence image carousel — resets to first image whenever this card is shown
  const [imgIdx, setImgIdx] = useState(0)
  useEffect(() => { setImgIdx(0) }, [id])

  const imgs     = evidenceImages ?? []
  const hasMulti = imgs.length > 1
  const curImg   = imgs[imgIdx]

  // Lightbox
  const [lightbox, setLightbox] = useState(false)
  useEffect(() => {
    if (!lightbox) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape')     setLightbox(false)
      if (e.key === 'ArrowLeft')  setImgIdx(i => Math.max(0, i - 1))
      if (e.key === 'ArrowRight') setImgIdx(i => Math.min(imgs.length - 1, i + 1))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightbox, imgs.length])

  // Gradient utilities for multi-strand
  const allRaws     = strands.map(s => STRAND_META[s].raw)
  const gradientCss = isMulti ? makeEvenGradient(allRaws) : null

  // Text style: gradient for multi-strand, solid for single
  const labelStyle = strandTextStyle(strands)

  return (
    <div id={id} className="flex w-full h-full min-h-0 overflow-hidden">

      {/* ── LEFT: image ─────────────────────────────────────────── */}
      <div
        className="flex-shrink-0 flex flex-col gap-3"
        style={{ flex: '0 0 45%', padding: '2rem', borderRight: `1px solid ${m.raw}15` }}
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

              {/* n/total counter */}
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

              {/* Prev / Next arrows */}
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

        {/* Caption */}
        {curImg?.caption && (
          <p className="font-body text-[13px] leading-snug flex-shrink-0" style={{ color: 'rgba(255,255,255,0.65)' }}>
            {curImg.caption}
          </p>
        )}

        {/* Back to project — one link per project in `all` */}
        {CTMF_LINKS_ENABLED && projectPaths && projectPaths.length > 0 && (
          <div className="flex flex-col gap-1.5 flex-shrink-0">
            {projectPaths.map(({ name: projName, path }) => (
              <Link
                key={path}
                to={`${path}#${id}`}
                className="font-body text-xs flex items-center gap-1 group transition-opacity duration-150"
                style={{ ...labelStyle, opacity: 0.65 }}
                onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.opacity = '1'}
                onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.opacity = '0.65'}
              >
                <span className="group-hover:-translate-x-0.5 transition-transform duration-150 inline-block">←</span>
                Back to {projectLabels[path] ?? projName}
              </Link>
            ))}
          </div>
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
                background: 'rgba(0,0,0,0.88)',
                display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center',
                gap: '1.25rem', padding: '2rem',
                cursor: 'zoom-out',
              }}
            >
              {/* Close */}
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

              {/* Image row with side arrows */}
              <div
                onClick={e => e.stopPropagation()}
                style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', cursor: 'default' }}
              >
                {/* Prev arrow */}
                <button
                  onClick={() => setImgIdx(i => Math.max(0, i - 1))}
                  disabled={imgIdx === 0}
                  aria-label="Previous figure"
                  style={{
                    width: 44, height: 44, borderRadius: 12, flexShrink: 0,
                    background: 'rgba(10,8,26,0.82)',
                    backdropFilter: 'blur(14px)', WebkitBackdropFilter: 'blur(14px)',
                    border: `1.5px solid ${imgIdx === 0 ? 'rgba(255,255,255,0.06)' : m.raw + '60'}`,
                    boxShadow: imgIdx === 0 ? 'none' : `0 0 14px ${m.raw}38, 0 2px 8px rgba(0,0,0,0.5)`,
                    opacity: imgIdx === 0 ? 0.18 : 1,
                    cursor: imgIdx === 0 ? 'default' : 'pointer',
                    color: imgIdx === 0 ? 'rgba(255,255,255,0.18)' : m.raw,
                    fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    transition: 'opacity 0.15s, border-color 0.15s',
                    pointerEvents: imgIdx === 0 ? 'none' : 'auto',
                  }}
                >←</button>

                <img
                  src={import.meta.env.BASE_URL + curImg.src.replace(/^\//, '')}
                  alt={curImg.caption}
                  style={{ maxWidth: '80vw', maxHeight: '78vh', objectFit: 'contain', borderRadius: 8, cursor: 'default' }}
                />

                {/* Next arrow */}
                <button
                  onClick={() => setImgIdx(i => Math.min(imgs.length - 1, i + 1))}
                  disabled={imgIdx === imgs.length - 1}
                  aria-label="Next figure"
                  style={{
                    width: 44, height: 44, borderRadius: 12, flexShrink: 0,
                    background: 'rgba(10,8,26,0.82)',
                    backdropFilter: 'blur(14px)', WebkitBackdropFilter: 'blur(14px)',
                    border: `1.5px solid ${imgIdx === imgs.length - 1 ? 'rgba(255,255,255,0.06)' : m.raw + '60'}`,
                    boxShadow: imgIdx === imgs.length - 1 ? 'none' : `0 0 14px ${m.raw}38, 0 2px 8px rgba(0,0,0,0.5)`,
                    opacity: imgIdx === imgs.length - 1 ? 0.18 : 1,
                    cursor: imgIdx === imgs.length - 1 ? 'default' : 'pointer',
                    color: imgIdx === imgs.length - 1 ? 'rgba(255,255,255,0.18)' : m.raw,
                    fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    transition: 'opacity 0.15s, border-color 0.15s',
                    pointerEvents: imgIdx === imgs.length - 1 ? 'none' : 'auto',
                  }}
                >→</button>
              </div>

              {/* Caption */}
              {curImg.caption && (
                <p className="font-body" style={{
                  color: 'rgba(255,255,255,0.92)', fontSize: 14, fontWeight: 500, textAlign: 'center', maxWidth: '70ch',
                  background: 'rgba(10,8,26,0.72)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
                  border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10,
                  padding: '8px 20px',
                }}>
                  {curImg.caption}
                </p>
              )}

              {/* Counter */}
              {hasMulti && (
                <div
                  onClick={e => e.stopPropagation()}
                  className="font-body tabular-nums"
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: 5,
                    padding: '3px 14px', borderRadius: 9999,
                    background: `${m.raw}14`, border: `1px solid ${m.raw}30`,
                    fontSize: 12, letterSpacing: '0.06em', cursor: 'default',
                  }}
                >
                  <span style={{ color: m.color, fontWeight: 700 }}>{imgIdx + 1}</span>
                  <span style={{ color: 'rgba(255,255,255,0.25)' }}>/</span>
                  <span style={{ color: 'var(--clr-text2)' }}>{imgs.length}</span>
                </div>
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
          {/* Projects line — gradient text for multi-strand */}
          <p
            className="font-body text-[11px] uppercase tracking-[0.24em] mb-3"
            style={labelStyle}
          >
            {projects.join(' · ')}
          </p>
          <h2 className="font-display font-extrabold text-primary leading-[0.95]"
              style={{ fontSize: 'clamp(1.35rem, 2.5vw, 2.1rem)' }}>
            {name}
          </h2>
          <div
            className="h-px"
            style={{
              background: isMulti ? gradientCss! : `${m.raw}1e`,
              marginTop: '1.25rem',
              opacity: isMulti ? 0.45 : 1,
            }}
          />
        </div>

        {/* Group 2: What it is | Best used when */}
        <div className="grid grid-cols-2 gap-6" style={{ flexShrink: 0 }}>
          <div>
            <p className="font-body text-[12px] uppercase tracking-[0.2em] mb-2" style={labelStyle}>
              What it is
            </p>
            <p className="font-body text-[15px] text-muted leading-[1.7] whitespace-pre-wrap line-clamp-3">{explanation}</p>
          </div>
          {bestUsedWhen && (
            <div>
              <p className="font-body text-[12px] uppercase tracking-[0.2em] mb-2" style={labelStyle}>
                Best used when
              </p>
              <p className="font-body text-[15px] text-muted leading-[1.7] whitespace-pre-wrap">{bestUsedWhen}</p>
            </div>
          )}
        </div>

        {/* Group 3: Experience */}
        {evidence && (
          <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
            <p className="font-body text-[12px] uppercase tracking-[0.2em] mb-2" style={{ ...labelStyle, flexShrink: 0 }}>
              Experience
            </p>
            <p className="font-body text-[15px] text-muted leading-[1.7] whitespace-pre-wrap" style={{ flex: 1, minHeight: 0, overflowY: 'auto', paddingRight: '6px' }}>{evidence}</p>
          </div>
        )}

        {/* Group 4: Assessment */}
        <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
          <p className="font-body text-[12px] uppercase tracking-[0.2em] mb-2" style={{ ...labelStyle, flexShrink: 0 }}>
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
function Carousel({ initialFilter, initialId }: { initialFilter: Filter; initialId: string | null }) {
  const [active, setActive] = useState<Filter>(initialFilter)
  const [idx,    setIdx]    = useState(0)
  const [dir,    setDir]    = useState(1)

  const filtered = (active === 'All'
    ? [...ctmfs]
    : ctmfs.filter(c => getStrands(c.strand).includes(active as Strand))
  ).sort((a, b) => getStrands(a.strand).length - getStrands(b.strand).length)
  const current  = filtered[idx] ?? filtered[0]

  // Arrow + counter color follows the active FILTER, not the card being shown.
  // 'All' → neutral; specific strand → that strand's color.
  const NEUTRAL_RAW   = '#94a3b8'
  const NEUTRAL_COLOR = 'rgba(255,255,255,0.6)'
  const filterRaw   = active === 'All' ? NEUTRAL_RAW   : STRAND_META[active].raw
  const filterColor = active === 'All' ? NEUTRAL_COLOR : STRAND_META[active].color

  // m is still used for card-level glow (follows current card, not filter)
  const primaryStrand = current ? getPrimaryStrand(current.strand) : 'Frame'
  const m = STRAND_META[primaryStrand]

  useEffect(() => {
    if (!initialId) return
    const found = ctmfs.find(c => c.id === initialId)
    if (!found) return
    const ps = getPrimaryStrand(found.strand)
    setActive(ps)
    const newFiltered = ctmfs.filter(c => getStrands(c.strand).includes(ps))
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

  const countFor = (f: Filter) =>
    f === 'All' ? ctmfs.length : ctmfs.filter(c => getStrands(c.strand).includes(f as Strand)).length

  const ALL_RAWS = ['#FF4D6D', '#8B5CF6', '#22D3EE', '#F59E0B']

  return (
    <section
      style={{
        height: `calc(100vh - ${layout.navHeight}px)`,
        scrollSnapAlign: 'start',
        paddingTop: layout.carousel.verticalPadding,
        paddingBottom: layout.carousel.verticalPadding,
        paddingLeft: layout.carousel.sidePadding,
        paddingRight: '10vw',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
      }}
    >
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
            width: '250px',
            flexShrink: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'stretch',
            justifyContent: 'center',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <p
              className="font-body"
              style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.22em', color: 'rgba(255,255,255,0.38)', marginBottom: 2 }}
            >
             
            </p>

            {filters.map(f => {
              const isActive = active === f
              const isAll    = f === 'All'

              if (isAll) {
                return (
                  <button
                    key="All"
                    onClick={() => handleFilter('All')}
                    style={{
                      height: 100, width: '100%', padding: '0 28px', borderRadius: 9999,
                      background: isActive
                        ? 'linear-gradient(135deg, rgba(255,77,109,0.18), rgba(139,92,246,0.18), rgba(34,211,238,0.15), rgba(245,158,11,0.15))'
                        : 'rgba(255,255,255,0.03)',
                      border: `2px solid ${isActive ? 'rgba(255,255,255,0.28)' : 'rgba(255,255,255,0.08)'}`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 2,
                      outline: 'none', cursor: 'pointer',
                      boxShadow: isActive ? `${ALL_RAWS.map(r => `0 0 18px ${r}28`).join(', ')}, 0 6px 20px rgba(0,0,0,0.5)` : 'none',
                      transition: 'background 0.18s, border-color 0.18s, box-shadow 0.18s, transform 0.15s',
                    }}
                    onMouseEnter={e => { if (!isActive) { const el = e.currentTarget as HTMLButtonElement; el.style.background = 'rgba(255,255,255,0.06)'; el.style.borderColor = 'rgba(255,255,255,0.18)'; el.style.transform = 'scale(1.03)' } }}
                    onMouseLeave={e => { if (!isActive) { const el = e.currentTarget as HTMLButtonElement; el.style.background = 'rgba(255,255,255,0.03)'; el.style.borderColor = 'rgba(255,255,255,0.08)'; el.style.transform = 'scale(1)' } }}
                  >
                    <span className="font-display" style={{ fontSize: 17, fontWeight: 700, color: isActive ? 'rgba(255,255,255,0.9)' : 'var(--clr-text2)', lineHeight: 1.2 }}>All</span>
                    <span className="font-body" style={{ fontSize: 12, color: isActive ? 'rgba(255,255,255,0.55)' : 'rgba(255,255,255,0.32)', marginTop: 1 }}>{countFor('All')} CTMFs</span>
                  </button>
                )
              }
              const rad_filter = 9999
              const fm = STRAND_META[f as Strand]
              return (
                <button
                  key={f}
                  onClick={() => handleFilter(f)}
                  style={{
                    height: 75, width: '100%', padding: '0 28px', borderRadius: rad_filter,
                    background: isActive ? `${fm.raw}5a` : `${fm.raw}30`,
                    border: `0px solid ${isActive ? fm.raw + '90' : fm.raw + '30'}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 2,
                    outline: 'none', cursor: 'pointer', transform: 'scale(1)',
                    boxShadow: isActive ? `0 0 28px ${fm.raw}70, 0 6px 20px rgba(0,0,0,0.5)` : 'none',
                    transition: 'background 0.18s, border-color 0.18s, box-shadow 0.18s, transform 0.15s',
                  }}
                  onMouseEnter={e => { if (!isActive) { const el = e.currentTarget as HTMLButtonElement; el.style.background = `${fm.raw}2a`; el.style.borderColor = `${fm.raw}68`; el.style.transform = 'scale(1.03)'; el.style.boxShadow = `0 0 18px ${fm.raw}32` } }}
                  onMouseLeave={e => { if (!isActive) { const el = e.currentTarget as HTMLButtonElement; el.style.background = `${fm.raw}18`; el.style.borderColor = `${fm.raw}38`; el.style.transform = 'scale(1)'; el.style.boxShadow = 'none' } }}
                >
                  <span className="font-display" style={{ fontSize: 15, fontWeight: 700, color: isActive ? fm.color : 'var(--clr-text2)', lineHeight: 1.2 }}>{f}</span>
                  <span className="font-body" style={{ fontSize: 12, color: isActive ? `${fm.raw}cc` : 'rgba(255,255,255,0.32)', marginTop: 1 }}>{countFor(f)} CTMFs</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* ── Card column ───────────────────────────────────────── */}
        <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'row', gap: '2rem' }}>

          {/* Card area */}
          <div style={{ flex: 1, minWidth: 0, position: 'relative' }}>

            {/* Counter — tinted to active filter color */}
            <div
              className="font-body tabular-nums"
              style={{
                position: 'absolute', top: '-2rem', right: 0,
                display: 'inline-flex', alignItems: 'center', gap: 5,
                padding: '3px 12px', borderRadius: 9999,
                background: `${filterRaw}14`, border: `1px solid ${filterRaw}30`,
                fontSize: 12, letterSpacing: '0.06em',
              }}
            >
              <span style={{ color: filterColor, fontWeight: 700 }}>{idx + 1}</span>
              <span style={{ color: 'rgba(255,255,255,0.25)' }}>/</span>
              <span style={{ color: 'var(--clr-text2)' }}>{filtered.length}</span>
            </div>

            {/* Card */}
            {(() => {
              const curStrands = current ? getStrands(current.strand) : ['Frame' as Strand]
              const curIsMulti = curStrands.length > 1
              const curRaws    = curStrands.map(s => STRAND_META[s].raw)
              const ambientGlow = curIsMulti
                ? curRaws.map(r => `0 0 90px ${r}1a`).join(', ') + `, 0 16px 48px rgba(0,0,0,0.4)`
                : `0 0 90px ${m.raw}1a, 0 16px 48px rgba(0,0,0,0.4)`

              return (
                <div
                  style={{
                    position: 'absolute', inset: 0,
                    borderRadius: 20, overflow: 'hidden',
                    background: 'var(--clr-surface)',
                    border: '1px solid rgba(255,255,255,0.05)',
                    boxShadow: ambientGlow,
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
              )
            })()}
          </div>

          {/* ↑ / ↓ arrows stacked on the right, vertically centred */}
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '2rem', flexShrink: 0 }}>
            <ArrowBtn onClick={goPrev} disabled={idx === 0} up raw={filterRaw} />
            <ArrowBtn onClick={goNext} disabled={idx >= filtered.length - 1} up={false} raw={filterRaw} />
          </div>
        </div>
      </div>
    </section>
  )
}

// ── Page ─────────────────────────────────────────────────────────────────────
export function CTMFs() {
  const { hash } = useLocation()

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
    if (found) { initialFilter = getPrimaryStrand(found.strand); initialId = id }
  }

  return (
    <div className="pt-16">

      {/* ══════════════════════════════════════════════════
          SECTION 1 — Intro
      ══════════════════════════════════════════════════ */}
      <section
        className="relative dot-grid overflow-hidden px-10 md:px-16 py-20 pb-28"
        style={{ scrollSnapAlign: 'start' }}
      >
        <div className="orb orb-purple" style={{ top: '-20%', right: '0%'  }} />
        <div className="orb orb-cyan"   style={{ bottom: '-30%', left: '4%' }} />

        <div className="relative z-10 flex items-start gap-16 max-w-6xl mx-auto">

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
              A handbook of strategies for future reference and reflection.
            </motion.p>
          </div>

          {/* Right: FDCR definitions — only the four strands */}
          <div className="flex-shrink-0 flex flex-col gap-7" style={{ width: '42%' }}>
            {strandFilters.map((f, i) => {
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

        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7, duration: 0.5 }}
          className="absolute bottom-8 left-10 md:left-16 flex items-center gap-3"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }} transition={{ duration: 1.5, repeat: Infinity }}
            className="w-px h-7 bg-gradient-to-b from-purple to-transparent"
          />
          <p className="font-body text-[10px] uppercase tracking-[0.28em]" style={{ color: 'rgba(255,255,255,0.75)' }}>
            Scroll to explore
          </p>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════════
          SECTION 2 — Carousel
      ══════════════════════════════════════════════════ */}
      <Carousel initialFilter={initialFilter} initialId={initialId} />

    </div>
  )
}
