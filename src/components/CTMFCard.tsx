// CTMFCard — used on the /ctmfs page for detailed CTMF assessments.
// Deliberately minimal: no icons, no badges. Left accent border only.
// The strand color communicates the FDCR placement visually.

export type Strand = 'Frame' | 'Diverge' | 'Converge' | 'Represent'

export interface CTMFCardProps {
  id: string           // anchor id, e.g. "comparison-matrix"
  name: string
  strand: Strand
  projects: string[]   // project names this CTMF was used in
  explanation: string
  evidence: string
  assessment: string
  bestUsedWhen?: string
}

const strandBorder: Record<Strand, string> = {
  Frame:     'border-passion',
  Diverge:   'border-bridge',
  Converge:  'border-structure',
  Represent: 'border-muted',
}

const strandLabel: Record<Strand, string> = {
  Frame:     'Frame',
  Diverge:   'Diverge',
  Converge:  'Converge',
  Represent: 'Represent',
}

export function CTMFCard({
  id,
  name,
  strand,
  projects,
  explanation,
  evidence,
  assessment,
  bestUsedWhen,
}: CTMFCardProps) {
  return (
    <article
      id={id}
      className={`border-l-2 ${strandBorder[strand]} pl-8 py-4 scroll-mt-24`}
    >
      {/* Header row */}
      <div className="flex flex-wrap items-baseline gap-x-6 gap-y-1 mb-6">
        <h3 className="font-display text-2xl text-ink font-bold">{name}</h3>
        <div className="flex gap-3 items-center">
          <span className="font-body text-xs uppercase tracking-widest text-muted">
            {strandLabel[strand]}
          </span>
          <span className="text-muted text-xs">·</span>
          <span className="font-body text-xs text-muted italic">
            {projects.join(', ')}
          </span>
        </div>
      </div>

      <div className="space-y-5 max-w-prose">
        <div>
          <p className="font-body text-[11px] uppercase tracking-[0.15em] text-muted mb-1.5">
            What it is
          </p>
          <p className="font-body text-sm text-muted leading-relaxed whitespace-pre-wrap">{explanation}</p>
        </div>

        <div>
          <p className="font-body text-[11px] uppercase tracking-[0.15em] text-muted mb-1.5">
            Experience
          </p>
          <p className="font-body text-sm text-muted leading-relaxed whitespace-pre-wrap">{evidence}</p>
        </div>

        <div>
          <p className="font-body text-[11px] uppercase tracking-[0.15em] text-muted mb-1.5">
            Assessment
          </p>
          <p className="font-body text-sm text-muted leading-relaxed whitespace-pre-wrap">{assessment}</p>
        </div>

        {bestUsedWhen && (
          <div>
            <p className="font-body text-[11px] uppercase tracking-[0.15em] text-muted mb-1.5">
              Best used when
            </p>
            <p className="font-body text-sm text-muted leading-relaxed whitespace-pre-wrap">{bestUsedWhen}</p>
          </div>
        )}
      </div>
    </article>
  )
}
