import CTMFsContent from '../../content/ctmfs.mdx'

// FDCR strand anchor links — match the section IDs in content/ctmfs.mdx
const strands = [
  { label: 'Frame',     id: 'frame'     },
  { label: 'Diverge',   id: 'diverge'   },
  { label: 'Converge',  id: 'converge'  },
  { label: 'Represent', id: 'represent' },
] as const

export function CTMFs() {
  return (
    <div className="pt-16 page-enter">

      {/* ── Dark header ──────────────────────────────────────────────────── */}
      <section className="bg-void text-paper py-32 px-8">
        <div className="max-w-4xl mx-auto">
          <p className="font-body text-[11px] uppercase tracking-[0.25em] text-muted mb-7">
            Concepts, Tools, Models &amp; Frameworks
          </p>
          <h1
            className="font-display font-black text-paper leading-[0.9] mb-8"
            style={{ fontSize: 'clamp(3rem, 8vw, 5.5rem)' }}
          >
            CTMFs
          </h1>
          <p className="font-body text-lg max-w-xl leading-loose mb-14"
             style={{ color: 'var(--clr-paper)', opacity: 0.55 }}>
            [Introductory paragraph — your philosophy around CTMF selection.
            Why these tools? How do they relate to your position?
            Edit this in content/ctmfs.mdx or directly here.]
          </p>

          {/* FDCR strand navigation — anchors into the page */}
          <div className="flex gap-3 flex-wrap">
            {strands.map(({ label, id }) => (
              <a
                key={id}
                href={`#${id}`}
                className="font-body text-sm px-5 py-2.5 rounded-sm transition-all duration-200 text-paper"
                style={{
                  border: '1px solid rgba(237,233,227,0.18)',
                }}
                onMouseOver={e => (e.currentTarget.style.borderColor = 'rgba(237,233,227,0.40)')}
                onMouseOut={e  => (e.currentTarget.style.borderColor = 'rgba(237,233,227,0.18)')}
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTMF Content (from content/ctmfs.mdx) ────────────────────────── */}
      <div className="max-w-4xl mx-auto px-8 py-24 prose-port">
        <CTMFsContent />
      </div>

    </div>
  )
}
