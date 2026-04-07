import { ProjectLayout } from '../../components/ProjectLayout'
import { projects } from '../../portfolio.config'
import LotionContent from '../../../content/projects/lotion.mdx'

const config = projects.find(p => p.id === 'lotion')!

export function LotionPage() {
  return (
    <ProjectLayout meta={config}>
      <LotionContent />
    </ProjectLayout>
  )
}
