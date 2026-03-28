import { Link } from 'react-router-dom'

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

  return (
    <Link
      to={`/ctmfs#${id}`}
      className="not-prose flex items-center gap-5 my-8 no-underline rounded-xl px-6 py-4 transition-all duration-200 group"
      style={{ background: 'var(--clr-surface)' }}
      onMouseOver={e => (e.currentTarget.style.boxShadow = `0 0 20px rgba(139,92,246,0.15)`)}
      onMouseOut={e  => (e.currentTarget.style.boxShadow = 'none')}
    >
      <div className="w-0.5 h-10 rounded-full flex-shrink-0" style={{ background: color }} />
      <div className="flex-1">
        <p className="font-body text-[10px] uppercase tracking-[0.2em] text-muted mb-0.5">CTMF</p>
        <p className="font-display text-base font-semibold text-primary group-hover:text-purple transition-colors duration-200">
          {name}
        </p>
      </div>
      <span className="font-body text-xs text-muted group-hover:text-primary transition-colors duration-200">
        Full assessment →
      </span>
    </Link>
  )
}
