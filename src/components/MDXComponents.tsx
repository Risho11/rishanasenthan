// MDXComponents — maps custom React components and HTML element overrides
// for use inside all .mdx files. Passed to <MDXProvider> in main.tsx.
//
// Custom components (CTMFReference, EvidenceCard, PositionReflection) become
// available in MDX without any import statement in the file itself.
//
// To add a new component to MDX: import it here and add it to the object.

import type { ReactNode } from 'react'
import { CTMFReference } from './CTMFReference'
import { EvidenceCard } from './EvidenceCard'
import { PositionReflection } from './PositionReflection'

// MDX component map — typed as a plain record to avoid version mismatches
// with @mdx-js/react's internal `Components` type.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const mdxComponents: Record<string, any> = {
  // ── Custom components available in all MDX files ───────────────────────
  CTMFReference,
  EvidenceCard,
  PositionReflection,

  // ── HTML element overrides ─────────────────────────────────────────────
  // These apply only inside .prose-port wrapper (project pages, CTMFs page).
  // The actual styles live in index.css under .prose-port — override there.
  // These wrappers exist to allow component-level logic if ever needed.
  h2: ({ children }: { children: ReactNode }) => (
    <h2 className="font-display text-4xl font-black text-ink mt-16 mb-5 leading-tight">
      {children}
    </h2>
  ),
  h3: ({ children }: { children: ReactNode }) => (
    <h3 className="font-display text-2xl font-bold text-ink mt-10 mb-4">
      {children}
    </h3>
  ),
  p: ({ children }: { children: ReactNode }) => (
    <p className="font-body text-base text-muted leading-loose mb-5 max-w-prose">
      {children}
    </p>
  ),
  ul: ({ children }: { children: ReactNode }) => (
    <ul className="my-5 space-y-2 list-none pl-0">{children}</ul>
  ),
  li: ({ children }: { children: ReactNode }) => (
    <li className="font-body text-sm text-muted pl-5 relative before:content-['—'] before:absolute before:left-0 before:text-passion leading-relaxed">
      {children}
    </li>
  ),
  strong: ({ children }: { children: ReactNode }) => (
    <strong className="font-semibold text-ink">{children}</strong>
  ),
  blockquote: ({ children }: { children: ReactNode }) => (
    <blockquote className="border-l-2 border-bridge pl-6 my-10 italic text-muted font-display text-lg leading-relaxed">
      {children}
    </blockquote>
  ),
  hr: () => <hr className="border-none border-t border-edge my-12" />,
}
