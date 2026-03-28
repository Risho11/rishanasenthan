import { ProjectLayout, type ProjectMeta } from '../../components/ProjectLayout'
import FilmContent from '../../../content/projects/film.mdx'

const meta: ProjectMeta = {
  title:       'Filmography Enabler',
  subtitle:    'Praxis II — Accessibility & Communication',
  accentColor: 'purple',
  oneLiner:    '[One sentence: helping a disabled individual pursue filmmaking. Edit in Film.tsx]',
  ctmfIds: [
    { id: 'stakeholder-mapping', name: 'Stakeholder Mapping' },
    { id: 'externalization',     name: 'Externalization' },
    { id: 'scope-management',    name: 'Scope Management' },
  ],
}

export function FilmPage() {
  return (
    <ProjectLayout meta={meta}>
      <FilmContent />
    </ProjectLayout>
  )
}
