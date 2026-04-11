import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useReveal } from '../hooks/useReveal'
import { PositionBooklet } from '../components/PositionBooklet'

// ─────────────────────────────────────────────────────────────────────────────
// Position page — morph shape in left column driven by scroll progress.
// Edit all text strings directly in this file.
// ─────────────────────────────────────────────────────────────────────────────

// Primary structural values — given full treatment
const structurePrimary = [
  { label: 'Priority',   text: 'There are always many aspects of a design project to consider, and often requires informed decisions on what tasks to focus on. Setting priorities is cruicial for many points of the design process, such as design scope decisions, selecting requirements for testing, and even prioritizing time and the tasks for the team to complete by the day or week. This helps make sure things get done and have a meaningful impact.' },
  { label: 'Clarity',    text: 'Simplicity is key in communication, which is essential in any human-centered project. In both communicating ideas to the design team and to external stakeholders, clarity and conciseness is the pathway to understanding. Only then can passion be expressed and grasped by the audience, team members and community stakeholders alike.' },
]

// Secondary structural values — brief, supporting
const structureSecondary = [
  { label: 'Time as a constraint',    text: 'A design can never fully be \'complete\', but every project has a time frame. Learning to practice efficiency and knowing what to focus on helps to streamline the process no matter how little the team is given.' },
  { label: 'Scope and Purpose', text: 'Scoping is a process that should be asked throughout the project, no matter what stage. Once the **main** idea – the purpose or fundamental value – is established, it\'s easier to generate ideas, focus progress in the right direction, and explain concepts meaningfully.' },
]

