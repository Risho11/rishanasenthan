import { Link } from 'react-router-dom'
import { CTMF_LINKS_ENABLED } from '../portfolio.config'

type Strand = 'Frame' | 'Diverge' | 'Converge' | 'Represent'

const strandColor: Record<Strand, string> = {
  Frame:     'var(--clr-passion)',
  Diverge:   'var(--clr-purple)',
  Converge:  'var(--clr-cyan)',
  Represent: 'var(--clr-amber)',
}

interface CTMFReferenceProps {
  id:      string
  name:    string
  strand?: Strand
}

export function CTMFReference({ id, name, strand }: CTMFReferenceProps) {
  const color = strand ? strandColor[strand] : 'var(--clr-purple)'

  const inner = (
    <>
      <div className="w-0.5 h-10 rounded-full flex-shrink-0" style={{ background: color }} />
      <div className="flex-1">
        <p className="font-body text-[10px] uppercase tracking-[0.2em] text-muted mb-0.5">CTMF</p>
        <p className="font-display text-base font-semibold text-primary">{name}</p>
      </div>
      {CTMF_LINKS_ENABLED && (
        <span className="font-body text-xs text-muted">Full assessment →</span>
      )}
    </>
  )

  const sharedClass = 'not-prose flex items-center gap-5 my-8 no-underline rounded-xl px-6 py-4'
  const sharedStyle = { background: 'var(--clr-surface)' }

  // id is placed on the wrapper so that /projects/lotion#ctmf-id scrolls here.
  if (CTMF_LINKS_ENABLED) {
    return (
      <Link
        id={id}
        to={`/projects/ctmfs#${id}`}
        className={`${sharedClass} transition-all duration-200 group`}
        style={sharedStyle}
        onMouseOver={e => (e.currentTarget.style.boxShadow = `0 0 20px rgba(139,92,246,0.15)`)}
        onMouseOut={e  => (e.currentTarget.style.boxShadow = 'none')}
      >
        {inner}
      </Link>
    )
  }

  return (
    <div id={id} className={sharedClass} style={sharedStyle}>
      {inner}
    </div>
  )
}
