import { useState, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import type { ReactNode } from 'react'

interface EvidenceCardProps {
  label?:   string
  caption?: string
  /** Float the card so prose text wraps around it. Use 'right' for most portrait images. */
  float?:   'left' | 'right'
  children: ReactNode
}

export function EvidenceCard({ label, caption, float, children }: EvidenceCardProps) {
  const [lightbox, setLightbox] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!lightbox) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setLightbox(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightbox])

  // Read img src/alt from the DOM at portal-open time
  const getLightboxSrc = () => {
    const img = containerRef.current?.querySelector('img')
    return img ? { src: img.src, alt: img.alt } : null
  }

  return (
    <figure
      className="not-prose rounded-2xl overflow-hidden bg-surface"
      style={float ? {
        float,
        width: '44%',
        margin: float === 'right' ? '0.25rem 0 1.5rem 2rem' : '0.25rem 2rem 1.5rem 0',
        clear: 'none',
      } : {
        marginTop: '3rem',
        marginBottom: '3rem',
      }}
    >
      {label && (
        <div className="px-6 pt-5 pb-2">
          <p className="font-body text-[10px] uppercase tracking-[0.2em] text-muted">{label}</p>
        </div>
      )}

      {/* Clickable image container */}
      <div
        ref={containerRef}
        className="p-6 flex justify-center bg-bg2 rounded-xl mx-3 mb-3 relative group cursor-zoom-in"
        onClick={() => setLightbox(true)}
      >
        {children}
        {/* Hover expand hint */}
        <div
          className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-150 pointer-events-none rounded-xl"
          style={{ background: 'rgba(0,0,0,0.08)' }}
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
      </div>

      {caption && (
        <figcaption className="px-6 pb-5">
          <p className="font-body text-xs text-muted italic">{caption}</p>
        </figcaption>
      )}

      {/* Lightbox portal */}
      {createPortal(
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

              {(() => {
                const img = getLightboxSrc()
                return img ? (
                  <img
                    src={img.src}
                    alt={img.alt}
                    onClick={e => e.stopPropagation()}
                    style={{ maxWidth: '94vw', maxHeight: '86vh', objectFit: 'contain', borderRadius: 8, cursor: 'default' }}
                  />
                ) : null
              })()}

              {caption && (
                <p className="font-body" style={{ color: 'rgba(255,255,255,0.9)', fontSize: 15, fontWeight: 500, textAlign: 'center', maxWidth: '70ch' }}>
                  {caption}
                </p>
              )}
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </figure>
  )
}

// ── Side-by-side wrapper ──────────────────────────────────────────────────────
// Number of columns adjusts automatically — 2 cards → 2 columns, 3 → 3, etc.

interface EvidenceRowProps {
  children: ReactNode
}

export function EvidenceRow({ children }: EvidenceRowProps) {
  return (
    <div
      className="not-prose my-12"
      style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(0, 1fr))', gap: '1rem' }}
    >
      {children}
    </div>
  )
}
