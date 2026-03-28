// CTMFReference — lightweight inline link used inside project MDX files.
// Links to the full CTMF assessment on /ctmfs#<id>.
// Not a card, not a badge — just a clean styled anchor.

import { Link } from 'react-router-dom'
import type { Strand } from './CTMFCard'

interface CTMFReferenceProps {
  id: string     // must match the CTMFCard id on /ctmfs
  name: string
  strand?: Strand
}

const strandBorder: Record<Strand, string> = {
  Frame:     'border-passion',
  Diverge:   'border-bridge',
  Converge:  'border-structure',
  Represent: 'border-muted',
}

export function CTMFReference({ id, name, strand }: CTMFReferenceProps) {
  const borderClass = strand ? strandBorder[strand] : 'border-muted'

  return (
    <Link
      to={`/ctmfs#${id}`}
      className={`
        not-prose flex items-baseline gap-4 my-8 no-underline
        border-l-2 ${borderClass} pl-5
        group transition-all duration-200 hover:pl-6
      `}
    >
      <span className="font-body text-[10px] uppercase tracking-[0.2em] text-muted flex-shrink-0">
        CTMF
      </span>
      <span className="font-display text-lg text-ink group-hover:text-passion transition-colors duration-200">
        {name}
      </span>
      <span className="font-body text-xs text-muted ml-auto flex-shrink-0">
        Full assessment →
      </span>
    </Link>
  )
}
