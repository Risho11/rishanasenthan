import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useReveal } from '../hooks/useReveal'

// ─────────────────────────────────────────────────────────────────────────────
// Position page — morph shape in left column driven by scroll progress.
// Edit all text strings directly in this file.
// ─────────────────────────────────────────────────────────────────────────────

const passionValues  = [
  { label: 'Connection',    text: '[How empathy governs your approach — Edit in Position.tsx]' },
  { label: 'Creativity', text: '[Creativity as fuel — Edit in Position.tsx]' },
  { label: 'Ethics',     text: 'Dealing with real people and real consequences requires that every decision is made with stakeholder needs in mind.' },
  { label: 'Curiosity',  text: '[Challenging assumptions and asking why — Edit in Position.tsx]' },
]

const structureValues = [
  { label: 'Efficiency', text: '[Time as the governing constraint — Edit in Position.tsx]' },
  { label: 'Scope',      text: '[Continuous scoping — what to focus on — Edit in Position.tsx]' },
  { label: 'Priority',   text: '[Visual systems to quantify importance — Edit in Position.tsx]' },
  { label: 'Clarity',    text: '[Documentation, transferability, hand-off readiness — Edit in Position.tsx]' },
]

// MorphSidebar — framer-motion driven by scroll progress between two refs
function MorphSidebar({
  passionRef,
  structureRef,
}: {
  passionRef: React.RefObject<HTMLDivElement | null>
  structureRef: React.RefObject<HTMLDivElement | null>
}) {
  const [progress, setProgress] = useState(0) // 0 = full circle, 1 = full square

  useEffect(() => {
    const handler = () => {
      const pEl = passionRef.current
      const sEl = structureRef.current
      if (!pEl || !sEl) return

      const vh = window.innerHeight

      // Use stable page-relative positions (offsetTop doesn't change on scroll)
      const passionMidY   = pEl.offsetTop + pEl.offsetHeight * 0.65
      const structureMidY = sEl.offsetTop + sEl.offsetHeight * 0.35

      // Morph starts when passionMidY scrolls to viewport center,
      // ends when structureMidY scrolls to viewport center.
      // This spans the full gap between sections → very gradual.
      const startScroll = passionMidY   - vh * 0.5
      const endScroll   = structureMidY - vh * 0.5
      const range       = endScroll - startScroll

      const rawProgress = range > 0 ? (window.scrollY - startScroll) / range : 0

      setProgress(Math.min(1, Math.max(0, rawProgress)))
    }

    window.addEventListener('scroll', handler, { passive: true })
    handler()
    return () => window.removeEventListener('scroll', handler)
  }, [passionRef, structureRef])

  // Interpolated values
  const borderRadius = `${50 - progress * 46}%` // 50% circle → 4% near-square
  const r1 = Math.round(255 + (139 - 255) * progress)
  const g1 = Math.round(77  + (92  - 77)  * progress)
  const b1 = Math.round(109 + (246 - 109) * progress)
  const r2 = Math.round(139 + (34  - 139) * progress)
  const g2 = Math.round(92  + (211 - 92)  * progress)
  const b2 = Math.round(246 + (238 - 246) * progress)

  const background   = `linear-gradient(135deg, rgb(${r1},${g1},${b1}), rgb(${r2},${g2},${b2}))`
  const glowR        = Math.round(255 + (139 - 255) * progress)
  const glowG        = Math.round(77  + (92  - 77)  * progress)
  const glowB        = Math.round(109 + (246 - 109) * progress)
  const glowColor    = `rgba(${glowR},${glowG},${glowB},0.35)`
  const label        = progress < 0.5 ? 'Passion' : 'Structure'
  const labelOpacity = progress < 0.4 ? 1 : progress > 0.6 ? 1 : 1 - Math.abs(progress - 0.5) * 3
  const labelColor   = progress < 0.5 ? 'var(--clr-passion)' : 'var(--clr-purple)'

  return (
    <div className="hidden lg:flex flex-col items-center gap-6 sticky top-1/2 -translate-y-1/2 w-48 flex-shrink-0">
      <div
        className="morph-shape-base"
        style={{
          borderRadius,
          background,
          boxShadow: `0 0 60px ${glowColor}, 0 0 120px ${glowColor}`,
          transition: 'box-shadow 0.4s ease',
        }}
      />
      <p
        className="font-display text-xs font-semibold uppercase tracking-[0.2em]"
        style={{ color: labelColor, opacity: labelOpacity, transition: 'color 0.3s ease, opacity 0.15s ease' }}
      >
        {label}
      </p>
      {/* Progress bar */}
      <div className="w-0.5 h-16 bg-surface2 rounded-full overflow-hidden">
        <div
          className="w-full rounded-full transition-all duration-150"
          style={{
            height: `${progress * 100}%`,
            background: 'linear-gradient(to bottom, var(--clr-passion), var(--clr-purple))',
          }}
        />
      </div>
    </div>
  )
}

