import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, useMotionValue, useTransform, animate } from 'framer-motion'
import { useReveal } from '../hooks/useReveal'

// ── Toggle: set false to hide the two small accent shapes beside the hero shape
const SHOW_EXTRA_SHAPES = true

// ── Project cards — edit description and subtitle here ───────────────────────
const projectCards = [
  {
    id:          'lotion',
    title:       'Lotion Dispensing System',
    subtitle:    'Praxis I · Accessibility',
    description: '[One-line description of the project. Edit in src/pages/Home.tsx]',
    path:        '/projects/lotion',
    accent:      'var(--clr-passion)',
    glow:        'var(--clr-passion-glow)',
    tag:         'Frame · Converge',
  },
  {
    id:          'bridge',
    title:       'CIV102 Bridge Design',
    subtitle:    'CIV102 · Structural Engineering',
    description: '[One-line description of the project. Edit in src/pages/Home.tsx]',
    path:        '/projects/bridge',
    accent:      'var(--clr-cyan)',
    glow:        'var(--clr-cyan-glow)',
    tag:         'Converge · Represent',
  },
  {
    id:          'film',
    title:       'Filmography Enabler',
    subtitle:    'Praxis II · Accessibility',
    description: '[One-line description of the project. Edit in src/pages/Home.tsx]',
    path:        '/projects/film',
    accent:      'var(--clr-purple)',
    glow:        'var(--clr-purple-glow)',
    tag:         'Frame · Represent',
  },
]

// Main hero shape + optional accent shapes, all sharing one motion value.
// useMotionValue + animate (not useState) means zero React re-renders during
// the morph — that's what eliminates the choppiness.
function HeroShapeArea() {
  const progress = useMotionValue(0)

  useEffect(() => {
    let target = 1
    let tid: ReturnType<typeof setTimeout>
    const step = (delay: number) => {
      tid = setTimeout(() => {
        animate(progress, target, { duration: 2.6, ease: [0.4, 0, 0.2, 1] })
        target = 1 - target
        step(4500)
      }, delay)
    }
    step(1200) // first morph after entrance animation settles
    return () => { clearTimeout(tid); progress.stop() }
  }, [progress])

  // Main shape derived values
  const mainRadius = useTransform(progress, [0, 1], ['50%', '28px'])
  const mainRotate = useTransform(progress, [0, 1], [0, 15])
  const mainL1     = useTransform(progress, [0, 1], [1, 0])
  const mainL2     = useTransform(progress, [0, 1], [0, 1])
  const mainShadow = useTransform(progress, [0, 1], [
    '0 0 90px rgba(255,77,109,0.50), 0 0 180px rgba(139,92,246,0.22)',
    '0 0 90px rgba(139,92,246,0.50), 0 0 180px rgba(34,211,238,0.22)',
  ])

  // Mini shape mirrors the main (same progress, slightly different range)
  const miniRadius = useTransform(progress, [0, 1], ['50%', '10px'])
  const miniRotate = useTransform(progress, [0, 1], [0, -10])
  const miniL1     = useTransform(progress, [0, 1], [0.9, 0])
  const miniL2     = useTransform(progress, [0, 1], [0, 0.9])

  return (
    <div className="hidden lg:flex items-center gap-10 flex-shrink-0">

      {/* ── Accent shapes — left of main ──────────────────────── */}
      {SHOW_EXTRA_SHAPES && (
        <div className="flex flex-col items-center gap-8">
          {/* Mini morph — mirrors the main shape */}
          <motion.div style={{
            width: 72, height: 72, flexShrink: 0,
            position: 'relative', overflow: 'hidden',
            borderRadius: miniRadius, rotate: miniRotate,
            boxShadow: '0 0 24px rgba(139,92,246,0.30)',
          }}>
            <motion.div style={{ position: 'absolute', inset: 0, opacity: miniL1, background: 'linear-gradient(135deg, #FF4D6D, #8B5CF6)' }} />
            <motion.div style={{ position: 'absolute', inset: 0, opacity: miniL2, background: 'linear-gradient(135deg, #8B5CF6, #22D3EE)' }} />
          </motion.div>

          {/* Hollow ring */}
          <motion.div
            style={{ width: 52, height: 52, flexShrink: 0, borderRadius: '50%', border: '2px solid rgba(34,211,238,0.40)' }}
            animate={{ rotate: [0, 360], scale: [1, 1.12, 1] }}
            transition={{
              rotate: { duration: 20, repeat: Infinity, ease: 'linear' },
              scale:  { duration: 6,  repeat: Infinity, ease: 'easeInOut' },
            }}
          />
        </div>
      )}

      {/* ── Main shape ─────────────────────────────────────────── */}
      <motion.div style={{
        width: 300, height: 300, flexShrink: 0,
        position: 'relative', overflow: 'hidden',
        borderRadius: mainRadius, rotate: mainRotate, boxShadow: mainShadow,
      }}>
        <motion.div style={{ position: 'absolute', inset: 0, opacity: mainL1, background: 'linear-gradient(135deg, #FF4D6D 0%, #8B5CF6 100%)' }} />
        <motion.div style={{ position: 'absolute', inset: 0, opacity: mainL2, background: 'linear-gradient(135deg, #8B5CF6 0%, #22D3EE 100%)' }} />
      </motion.div>
    </div>
  )
}

