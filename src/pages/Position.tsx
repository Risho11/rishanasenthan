import { useEffect, useRef, useState } from 'react'
import { MorphShape } from '../components/MorphShape'

// ─────────────────────────────────────────────────────────────────────────────
// Position page — two-column layout with a sticky MorphShape in the left column.
// The shape transitions circle → square as the user scrolls from the
// "Passion" section to the "Structure" section.
//
// All text in this file is placeholder. Edit the strings directly here,
// or — if you prefer to keep all content in one place — move the text
// into content/position.mdx and import it like the project pages.
// ─────────────────────────────────────────────────────────────────────────────

export function Position() {
  const [morphVariant, setMorphVariant] = useState<'circle' | 'square'>('circle')
  const passionRef   = useRef<HTMLDivElement>(null)
  const structureRef = useRef<HTMLDivElement>(null)

  // IntersectionObserver drives the morph based on which section is in view.
  // Adjust threshold / rootMargin to tune the transition timing.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          if (entry.target === structureRef.current) setMorphVariant('square')
          if (entry.target === passionRef.current)   setMorphVariant('circle')
        }
      },
      { threshold: 0.35, rootMargin: '-10% 0px -35% 0px' },
    )

    if (passionRef.current)   observer.observe(passionRef.current)
    if (structureRef.current) observer.observe(structureRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="pt-16 page-enter">

      {/* ── Dark header ──────────────────────────────────────────────────── */}
      <section className="bg-void text-paper py-32 px-8">
        <div className="max-w-4xl mx-auto">
          <p className="font-body text-[11px] uppercase tracking-[0.25em] text-muted mb-7">
            Position Statement
          </p>
          <h1
            className="font-display font-black text-paper leading-[0.9] mb-8"
            style={{ fontSize: 'clamp(3rem, 8vw, 5.5rem)' }}
          >
            My Engineering<br />Design Position
          </h1>
          <p className="font-body text-lg max-w-xl leading-loose"
             style={{ color: 'var(--clr-paper)', opacity: 0.55 }}>
            [Introductory paragraph — frame the passion ↔ structure idea for the reader.
            Edit this directly in src/pages/Position.tsx]
          </p>
        </div>
      </section>

      {/* ── Two-column: sticky morph + scrolling content ─────────────────── */}
      <section className="max-w-6xl mx-auto px-8 py-28">
        <div className="flex gap-16 xl:gap-28 items-start">

          {/* Left: sticky MorphShape — hidden on mobile */}
          <div className="hidden lg:block w-44 flex-shrink-0">
            <div className="sticky flex flex-col items-center gap-5" style={{ top: '50vh', transform: 'translateY(-50%)' }}>
              <MorphShape variant={morphVariant} />
              <p className="font-body text-[10px] uppercase tracking-[0.2em] text-muted transition-all duration-700">
                {morphVariant === 'circle' ? 'Passion' : 'Structure'}
              </p>
            </div>
          </div>

          {/* Right: scrollable content */}
          <div className="flex-1 space-y-24">

            {/* ─── PASSION ─────────────────────────────────────────────── */}
            <div ref={passionRef} className="scroll-mt-24">
              <div className="h-px w-12 bg-passion mb-8" />
              <h2 className="font-display font-black text-ink mb-6 leading-tight"
                  style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)' }}>
                Passion
              </h2>
              <p className="font-body text-base text-muted leading-loose max-w-prose mb-12">
                [Your passion section — human-centered empathy, creativity, ethics,
                challenging assumptions. Write your actual position here.]
              </p>

              {/* Governing values grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { label: 'Empathy',   text: '[How empathy governs your design approach. Edit in Position.tsx]' },
                  { label: 'Creativity',text: '[Creativity as fuel — what this means to you. Edit in Position.tsx]' },
                  { label: 'Ethics',    text: '[Your ethical obligations as an engineering designer. Edit in Position.tsx]' },
                  { label: 'Curiosity', text: '[Challenging assumptions and asking why. Edit in Position.tsx]' },
                ].map(({ label, text }) => (
                  <div key={label} className="border-l-2 border-passion pl-5 py-1">
                    <p className="font-display text-sm font-semibold text-ink mb-1.5">{label}</p>
                    <p className="font-body text-sm text-muted leading-relaxed">{text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* ─── CONNECTOR ───────────────────────────────────────────── */}
            <div className="flex items-start gap-6 py-2">
              <div className="flex-shrink-0 pt-1">
                <div
                  className="w-px h-20"
                  style={{ background: 'linear-gradient(to bottom, var(--clr-passion), var(--clr-structure))' }}
                />
              </div>
              <p className="font-display text-lg font-light italic text-muted leading-relaxed max-w-sm pt-2">
                [Transitional thought — how unconstrained passion is undirected,
                and why structure channels it without suppressing it. Edit in Position.tsx]
              </p>
            </div>

            {/* ─── STRUCTURE ───────────────────────────────────────────── */}
            <div ref={structureRef} className="scroll-mt-24">
              <div className="h-px w-12 bg-structure mb-8" />
              <h2 className="font-display font-black text-ink mb-6 leading-tight"
                  style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)' }}>
                Structure
              </h2>
              <p className="font-body text-base text-muted leading-loose max-w-prose mb-12">
                [Your structure section — efficiency, scope, priority, clarity,
                documentation as version history. Write your actual position here.]
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { label: 'Efficiency', text: '[Time as the governing constraint — iteration within limits. Edit in Position.tsx]' },
                  { label: 'Scope',      text: '[Continuous scoping — what to focus on and what to cut. Edit in Position.tsx]' },
                  { label: 'Priority',   text: '[Visual systems to quantify and communicate importance. Edit in Position.tsx]' },
                  { label: 'Clarity',    text: '[Documentation, transferability, hand-off readiness. Edit in Position.tsx]' },
                ].map(({ label, text }) => (
                  <div key={label} className="border-l-2 border-structure pl-5 py-1">
                    <p className="font-display text-sm font-semibold text-ink mb-1.5">{label}</p>
                    <p className="font-body text-sm text-muted leading-relaxed">{text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* ─── EVOLUTION ───────────────────────────────────────────── */}
            <div className="border-t border-edge pt-14">
              <p className="font-body text-[11px] uppercase tracking-[0.2em] text-muted mb-4">
                Evolution — since January 2026
              </p>
              <h3 className="font-display text-3xl font-bold text-ink mb-6 leading-tight">
                How my position has grown
              </h3>
              <p className="font-body text-base text-muted leading-loose max-w-prose">
                [Reflect on how your position has shifted since your Praxis I position
                statement. What has been reinforced? What has changed?
                Edit directly in src/pages/Position.tsx]
              </p>
            </div>

          </div>
        </div>
      </section>
    </div>
  )
}