export function Position() {
  useReveal()
  const passionRef   = useRef<HTMLDivElement>(null)
  const structureRef = useRef<HTMLDivElement>(null)

  return (
    <div className="pt-16">

      {/* ── Hero header ──────────────────────────────────────────── */}
      <section className="relative dot-grid overflow-hidden py-36 px-8">
        <div className="orb orb-passion" style={{ top: '-10%', right: '10%' }} />
        <div className="orb orb-purple"  style={{ bottom: '-20%', left: '5%' }} />

        <div className="relative z-10 max-w-4xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-body text-xs uppercase tracking-[0.3em] text-purple mb-7"
          >
            Position Statement
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display font-extrabold text-primary leading-[0.9] mb-8"
            style={{ fontSize: 'clamp(3rem, 8vw, 6rem)' }}
          >
            My Engineering<br />
            <span className="gradient-text">Design Position</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-body text-lg text-muted max-w-xl leading-loose"
          >
            [Introductory paragraph — frame the passion ↔ structure idea.
            Edit directly in src/pages/Position.tsx]
          </motion.p>
        </div>
      </section>

      {/* ── Two-column: sticky morph + content ───────────────────── */}
      <section className="max-w-6xl mx-auto px-8 py-28">
        <div className="flex gap-20 xl:gap-32 items-start">

          <MorphSidebar passionRef={passionRef} structureRef={structureRef} />

          <div className="flex-1 space-y-28">

            {/* PASSION */}
            <div ref={passionRef} className="scroll-mt-24">
              <div className="reveal">
                <div
                  className="inline-block px-3 py-1 rounded-full text-xs font-body uppercase tracking-widest mb-7"
                  style={{ background: 'var(--clr-passion-glow)', color: 'var(--clr-passion)' }}
                >
                  Passion
                </div>
                <h2
                  className="font-display font-extrabold text-primary mb-6 leading-tight"
                  style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)' }}
                >
                  The fuel that drives<br />human-centered design.
                </h2>
                <p className="font-body text-base text-muted leading-loose max-w-prose mb-12">
                  [Your passion section — empathy, creativity, ethics, challenging assumptions.
                  Write your actual position here. Edit in src/pages/Position.tsx]
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {passionValues.map(({ label, text }, i) => (
                  <div
                    key={label}
                    className={`reveal reveal-delay-${i + 1} glass-card rounded-xl p-6 border-l-4`}
                    style={{ borderLeftColor: 'var(--clr-passion)' }}
                  >
                    <p className="font-display text-sm font-bold text-primary mb-2">{label}</p>
                    <p className="font-body text-sm text-muted leading-relaxed">{text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* CONNECTOR */}
            <div className="reveal flex items-start gap-8">
              <div className="flex-shrink-0 pt-2">
                <div
                  className="w-0.5 h-24 rounded-full"
                  style={{ background: 'linear-gradient(to bottom, var(--clr-passion), var(--clr-purple))' }}
                />
              </div>
              <blockquote className="font-display text-xl font-light italic text-muted leading-relaxed max-w-sm pt-2">
                [Transitional thought — how unconstrained passion without structure stays
                undirected, and why the balance matters. Edit in src/pages/Position.tsx]
              </blockquote>
            </div>

            {/* STRUCTURE */}
            <div ref={structureRef} className="scroll-mt-24">
              <div className="reveal">
                <div
                  className="inline-block px-3 py-1 rounded-full text-xs font-body uppercase tracking-widest mb-7"
                  style={{ background: 'var(--clr-purple-glow)', color: 'var(--clr-purple)' }}
                >
                  Structure
                </div>
                <h2
                  className="font-display font-extrabold text-primary mb-6 leading-tight"
                  style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)' }}
                >
                  The lens that channels<br />passion into impact.
                </h2>
                <p className="font-body text-base text-muted leading-loose max-w-prose mb-12">
                  [Your structure section — efficiency, scope, priority, clarity,
                  documentation as version history. Edit in src/pages/Position.tsx]
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {structureValues.map(({ label, text }, i) => (
                  <div
                    key={label}
                    className={`reveal reveal-delay-${i + 1} glass-card rounded-xl p-6 border-l-4`}
                    style={{ borderLeftColor: 'var(--clr-purple)' }}
                  >
                    <p className="font-display text-sm font-bold text-primary mb-2">{label}</p>
                    <p className="font-body text-sm text-muted leading-relaxed">{text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* EVOLUTION */}
            <div className="reveal border-t border-border pt-16">
              <p className="font-body text-xs uppercase tracking-[0.25em] text-muted mb-4">
                Evolution — since January 2026
              </p>
              <h3 className="font-display text-3xl font-bold text-primary mb-6 leading-tight">
                How my position has grown
              </h3>
              <p className="font-body text-base text-muted leading-loose max-w-prose">
                [Reflect on how your position has shifted since your Praxis I position statement.
                What has been reinforced? What has changed? Edit in src/pages/Position.tsx]
              </p>
            </div>

          </div>
        </div>
      </section>
    </div>
  )
}
