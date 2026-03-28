// EvidenceCard — container for figures, sketches, photos, tables, diagrams.
// Usage in MDX:
//   <EvidenceCard label="Figure 1" caption="Prototype sketch, October 2025">
//     <img src="/images/lotion-sketch.jpg" alt="Lotion dispenser prototype sketch" />
//   </EvidenceCard>

import type { ReactNode } from 'react'

interface EvidenceCardProps {
  /** Short label shown in the top bar, e.g. "Figure 1" or "Prototype sketch" */
  label?: string
  /** Caption shown below the figure */
  caption?: string
  children: ReactNode
}

export function EvidenceCard({ label, caption, children }: EvidenceCardProps) {
  return (
    <figure className="not-prose my-12 border border-edge rounded-md overflow-hidden">
      {label && (
        <div className="px-6 py-3 bg-surface border-b border-edge">
          <p className="font-body text-[11px] uppercase tracking-[0.15em] text-muted">
            {label}
          </p>
        </div>
      )}
      <div className="p-6 bg-canvas flex justify-center">
        {children}
      </div>
      {caption && (
        <figcaption className="px-6 py-3 border-t border-edge bg-surface">
          <p className="font-body text-xs text-muted italic">{caption}</p>
        </figcaption>
      )}
    </figure>
  )
}
