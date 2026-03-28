import type { ReactNode } from 'react'

export function PositionReflection({ children }: { children: ReactNode }) {
  return (
    <aside className="not-prose mt-20 rounded-2xl p-10"
           style={{ background: 'linear-gradient(135deg, rgba(139,92,246,0.06), rgba(34,211,238,0.04))' }}>
      <p className="font-body text-[10px] uppercase tracking-[0.25em] text-purple mb-3">
        Position Reflection
      </p>
      <h3 className="font-display text-2xl font-bold text-primary mb-6 leading-tight">
        How this reflects my position
      </h3>
      <div className="font-body text-base text-muted leading-loose space-y-4 max-w-prose">
        {children}
      </div>
    </aside>
  )
}
