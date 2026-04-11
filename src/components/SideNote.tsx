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
      { size: 80, pos: { top: '100px',    left: '-100px'  },  anim: 'floatA 8s ease-in-out infinite' },        // overlaps top-left corner
      { size: 50, pos: { bottom: '-22px', right: '15%'   },  anim: 'floatB 11s ease-in-out infinite' },       // overlaps bottom edge
      { size: 55, pos: { top: '-105px',   left: '-25px'  },  anim: 'floatC 10s ease-in-out infinite' },       // far above-left
      { size: 38, pos: { top: '20%',      left: '-85px'  },  anim: 'floatA 15s ease-in-out infinite 0.5s' }, // far left mid-height
      { size: 60, pos: { bottom: '-90px', left: '-15px'  },  anim: 'floatB 12s ease-in-out infinite' },       // far below-left
      { size: 20, pos: { top: '-80px',    right: '28%'   },  anim: 'floatC 14s ease-in-out infinite 1.5s' }, // above, near center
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
      { size: 72, pos: { top: '-22px',    right: '-12px'  }, anim: 'floatC 9s ease-in-out infinite' },        // overlaps top-right corner
      { size: 44, pos: { bottom: '-18px', left: '20%'    }, anim: 'floatA 13s ease-in-out infinite' },        // overlaps bottom edge
      { size: 50, pos: { top: '-100px',   right: '-28px' }, anim: 'floatB 11s ease-in-out infinite' },        // far above-right
      { size: 34, pos: { top: '25%',      right: '-80px' }, anim: 'floatC 15s ease-in-out infinite' },        // far right mid-height
      { size: 26, pos: { bottom: '-85px', right: '-18px' }, anim: 'floatA 12s ease-in-out infinite 1s' },     // far below-right
      { size: 18, pos: { top: '-75px',    left: '32%'    }, anim: 'floatB 17s ease-in-out infinite 2s' },     // above, near center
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

  return (
    <div className={`sidenote-anchor sidenote-${aspect}`}>
      <div
        className="sidenote-card"
        style={{
          background: cfg.cardBg,
          border: `1px solid ${cfg.cardBorder}`,
        }}
      >
        {/* Animated shapes — positioned relative to the card */}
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

        {/* Content sits above shapes */}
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
            <img
              src={image}
              alt=""
              className="w-full rounded-lg mt-3 object-cover"
              loading="lazy"
            />
          )}
        </div>
      </div>
    </div>
  )
}
