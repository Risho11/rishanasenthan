// MorphShape — pure CSS circle-to-rounded-square animation.
// Driven by variant prop; transition is defined in index.css (.morph-shape).
// Used on the Position page sticky sidebar (scroll-driven via IntersectionObserver).

interface MorphShapeProps {
  variant: 'circle' | 'square'
  /** Optional extra class — use for positioning overrides only, not color/size */
  className?: string
}

export function MorphShape({ variant, className = '' }: MorphShapeProps) {
  return (
    <div className={className}>
      <div
        className={`morph-shape${variant === 'square' ? ' morph-shape--square' : ''}`}
        aria-hidden="true"
      />
    </div>
  )
}
