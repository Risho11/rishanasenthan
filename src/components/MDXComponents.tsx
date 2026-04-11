import type { ReactNode } from 'react'
import { CTMFReference } from './CTMFReference'
import { EvidenceCard, EvidenceRow } from './EvidenceCard'
import { PositionReflection } from './PositionReflection'
import { SideNote } from './SideNote'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const mdxComponents: Record<string, any> = {
  CTMFReference,
  EvidenceCard,
  EvidenceRow,
  PositionReflection,
  SideNote,

  h2: ({ children }: { children: ReactNode }) => (
    <h2 className="font-display font-bold text-primary mt-16 mb-5 leading-tight"
        style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)' }}>
      {children}
    </h2>
  ),
  h3: ({ children }: { children: ReactNode }) => (
    <h3 className="font-display font-semibold text-primary mt-10 mb-4"
        style={{ fontSize: 'clamp(1.2rem, 2.5vw, 1.5rem)' }}>
      {children}
    </h3>
  ),
  p: ({ children }: { children: ReactNode }) => (
    <p className="font-body text-base text-muted leading-loose mb-5 max-w-prose">{children}</p>
  ),
  ul: ({ children }: { children: ReactNode }) => (
    <ul className="my-5 space-y-2 list-none pl-0">{children}</ul>
  ),
  li: ({ children }: { children: ReactNode }) => (
    <li className="font-body text-sm text-muted pl-6 relative before:content-['→'] before:absolute before:left-0 before:text-purple leading-relaxed">
      {children}
    </li>
  ),
  strong:     ({ children }: { children: ReactNode }) => <strong className="font-semibold text-primary">{children}</strong>,
  blockquote: ({ children }: { children: ReactNode }) => (
    <blockquote className="border-l-2 border-purple pl-6 my-10 italic text-muted text-lg leading-relaxed">
      {children}
    </blockquote>
  ),
  hr: () => <hr className="border-none border-t border-border my-12" />,
}
