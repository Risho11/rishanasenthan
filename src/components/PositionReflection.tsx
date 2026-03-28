// PositionReflection — closing block at the bottom of each project page MDX.
// This is where you connect the project back to your position statement.
// Usage in MDX:
//   <PositionReflection>
//     [Your reflection text — how this project enacted your position]
//   </PositionReflection>

import type { ReactNode } from 'react'

interface PositionReflectionProps {
  children: ReactNode
}

export function PositionReflection({ children }: PositionReflectionProps) {
  return (
    <aside className="not-prose mt-20 border-t border-edge pt-12">
      <p className="font-body text-[11px] uppercase tracking-[0.2em] text-muted mb-3">
        Position Reflection
      </p>
      <h3 className="font-display text-3xl text-ink mb-6 font-bold leading-tight">
        How this reflects my position
      </h3>
      <div className="font-body text-base text-muted leading-loose space-y-4 max-w-prose">
        {children}
      </div>
    </aside>
  )
}