// MorphSidebar — sticky, stays centred in viewport while scrolling through the section
function MorphSidebar({
  passionRef,
  structureRef,
}: {
  passionRef:   React.RefObject<HTMLDivElement | null>
  structureRef: React.RefObject<HTMLDivElement | null>
}) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const handler = () => {
      const pEl = passionRef.current
      const sEl = structureRef.current
      if (!pEl || !sEl) return

      const vh      = window.innerHeight
      const scrollY = window.scrollY

      const passionTop    = pEl.getBoundingClientRect().top   + scrollY
      const structureTop  = sEl.getBoundingClientRect().top   + scrollY

      const passionMidY   = passionTop  + pEl.offsetHeight * 0.65
      // End slightly past the bottom of structure so morph fully completes
      const structureEndY = structureTop + sEl.offsetHeight * 0.5

      const startScroll = passionMidY   - vh * 0.5
      const endScroll   = structureEndY - vh * 0.5
      const range       = endScroll - startScroll -10

      setProgress(Math.min(1, Math.max(0, range > 0 ? (scrollY - startScroll) / range : 0)))
    }

    window.addEventListener('scroll', handler, { passive: true })
    handler()
    return () => window.removeEventListener('scroll', handler)
  }, [passionRef, structureRef])

  const borderRadius = `${50 - progress * 46}%`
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
  const docRef       = useRef<HTMLElement>(null)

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
            My perspective on engineering design, shaped by my experiences, beliefs, and core values as an student engineer and as an individual.
          </motion.p>
        </div>
      </section>

      {/* ── Two-column: sticky morph + content ───────────────────── */}
      {/* Includes Documentation so the sticky shape stays visible through it */}
      <section className="max-w-6xl mx-auto px-8 py-28">
        <div className="flex gap-20 xl:gap-32 items-start">

          <MorphSidebar passionRef={passionRef} structureRef={structureRef} />

          <div className="flex-1 space-y-28">

            {/* PASSION */}
            <div ref={passionRef} className="scroll-mt-24">
              <div className="reveal">
                <p
                  className="font-display text-sm font-bold uppercase tracking-[0.25em] mb-6"
                  style={{ color: 'var(--clr-passion)' }}
                >
                  Passion
                </p>
                <h2
                  className="font-display font-extrabold text-primary mb-8 leading-tight"
                  style={{ fontSize: 'clamp(2.8rem, 6vw, 4.5rem)' }}
                >
                  The essence of<br />human-centered design.
                </h2>

                {/* Core statement — pull-quote */}
                <blockquote
                  className="font-display font-semibold leading-snug mb-12 max-w-prose"
                  style={{
                    fontSize: 'clamp(1.15rem, 2.2vw, 1.45rem)',
                    color: 'var(--clr-text)',
                    borderLeft: '2px solid var(--clr-passion)',
                    paddingLeft: '1.5rem',
                  }}
                >
                  Engineering design is for people, by people — this means that stakeholders
                  deserve nothing less than engineers who listen to their needs and are fully
                  motivated to their values.
                </blockquote>

                <div className="reveal space-y-6 max-w-prose">
                  <p className="font-body text-base text-muted leading-loose">
                    Everything I do both on and off-campus is governed by passion, shaped by my
                    artistic background and my curiosity. I work not with the inconsistent sense
                    of intermittent motivation but a deep-seated passion towards a core goal that
                    sticks through the highs and lows of every project.
                  </p>
                  <p className="font-body text-base text-muted leading-loose">
                    Ideation and stakeholder understanding is best formed through creativity and
                    curiosity that cannot be forced. If I cannot see myself passionate about a
                    project, my philosophy is that I'm better off not doing it.
                  </p>
                  <p className="font-body text-base text-muted leading-loose">
                    I intend to put my 100% into everything I work on — especially when dealing
                    with real people and making decisions that have real consequences.
                  </p>
                </div>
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
                Passion is the fundamental groundwork for any design project, but passion alone can lead to aimless ideation without any true purpose or direction. There needs to be another aspect to engineering design to shape and guide this passion and direct it to where it actually matters.
              </blockquote>
            </div>

            {/* STRUCTURE */}
            <div ref={structureRef} className="scroll-mt-24">
              <div className="reveal">
                <p
                  className="font-display text-sm font-bold uppercase tracking-[0.25em] mb-6"
                  style={{ color: 'var(--clr-purple)' }}
                >
                  Structure
                </p>
                <h2
                  className="font-display font-extrabold text-primary mb-6 leading-tight"
                  style={{ fontSize: 'clamp(2.8rem, 6vw, 4.5rem)' }}
                >
                  Channeling passion<br />where it matters.
                </h2>
                <p className="font-body text-base text-muted leading-loose max-w-prose mb-12">
                  Structure makes sure that passion is directed in the right place, establishes purpose, and guides team communication and quality of design work.
                </p>
              </div>

              {/* Primary — Priority + Clarity, defined rows with left accent */}
              <div className="space-y-3 mb-10">
                {structurePrimary.map(({ label, text }, i) => (
                  <div
                    key={label}
                    className={`reveal reveal-delay-${i + 1}`}
                    style={{
                      borderLeft: '2px solid rgba(139,92,246,0.45)',
                      paddingLeft: '1.25rem',
                      paddingTop: '1rem',
                      paddingBottom: '1rem',
                    }}
                  >
                    <h3
                      className="font-display font-bold text-primary mb-3 leading-tight"
                      style={{ fontSize: 'clamp(1.2rem, 2.5vw, 1.6rem)', color: 'var(--clr-purple)' }}
                    >
                      {label}
                    </h3>
                    <p className="font-body text-base text-muted leading-relaxed max-w-prose">{text}</p>
                  </div>
                ))}
              </div>

              {/* Secondary — compact two-column */}
              <div className="grid grid-cols-2 gap-4">
                {structureSecondary.map(({ label, text }, i) => (
                  <div
                    key={label}
                    className={`reveal reveal-delay-${i + 3} rounded-xl p-5`}
                    style={{ background: 'rgba(139,92,246,0.06)', border: '1px solid rgba(139,92,246,0.12)' }}
                  >
                    <p
                      className="font-display text-[11px] font-bold uppercase tracking-[0.18em] mb-1.5"
                      style={{ color: 'var(--clr-purple)', opacity: 0.7 }}
                    >
                      {label}
                    </p>
                    <p className="font-body text-sm text-muted leading-relaxed">{text}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── Documentation — full-width centered section ──────────── */}
      <section
        ref={docRef}
        className="relative py-28 px-8"
        style={{ background: 'rgba(14, 10, 32, 0.45)' }}
      >
        <div className="orb orb-cyan" style={{ top: '0%', right: '-5%', opacity: 0.45 }} />
        <div className="relative z-10 max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p
              className="font-display text-sm font-bold uppercase tracking-[0.25em] mb-6"
              style={{ color: 'var(--clr-cyan)' }}
            >
              Documentation
            </p>
            <h2
              className="font-display font-extrabold text-primary leading-tight mb-12"
              style={{ fontSize: 'clamp(2.8rem, 6vw, 4.5rem)' }}
            >
              Work that can be<br />handed off and built on.
            </h2>
          </motion.div>
          <div className="space-y-6 text-center">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-body text-base text-muted leading-loose"
            >
              Rough documentation can be extremely helpful to get ideas flowing —
              I usually set aside a document to 'brain dump' as trying to get things
              right the first time inhibits passion and creativity. This provides insight into my thinking process and position.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-body text-base text-muted leading-loose"
            >
              Team-wide documentation such as meeting minutes and frameworks for
              conversation can aid in efficiency — most of the time spent working with team
              members often involves explaining and understanding each other's ideas. With
              a clear and concise framework of the current work and updates, a team member
              can easily jump in at any point in the process, enabling flexibility.
            </motion.p>
          </div>
        </div>
      </section>

      {/* ── Evolution ───────────────────────────────────────────────── */}
      <section className="max-w-5xl mx-auto px-8 pb-28">
        <div
          className="reveal border-t pt-16"
          style={{ borderColor: 'rgba(139,92,246,0.18)' }}
        >
          <p className="font-body text-xs uppercase tracking-[0.25em] text-muted mb-4">
            Evolution — since January 2026
          </p>
          <h3
            className="font-display font-bold text-primary mb-8 leading-tight"
            style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)' }}
          >
            How my position has grown
          </h3>

          <div style={{ display: 'flow-root' }}>
            {/* Booklet floated right — all paragraphs below flow around it */}
            <div className="flex-shrink-0" style={{ float: 'right', marginLeft: '2.5rem', marginBottom: '0.5rem' }}>
              <PositionBooklet />
            </div>

            <div className="space-y-6">
              <p className="font-body text-base text-muted leading-loose">
                I value introspection and reflection to iterate on my position and understand myself as an individual. I have learned that a rock-solid sense of position leads to biases, which cannot be entirely prevented but are important to recognize.
              </p>
              <p className="font-body text-base text-muted leading-loose">
                Each design project has further shaped and refined my position as a student engineer as I learn new ways to structure the design approach, grasp situational contexts, and communicate effectively with team members. I started Engineering Science with a strong sense of passion and curiosity, and since then the strategies I have learned to channel and direct it has caused my position to branch out from there, introducing new concepts and complexities as time went on.
              </p>
              <p className="font-body text-base text-muted leading-loose">
                My position statement in January focused on three main 'Axioms of Engineering': Passion, Research, and Clarity, where the second axiom focuses on stakeholder values and research as a way to represent the intrinsic value of teamwork and togetherness in engineering design. I also explain how my experience as a performer and artist has shaped my view on engineering design, as well as my curiosity.
              
                As I journeyed further into engineering design projects, I leaned more into structure and efficiency in the design process, the value of prioritizing tasks, and conciseness in communication. Where I am at the moment is trying to integrate these structural approaches in ways to keep the underlying empathy, creativity, and curiosity within sight.
              </p>
              <p className="font-body text-base text-muted leading-loose">
                As I complete my first year of Engineering Science, I continue to reflect on how I <em>integrate</em> and implement my position into my actions and decisions – recognizing when passion goes out of design and feasibility boundaries, or when my focus on structure inhibits flexibility and a true sense of teamwork. These experiences taught me that balance between what I view as structure and the passion and empathy that drives the human-centric nature of engineering design is one of the most important aspects of my position to focus on and further explore throughout my time as a student engineer.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
