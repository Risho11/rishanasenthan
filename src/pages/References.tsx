import { motion } from 'framer-motion'
import ReferencesContent from '../../content/references.mdx'

export function References() {
  return (
    <div className="pt-16">
      <section className="relative bg-bg dot-grid overflow-hidden py-36 px-8">
        <div className="orb orb-purple" style={{ top: '-15%', right: '5%' }} />
        <div className="relative z-10 max-w-4xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            className="font-body text-xs uppercase tracking-[0.3em] text-purple mb-7"
          >
            Sources &amp; Citations
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display font-extrabold text-primary leading-[0.9]"
            style={{ fontSize: 'clamp(3rem, 8vw, 6rem)' }}
          >
            References
          </motion.h1>
        </div>
      </section>
      <div className="max-w-4xl mx-auto px-8 py-24 prose-port">
        <ReferencesContent />
      </div>
    </div>
  )
}
