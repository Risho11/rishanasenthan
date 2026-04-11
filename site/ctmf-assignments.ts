// ═══════════════════════════════════════════════════════════════════════════
// CTMF ASSIGNMENTS — site/ctmf-assignments.ts
// ─────────────────────────────────────────────────────────────────────────
// Single source of truth for which CTMF belongs to which project.
//
// ┌─────────────────────────────────────────────────────────────────────┐
// │  HOW TO REASSIGN A CTMF                                             │
// │                                                                     │
// │  1. Change `primary` and/or `all` for that CTMF id below            │
// │     → card labels and "← Back to" links update automatically        │
// │                                                                     │
// │  2. Remove <CTMFReference id="..." /> from the old project MDX      │
// │     → site/projects/<old-project>.mdx                               │
// │                                                                     │
// │  3. Add <CTMFReference id="..." /> in the new project MDX           │
// │     → site/projects/<new-project>.mdx                               │
// └─────────────────────────────────────────────────────────────────────┘
//
// primary  = the primary/first project in the card header label order
// all      = ALL projects this CTMF links back to (each gets its own
//            "← Back to X" arrow on the card). Order = display order.
//
// Comment out a line to detach a CTMF from all projects entirely.
// ═══════════════════════════════════════════════════════════════════════════

export const PROJECTS = {
  lotion: {
    name: 'Lotion Dispensing System',
    path: '/projects/lotion',
    mdx:  'site/projects/lotion.mdx',
  },
  bridge: {
    name: 'CIV102 Bridge Design',
    path: '/projects/bridge',
    mdx:  'site/projects/bridge.mdx',
  },
  film: {
    name: 'Filmography Enabler',
    path: '/projects/film',
    mdx:  'site/projects/film.mdx',
  },
} as const

type ProjectKey = keyof typeof PROJECTS

// ── Assignments ───────────────────────────────────────────────────────────────
// Grouped by strand to match the order in site/ctmfs.ts.
// Comment out a line to detach that CTMF from project display.

const ASSIGNMENTS: Record<string, { primary: ProjectKey; all: ProjectKey[] }> = {

  // ── Frame ──────────────────────────────────────────────────────────────────
  'perspective-taking-scoping': { primary: 'lotion', all: ['lotion'] },
  'requirements':               { primary: 'lotion', all: ['lotion', 'bridge'] },
  'freewriting':                { primary: 'film',   all: ['film'] },
  'reference-design':           { primary: 'bridge', all: ['bridge'] },

  // ── Diverge ────────────────────────────────────────────────────────────────
  'scamper':               { primary: 'lotion', all: ['lotion'] },
  'challenge-assumptions': { primary: 'film',   all: ['film'] },

  // ── Converge ───────────────────────────────────────────────────────────────
  'pairwise-comparison': { primary: 'lotion', all: ['lotion'] },
  'measurement-matrix':  { primary: 'lotion', all: ['lotion'] },
  'triz':                { primary: 'bridge', all: ['bridge'] },
  'morph-chart':         { primary: 'film',   all: ['film'] },

  // ── Represent ──────────────────────────────────────────────────────────────
  'mathematical-prototyping': { primary: 'bridge', all: ['bridge'] },
  'proxy-testing':  { primary: 'film',   all: ['film'] },
  'sketching':  { primary: 'bridge',   all: ['lotion', 'bridge', 'film'] },

}

// ── Helper ────────────────────────────────────────────────────────────────────
// Used by site/ctmfs.ts — resolves project names, primary path, and all back-link
// paths for each CTMF card.

export function resolveAssignment(id: string): {
  projects: string[]
  projectPath: string
  projectPaths: { name: string; path: string }[]
} {
  const a = ASSIGNMENTS[id]
  if (!a) throw new Error(`[ctmf-assignments] No assignment found for CTMF id "${id}"`)
  return {
    projects:     a.all.map(k => PROJECTS[k].name),
    projectPath:  PROJECTS[a.primary].path,
    projectPaths: a.all.map(k => ({ name: PROJECTS[k].name, path: PROJECTS[k].path })),
  }
}
