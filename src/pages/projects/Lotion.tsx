import { ProjectLayout, type ProjectMeta } from '../../components/ProjectLayout'
import LotionContent from '../../../content/projects/lotion.mdx'

const meta: ProjectMeta = {
  title:       'Lotion Dispensing System',
  subtitle:    'Praxis I — Accessibility Design',
  accentColor: 'passion',
  oneLiner:    '[One sentence: what was designed, for whom, and why. Edit in Lotion.tsx]',
  ctmfIds: [
    { id: 'how-might-we-statements', name: 'How Might We Statements' },
    { id: 'comparison-matrix',       name: 'Comparison Matrix' },
    { id: 'measurement-matrix',      name: 'Measurement Matrix' },
  ],
}

export function LotionPage() {
  return (
    <ProjectLayout meta={meta}>
      <LotionContent />
    </ProjectLayout>
  )
}
