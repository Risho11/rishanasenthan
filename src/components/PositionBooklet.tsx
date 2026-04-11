import { useState, useEffect, useCallback, useRef } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'

const BASE = import.meta.env.BASE_URL

const spreads = [
  {
    pages: ['1.jpg'],
    annotation: 'I decided to display my statement as an artistic booklet to represent me as a person and the perspective I bring to engineering design. Have fun reading!',
  },
  {
    pages: ['2.jpg', '3.jpg'],
    annotation: 'This is why my current position leans into individuality – I value creative expression and that defines my approach to scoping (ex. why I chose to interpret the Praxis II RFP from Jonathan\'s perspective).',
  },
  {
    pages: ['4.jpg', '5.jpg'],
    annotation: 'This is why I joined engineering – I think of myself as a lifelong learner and that passion gets me through any tough spot in a project or course.',
  },
  {
    pages: ['6.jpg', '7.jpg'],
    annotation: 'An empathy and passion-focused approach to engineering.',
  },
  {
    pages: ['8.jpg', '9.jpg'],
    annotation: 'My definition of passion involved more determination and motivation than it does now.',
  },
  {
    pages: ['10.jpg', '11.jpg'],
    annotation: 'Although I have combined the Research axiom into Passion and Structure (an expanded version of Clarity), it highlights the team-oriented approach to engineering design that guides my process.',
  },
  {
    pages: ['12.jpg', '13.jpg'],
    annotation: 'I always look forward – the individual journey is never quite complete and I approach every opportunity and hardship as a reminder that there will always be so much left to learn.',
  },
]

const slideVariants = {
  enter:  (dir: number) => ({ x: dir > 0 ? 60 : -60, rotateY: dir > 0 ? 8 : -8, opacity: 0 }),
  center: { x: 0, rotateY: 0, opacity: 1 },
  exit:   (dir: number) => ({ x: dir > 0 ? -60 : 60, rotateY: dir > 0 ? -8 : 8, opacity: 0 }),
}

const PASSION_RAW = '#ff4d6d'

function NavArrow({ onClick, disabled, left }: { onClick: () => void; disabled: boolean; left: boolean }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={left ? 'Previous spread' : 'Next spread'}
      style={{
        width: 44, height: 44, borderRadius: 12, flexShrink: 0,
        background: 'rgba(10,8,26,0.82)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        border: `1.5px solid ${disabled ? 'rgba(255,255,255,0.06)' : PASSION_RAW + '60'}`,
        boxShadow: disabled ? 'none' : `0 0 14px ${PASSION_RAW}38, 0 2px 8px rgba(0,0,0,0.5)`,
        opacity: disabled ? 0.18 : 1,
        cursor: disabled ? 'default' : 'pointer',
        color: disabled ? 'rgba(255,255,255,0.18)' : 'var(--clr-passion)',
        fontSize: 16,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        transition: 'opacity 0.15s, border-color 0.15s, box-shadow 0.15s',
        pointerEvents: disabled ? 'none' : 'auto',
      }}
    >
      {left ? '←' : '→'}
    </button>
  )
}

