import type { ReactNode } from 'react'

interface EvidenceCardProps {
  label?:   string
  caption?: string
  children: ReactNode
}

export function EvidenceCard({ label, caption, children }: EvidenceCardProps) {
  return (
    <figure className="not-prose my-12 rounded-2xl overflow-hidden bg-surface">
      {label && (
        <div className="px-6 pt-5 pb-2">
          <p className="font-body text-[10px] uppercase tracking-[0.2em] text-muted">{label}</p>
        </div>
      )}
      <div className="p-6 flex justify-center bg-bg2 rounded-xl mx-3 mb-3">{children}</div>
      {caption && (
        <figcaption className="px-6 pb-5">
          <p className="font-body text-xs text-muted italic">{caption}</p>
        </figcaption>
      )}
    </figure>
  )
}

// ── Side-by-side wrapper ──────────────────────────────────────────────────────
// Usage in MDX:
//
//   <EvidenceRow>
//     <EvidenceCard label="Figure 1" caption="...">
//       <img src={...} className="w-full rounded" />
//     </EvidenceCard>
//     <EvidenceCard label="Figure 2" caption="...">
//       <img src={...} className="w-full rounded" />
//     </EvidenceCard>
//   </EvidenceRow>

interface EvidenceRowProps {
  children: ReactNode
}

export function EvidenceRow({ children }: EvidenceRowProps) {
  return (
    <div className="not-prose my-12 grid grid-cols-2 gap-4">
      {children}
    </div>
  )
}
