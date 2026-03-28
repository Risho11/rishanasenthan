import { ProjectLayout, type ProjectMeta } from '../../components/ProjectLayout'
import BridgeContent from '../../../content/projects/bridge.mdx'

// ── Project metadata ─────────────────────────────────────────────────────────
// accentColor: 'structure' (indigo) — rigour, testing, iteration, code design.
const meta: ProjectMeta = {
  title:       'CIV102 Bridge Design',
  subtitle:    'CIV102 — Structural Engineering',
  accentColor: 'structure',
  oneLiner:    '[One sentence: the bridge project scope, your approach, key outcome. Edit in Bridge.tsx]',
  ctmfIds: [
    { id: 'prototyping-and-iteration', name: 'Prototyping & Iteration' },
    { id: 'requirements-analysis',     name: 'Requirements Analysis' },
    { id: 'testing-protocol',          name: 'Testing Protocol' },
  ],
}

export function BridgePage() {
  return (
    <ProjectLayout meta={meta}>
      <BridgeContent />
    </ProjectLayout>
  )
}