export function PositionBooklet() {
  const [isOpen,     setIsOpen]     = useState(false)
  const [spreadIdx,  setSpreadIdx]  = useState(0)
  const [dir,        setDir]        = useState<1 | -1>(1)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  function open() {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    setSpreadIdx(0)
    setDir(1)
    setIsOpen(true)
  }

  const close = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    if (spreadIdx !== 0) {
      // Flip back to cover first, then fade out
      setDir(-1)
      setSpreadIdx(0)
      closeTimer.current = setTimeout(() => setIsOpen(false), 320)
    } else {
      setIsOpen(false)
    }
  }, [spreadIdx])

  const goNext = useCallback(() => {
    if (spreadIdx < spreads.length - 1) { setDir(1); setSpreadIdx(i => i + 1) }
  }, [spreadIdx])

  const goPrev = useCallback(() => {
    if (spreadIdx > 0) { setDir(-1); setSpreadIdx(i => i - 1) }
  }, [spreadIdx])

  useEffect(() => () => { if (closeTimer.current) clearTimeout(closeTimer.current) }, [])

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape')     close()
      if (e.key === 'ArrowRight') goNext()
      if (e.key === 'ArrowLeft')  goPrev()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, close, goNext, goPrev])

  const cur     = spreads[spreadIdx]
  const isCover = spreadIdx === 0

  return (
    <>
      {/* ── Thumbnail ──────────────────────────────────────── */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
        <div
          onClick={open}
          role="button"
          aria-label="Open January position statement"
          style={{
            width: 210, cursor: 'pointer',
            borderRadius: 10, overflow: 'hidden',
            boxShadow: '0 6px 32px rgba(255,77,109,0.28), 0 0 0 1.5px rgba(255,77,109,0.3)',
            transition: 'box-shadow 0.22s ease, transform 0.22s ease',
            transform: 'scale(1)',
          }}
          onMouseEnter={e => {
            const el = e.currentTarget as HTMLDivElement
            el.style.boxShadow = '0 10px 48px rgba(255,77,109,0.55), 0 0 0 2px rgba(255,77,109,0.65)'
            el.style.transform = 'scale(1.03)'
          }}
          onMouseLeave={e => {
            const el = e.currentTarget as HTMLDivElement
            el.style.boxShadow = '0 6px 32px rgba(255,77,109,0.28), 0 0 0 1.5px rgba(255,77,109,0.3)'
            el.style.transform = 'scale(1)'
          }}
        >
          <img
            src={`${BASE}images/jan-position-statement/1.jpg`}
            alt="January 2026 Position Statement cover"
            style={{ width: '100%', display: 'block' }}
          />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
          <p
            className="font-body text-center"
            style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.15em', color: 'rgba(255,255,255,0.35)' }}
          >
            January 2026
          </p>
          <p
            className="font-body text-center"
            style={{ fontSize: 11, letterSpacing: '0.08em', color: 'var(--clr-passion)', opacity: 0.85 }}
          >
            Open booklet →
          </p>
        </div>
      </div>

      {/* ── Lightbox ───────────────────────────────────────── */}
      {createPortal(
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={close}
              style={{
                position: 'fixed', inset: 0, zIndex: 9999,
                background: 'rgba(0,0,0,0.75)',
                backdropFilter: 'blur(6px)',
                WebkitBackdropFilter: 'blur(6px)',
                display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center',
                gap: '1.25rem', padding: '2rem',
                cursor: 'zoom-out',
              }}
            >
              {/* Close button */}
              <button
                onClick={e => { e.stopPropagation(); close() }}
                style={{
                  position: 'absolute', top: 16, right: 16,
                  width: 36, height: 36, borderRadius: 9999,
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.18)',
                  color: 'rgba(255,255,255,0.8)', fontSize: 20,
                  cursor: 'pointer', display: 'flex',
                  alignItems: 'center', justifyContent: 'center',
                }}
              >×</button>

              {/* Spread row: ← pages → */}
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ duration: 0.25 }}
                onClick={e => e.stopPropagation()}
                style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', cursor: 'default' }}
              >
                <NavArrow onClick={goPrev} disabled={spreadIdx === 0} left />

                {/* Pages */}
                <div style={{ perspective: '1200px' }}>
                  <AnimatePresence custom={dir} initial={false} mode="wait">
                    <motion.div
                      key={spreadIdx}
                      custom={dir}
                      variants={slideVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
                      style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}
                    >
                      {cur.pages.map((page, i) => (
                        <img
                          key={page}
                          src={`${BASE}images/jan-position-statement/${page}`}
                          alt={`Page ${page.replace('.jpg', '')}`}
                          style={{
                            maxHeight: '72vh',
                            maxWidth: isCover ? '42vw' : '36vw',
                            objectFit: 'contain',
                            borderRadius: 8,
                            boxShadow: cur.pages.length === 1
                              ? '0 8px 40px rgba(0,0,0,0.6)'
                              : i === 0
                                ? '6px 0 28px rgba(0,0,0,0.5), -2px 0 8px rgba(0,0,0,0.2)'
                                : '-6px 0 28px rgba(0,0,0,0.5), 2px 0 8px rgba(0,0,0,0.2)',
                          }}
                        />
                      ))}
                    </motion.div>
                  </AnimatePresence>
                </div>

                <NavArrow onClick={goNext} disabled={spreadIdx === spreads.length - 1} left={false} />
              </motion.div>

              {/* Glass annotation */}
              <div
                onClick={e => e.stopPropagation()}
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  backdropFilter: 'blur(14px)',
                  WebkitBackdropFilter: 'blur(14px)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: 12,
                  padding: '10px 24px',
                  maxWidth: '65ch',
                  textAlign: 'center',
                  cursor: 'default',
                }}
              >
                <AnimatePresence mode="wait">
                  <motion.p
                    key={spreadIdx}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    className="font-body"
                    style={{ color: 'rgba(255,255,255,0.7)', fontSize: 13, lineHeight: 1.65, margin: 0 }}
                  >
                    {cur.annotation}
                  </motion.p>
                </AnimatePresence>
              </div>

              {/* Spread counter */}
              <div
                onClick={e => e.stopPropagation()}
                className="font-body tabular-nums"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 5,
                  padding: '3px 14px', borderRadius: 9999,
                  background: `${PASSION_RAW}14`,
                  border: `1px solid ${PASSION_RAW}30`,
                  fontSize: 12, letterSpacing: '0.06em',
                  cursor: 'default',
                }}
              >
                <span style={{ color: 'var(--clr-passion)', fontWeight: 700 }}>{spreadIdx + 1}</span>
                <span style={{ color: 'rgba(255,255,255,0.25)' }}>/</span>
                <span style={{ color: 'var(--clr-text2)' }}>{spreads.length}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  )
}
