import { ProjectLayout } from '../../components/ProjectLayout'
import { projects } from '../../portfolio.config'
import FilmContent from '../../../content/projects/film.mdx'

const config = projects.find(p => p.id === 'film')!

export function FilmPage() {
  return (
    <ProjectLayout meta={config}>
      <FilmContent />
    </ProjectLayout>
  )
}
