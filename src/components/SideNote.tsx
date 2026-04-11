import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import type { ReactNode } from 'react'

type Aspect = 'passion' | 'structure'

const aspectConfig = {
  passion: {
    label: 'Passion',
    color: 'var(--clr-passion)',
    cardBg: 'rgba(255, 77, 109, 0.05)',
    cardBorder: 'rgba(255, 77, 109, 0.18)',
    // 2 overlap the card, 4 float far outside in the margin — circles lean LEFT
    shapes: [
      { size: 80, pos: { top: '100px',    left: '-100px'  },  anim: 'floatA 8s ease-in-out infinite' },
      { size: 50, pos: { bottom: '-22px', right: '15%'   },  anim: 'floatB 11s ease-in-out infinite' },
      { size: 55, pos: { top: '-105px',   left: '-25px'  },  anim: 'floatC 10s ease-in-out infinite' },
      { size: 38, pos: { top: '20%',      left: '-85px'  },  anim: 'floatA 15s ease-in-out infinite 0.5s' },
      { size: 60, pos: { bottom: '-90px', left: '-15px'  },  anim: 'floatB 12s ease-in-out infinite' },
      { size: 20, pos: { top: '-80px',    right: '28%'   },  anim: 'floatC 14s ease-in-out infinite 1.5s' },
    ],
    shapeBase: {
      borderRadius: '50%',
      background: 'rgba(255, 77, 109, 0.55)',
      boxShadow: '0 0 20px rgba(255, 77, 109, 0.4)',
    },
  },
  structure: {
    label: 'Structure',
    color: 'var(--clr-cyan)',
    cardBg: 'rgba(34, 211, 238, 0.04)',
    cardBorder: 'rgba(34, 211, 238, 0.15)',
    // 2 overlap the card, 4 float far outside in the margin — squares lean RIGHT
    shapes: [
      { size: 72, pos: { top: '-22px',    right: '-12px'  }, anim: 'floatC 9s ease-in-out infinite' },
      { size: 44, pos: { bottom: '-18px', left: '20%'    }, anim: 'floatA 13s ease-in-out infinite' },
      { size: 50, pos: { top: '-100px',   right: '-28px' }, anim: 'floatB 11s ease-in-out infinite' },
      { size: 34, pos: { top: '25%',      right: '-80px' }, anim: 'floatC 15s ease-in-out infinite' },
      { size: 26, pos: { bottom: '-85px', right: '-18px' }, anim: 'floatA 12s ease-in-out infinite 1s' },
      { size: 18, pos: { top: '-75px',    left: '32%'    }, anim: 'floatB 17s ease-in-out infinite 2s' },
    ],
    shapeBase: {
      borderRadius: '4px',
      background: 'rgba(34, 211, 238, 0.5)',
      boxShadow: '0 0 16px rgba(34, 211, 238, 0.35)',
    },
  },
}

export function SideNote({
  children,
  image,
  aspect,
}: {
  children: ReactNode
  image?: string
  aspect: Aspect
}) {
  const cfg = aspectConfig[aspect]
  const [lightbox, setLightbox] = useState(false)

  useEffect(() => {
    if (!lightbox) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setLightbox(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightbox])

  return (
    <div className={`sidenote-anchor sidenote-${aspect}`}>
      <div
        className="sidenote-card"
        style={{
          background: cfg.cardBg,
          border: `1px solid ${cfg.cardBorder}`,
        }}
      >
        {/* Animated shapes */}
        {cfg.shapes.map((s, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              width: s.size,
              height: s.size,
              animation: s.anim,
              pointerEvents: 'none',
              zIndex: 0,
              ...cfg.shapeBase,
              ...s.pos,
            }}
          />
        ))}

        {/* Content */}
        <div style={{ position: 'relative', zIndex: 1 }}>
          <p
            className="font-body text-[10px] uppercase tracking-[0.22em] mb-2"
            style={{ color: cfg.color }}
          >
            {cfg.label}
          </p>
          <div className="font-body text-xs text-muted leading-relaxed space-y-2">
            {children}
          </div>
          {image && (
            <div className="relative group mt-3 cursor-zoom-in" onClick={() => setLightbox(true)}>
              <img
                src={image}
                alt=""
                className="w-full rounded-lg object-cover"
                loading="lazy"
              />
              {/* Hover expand hint */}
              <div
                className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-150 pointer-events-none rounded-lg"
                style={{ background: 'rgba(0,0,0,0.08)' }}
              >
                <div style={{
                  width: 28, height: 28, borderRadius: 9999,
                  background: 'rgba(10,8,26,0.75)',
                  backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)',
                  border: '1px solid rgba(255,255,255,0.22)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'white', fontSize: 13,
                }}>⤢</div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Lightbox portal */}
      {image && createPortal(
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
              <img
                src={image}
                alt=""
                onClick={e => e.stopPropagation()}
                style={{ maxWidth: '94vw', maxHeight: '86vh', objectFit: 'contain', borderRadius: 8, cursor: 'default' }}
              />
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </div>
  )
}