export function Home() {
  useReveal()

  return (
    <div>
      {/* ══════════════════════════════════════════════════════
          HERO
      ══════════════════════════════════════════════════════ */}
      <section className="relative min-h-screen dot-grid flex items-center overflow-hidden pt-16">

        {/* Animated orbs */}
        <div className="orb orb-passion" style={{ top: '10%', right: '-5%' }} />
        <div className="orb orb-purple"  style={{ top: '55%', left: '-8%' }} />
        <div className="orb orb-cyan"    style={{ bottom: '10%', right: '20%' }} />


        <div className="relative z-10 max-w-6xl mx-auto px-8 py-28 w-full flex items-center justify-between gap-16">
          <div className="flex-1">
            {/* Eyebrow */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="font-body text-xs uppercase tracking-[0.3em] text-muted mb-10"
            >
              ESC102 — Engineering Design Portfolio · 2026
            </motion.p>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-display font-extrabold leading-[0.9] text-primary mb-6"
              style={{ fontSize: 'clamp(3.5rem, 9vw, 7rem)' }}
            >
              Rishana<br />
              <span className="gradient-text">Senthan</span>
            </motion.h1>

            {/* Tagline — edit this */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="font-body text-lg text-muted max-w-md leading-relaxed mb-12"
            >
              [Your tagline — the passion ↔ structure idea in one sentence.
              Edit directly in src/pages/Home.tsx]
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex gap-4 flex-wrap"
            >
              <Link
                to="/position"
                className="btn-glow inline-flex items-center px-7 py-3.5 rounded-lg font-display text-sm font-semibold text-primary"
                style={{ background: 'linear-gradient(135deg, var(--clr-passion), var(--clr-purple))' }}
              >
                My Position →
              </Link>
              <Link
                to="/projects/lotion"
                className="btn-glow inline-flex items-center px-7 py-3.5 rounded-lg font-display text-sm font-semibold text-primary border border-border hover:border-border2 transition-colors"
              >
                View Projects
              </Link>
            </motion.div>
          </div>

          {/* Morphing shape + accent shapes */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            <HeroShapeArea />
          </motion.div>
        </div>

        {/* Scroll cue */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
          <span className="font-body text-[10px] uppercase tracking-[0.25em] text-dim">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity }}
            className="w-px h-8 bg-gradient-to-b from-muted to-transparent"
          />
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          POSITION TEASER
      ══════════════════════════════════════════════════════ */}
      <section>
        <div className="max-w-6xl mx-auto px-8 py-24">
          <div className="max-w-3xl">
            <p className="reveal font-body text-xs uppercase tracking-[0.25em] text-purple mb-5">
              Design position
            </p>
            <h2 className="reveal reveal-delay-1 font-display font-bold text-primary mb-6 leading-tight"
                style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
              Passion, shaped by structure.
            </h2>
            <p className="reveal reveal-delay-2 font-body text-base text-muted leading-loose mb-10 max-w-prose">
              [2–3 sentence summary of your position — the core tension between unconstrained
              passion and the structure that makes it useful. Edit in src/pages/Home.tsx]
            </p>
            <Link
              to="/position"
              className="reveal reveal-delay-3 inline-flex items-center gap-2 font-display text-sm font-semibold text-purple hover:text-cyan transition-colors duration-200 group"
            >
              Read my full position statement
              <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          HOW TO READ (assessor guide)
      ══════════════════════════════════════════════════════ */}
      <section>
        <div className="max-w-6xl mx-auto px-8 py-20">
          <p className="reveal font-body text-xs uppercase tracking-[0.25em] text-muted mb-10">
            Navigation guide
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                label: 'Position',
                link:  '/position',
                color: 'var(--clr-passion)',
                desc:  'The lens through which all projects and CTMFs are interpreted. Start here.',
              },
              {
                label: 'Projects',
                link:  '/projects/lotion',
                color: 'var(--clr-purple)',
                desc:  'Three design experiences with full process annotations and CTMF references.',
              },
              {
                label: 'CTMFs',
                link:  '/ctmfs',
                color: 'var(--clr-cyan)',
                desc:  'Detailed assessments of tools, organized and filterable by Frame · Diverge · Converge · Represent.',
              },
            ].map((item, i) => (
              <Link
                key={item.label}
                to={item.link}
                className={`reveal reveal-delay-${i + 1} glass-card rounded-xl p-7 block group`}
              >
                <div className="w-8 h-0.5 mb-6 transition-all duration-300 group-hover:w-12"
                     style={{ background: item.color }} />
                <p className="font-display text-lg font-bold text-primary mb-3 group-hover:text-purple transition-colors duration-200">
                  {item.label}
                </p>
                <p className="font-body text-sm text-muted leading-relaxed">{item.desc}</p>
                <p className="font-display text-xs text-muted mt-5 group-hover:text-primary transition-colors duration-200">
                  Explore →
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          PROJECT CARDS
      ══════════════════════════════════════════════════════ */}
      <section>
        <div className="max-w-6xl mx-auto px-8 py-28">
          <p className="reveal font-body text-xs uppercase tracking-[0.25em] text-muted mb-16">
            Design projects — 2025–2026
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projectCards.map((project, i) => (
              <Link
                key={project.id}
                to={project.path}
                className={`reveal reveal-delay-${i + 1} glass-card rounded-xl p-8 block group`}
              >
                {/* Top accent bar */}
                <div
                  className="h-0.5 w-12 mb-8 transition-all duration-300 group-hover:w-20"
                  style={{ background: project.accent }}
                />

                <p className="font-body text-[11px] uppercase tracking-[0.2em] text-muted mb-3">
                  {project.subtitle}
                </p>
                <h3 className="font-display text-xl font-bold text-primary mb-4 leading-snug">
                  {project.title}
                </h3>
                <p className="font-body text-sm text-muted mb-6 leading-relaxed">
                  {project.description}
                </p>

                {/* FDCR tag */}
                <div
                  className="inline-flex items-center px-3 py-1 rounded-full text-[10px] font-body uppercase tracking-widest mb-6"
                  style={{ background: project.glow, color: project.accent }}
                >
                  {project.tag}
                </div>

                <p
                  className="font-display text-sm font-semibold transition-colors duration-200 block"
                  style={{ color: project.accent }}
                >
                  View project →
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
