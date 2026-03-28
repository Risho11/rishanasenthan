import { ProjectLayout, type ProjectMeta } from '../../components/ProjectLayout'
import FilmContent from '../../../content/projects/film.mdx'

// ── Project metadata ─────────────────────────────────────────────────────────
// accentColor: 'bridge' (purple) — structure, flow, communication tools.
// This project is where structure and clarity do the most work.
const meta: ProjectMeta = {
  title:       'Filmography Enabler',
  subtitle:    'Praxis II — Accessibility & Communication',
  accentColor: 'bridge',
  oneLiner:    '[One sentence: helping a disabled individual pursue filmmaking — the scope and solution. Edit in Film.tsx]',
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
