import ReferencesContent from '../../content/references.mdx'

export function References() {
  return (
    <div className="pt-16 page-enter">

      {/* ── Dark header ──────────────────────────────────────────────────── */}
      <section className="bg-void text-paper py-32 px-8">
        <div className="max-w-4xl mx-auto">
          <p className="font-body text-[11px] uppercase tracking-[0.25em] text-muted mb-7">
            Sources &amp; Citations
          </p>
          <h1
            className="font-display font-black text-paper leading-[0.9]"
            style={{ fontSize: 'clamp(3rem, 8vw, 5.5rem)' }}
          >
            References
          </h1>
        </div>
      </section>

      {/* ── Reference list (from content/references.mdx) ─────────────────── */}
      {/* Use the Praxis "embedded extract" format (APA or IEEE) in the MDX  */}
      <div className="max-w-4xl mx-auto px-8 py-24 prose-port">
        <ReferencesContent />
      </div>

    </div>
  )
}
