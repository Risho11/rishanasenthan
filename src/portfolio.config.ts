// ═══════════════════════════════════════════════════════════════════════════
// PORTFOLIO CONFIG — src/portfolio.config.ts
// ─────────────────────────────────────────────────────────────────────────
// THIS IS THE SINGLE FILE you edit to control the whole site.
//
//   ▸ Add a project    → add an entry to `projects` (+ create MDX + TSX page)
//   ▸ Remove a project → set enabled: false  (or comment out the whole entry)
//   ▸ Reorder projects → reorder the entries in the array
//   ▸ Toggle CTMF links → flip CTMF_LINKS_ENABLED
//   ▸ Edit home/nav text → edit siteText below
//
// For a full how-to (adding projects post-course, etc.) see GUIDE.md.
// ═══════════════════════════════════════════════════════════════════════════

// ── Global feature flags ──────────────────────────────────────────────────

/** Set to false to turn every CTMF link/chip into plain text.
 *  Useful when exporting to PDF or when the CTMFs page isn't ready. */
export const CTMF_LINKS_ENABLED = true

// ── Site-wide text ────────────────────────────────────────────────────────
// These strings appear on the Home page. Edit them here; no need to touch
// Home.tsx unless you want to change layout.

export const siteText = {
  /** Small label above the hero name */
  eyebrow: 'ESC102 — Engineering Design Portfolio · 2026',
  /** Tagline below your name in the hero */
  tagline: 'First-Year Engineering Science student at the University of Toronto.',
  /** Bold pull-quote in the Position teaser section */
  positionTeaser: 'Passion, shaped by structure.',
  /** Body copy in the Position teaser section */
  positionBlurb:
    'Creativity and passion — with the right constraints — allows engineers to bring their best effort towards what stakeholders actually need.',
  /** Label in the "how to read" / navigation guide section */
  navGuideTitle: 'Navigation guide',
}

// ── Type definitions ──────────────────────────────────────────────────────

export type AccentColor = 'passion' | 'purple' | 'cyan'

export interface ProjectConfig {
  /** Unique slug — must match the TSX page filename and MDX filename */
  id: string
  /** false → hidden from home cards, nav dropdown, and no route is registered */
  enabled: boolean
  /** URL path, e.g. '/projects/lotion' */
  path: string
  /** Full project title */
  title: string
  /** Short course label shown under the title */
  subtitle: string
  /** One-line description shown on the home card */
  description: string
  /** Controls all accent colours for this project */
  accentColor: AccentColor
  /** Hero subtitle shown at the top of the project page */
  oneLiner: string
  /** CTMFs displayed in the strip at the bottom of the project page */
  ctmfIds: { id: string; name: string }[]
}

// ── Project registry ──────────────────────────────────────────────────────
// To disable: set enabled: false on the relevant entry.
// To hide from home + nav but keep the route: that's also `enabled: false`
// (the route is only registered for enabled projects).

export const projects: ProjectConfig[] = [

  {
    id:          'lotion',
    enabled:     true,
    path:        '/projects/lotion',
    title:       'Lotion Dispensing System',
    subtitle:    'Praxis I · Accessibility',
    description: 'A cerebral palsy-scoped redesign of a lotion dispenser — where physical accessibility constraints unlocked a better solution for everyone.',
    accentColor: 'passion',
    oneLiner:    '[One sentence: what was designed, for whom, and what makes it non-trivial. Edit in portfolio.config.ts]',
    ctmfIds: [
      { id: 'how-might-we-statements',  name: 'How Might We Statements' },
      { id: 'scamper',                  name: 'SCAMPER' },
      { id: 'adversary-method',         name: 'Adversary Method' },
      { id: 'measurement-matrix',       name: 'Measurement Matrix' },
    ],
  },

  {
    id:          'bridge',
    enabled:     true,
    path:        '/projects/bridge',
    title:       'CIV102 Bridge Design',
    subtitle:    'CIV102 · Structural Engineering',
    description: 'Fast-paced design of a matboard bridge maximising load capacity while minimising material — driven by code and systematic iteration.',
    accentColor: 'cyan',
    oneLiner:    '[One sentence about the bridge — what the structural challenge was and what your team built. Edit in portfolio.config.ts]',
    ctmfIds: [
      { id: 'requirements-analysis',     name: 'Requirements Analysis' },
      { id: 'prototyping-and-iteration', name: 'Prototyping & Iteration' },
      { id: 'testing-protocol',          name: 'Testing Protocol' },
    ],
  },

  {
    id:          'film',
    enabled:     true,
    path:        '/projects/film',
    title:       'Filmography Enabler',
    subtitle:    'Praxis II · Accessibility',
    description: 'A GoPro support system giving Jonathan independent, intuitive camera control — where simplicity and clarity were the design.',
    accentColor: 'purple',
    oneLiner:    '[One sentence: the stakeholder, the opportunity, and the final solution. Edit in portfolio.config.ts]',
    ctmfIds: [
      { id: 'stakeholder-mapping', name: 'Stakeholder Mapping' },
      { id: 'scope-management',    name: 'Scope Management' },
      { id: 'externalization',     name: 'Externalization' },
    ],
  },

  // ── Template for a new project ─────────────────────────────────────────
  // Uncomment and fill in to add a project. Then:
  //   1. Create content/projects/<id>.mdx  (prose content)
  //   2. Create src/pages/projects/<Id>.tsx (10-line boilerplate — see GUIDE.md)
  //   3. Add the import + mapping entry in App.tsx (two lines)
  //
  // {
  //   id:          'new-project',
  //   enabled:     false,
  //   path:        '/projects/new-project',
  //   title:       'Project Title',
  //   subtitle:    'Course · Category',
  //   description: 'Short description for the home card.',
  //   accentColor: 'purple',
  //   oneLiner:    'One sentence hero subtitle.',
  //   ctmfIds: [
  //     { id: 'some-ctmf-id', name: 'CTMF Name' },
  //   ],
  // },

]

// Derived list used by Home, Nav, and App — do not edit.
export const enabledProjects = projects.filter(p => p.enabled)
