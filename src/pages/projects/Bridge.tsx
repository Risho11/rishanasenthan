import { ProjectLayout } from '../../components/ProjectLayout'
import { projects } from '../../portfolio.config'
import BridgeContent from '../../../content/projects/bridge.mdx'

const config = projects.find(p => p.id === 'bridge')!

export function BridgePage() {
  return (
    <ProjectLayout meta={config}>
      <BridgeContent />
    </ProjectLayout>
  )
}
