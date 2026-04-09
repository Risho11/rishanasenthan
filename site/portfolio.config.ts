// ═══════════════════════════════════════════════════════════════════════════
// PORTFOLIO CONFIG — site/portfolio.config.ts
// ─────────────────────────────────────────────────────────────────────────
// ┌─────────────────────────────────────────────────────────────────────┐
// │  QUICK REFERENCE — what to edit for common tasks                    │
// │                                                                     │
// │  Project titles, descriptions, order  → PROJECTS section           │
// │  Disable / hide a project             → set enabled: false          │
// │  Add a new project                    → see template at bottom      │
// │  Toggle CTMF hyperlinks on/off        → FEATURE FLAGS (line ~20)   │
// │  Home page tagline, position teaser   → SITE TEXT section          │
// │  Nav height, carousel card size       → LAYOUT section             │
// │  Strand colours                       → site/strands.ts            │
// │  CTMF card content                    → site/ctmfs.ts              │
// │  CTMF project assignments             → site/ctmf-assignments.ts   │
// │  Project prose (sections, figures)    → site/projects/<id>.mdx     │
// └─────────────────────────────────────────────────────────────────────┘
//
// For the full editing guide, see site/GUIDE.md.
// ═══════════════════════════════════════════════════════════════════════════


// ── FEATURE FLAGS ─────────────────────────────────────────────────────────────

/** Set to false to turn every CTMF link/chip into plain text.
 *  Useful when exporting to PDF or when the CTMFs page isn't ready. */
export const CTMF_LINKS_ENABLED = true


// ── SITE TEXT ─────────────────────────────────────────────────────────────────
// These strings appear on the Home page. Edit here — no need to touch Home.tsx.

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


// ── TYPE DEFINITIONS ──────────────────────────────────────────────────────────

export type AccentColor = 'passion' | 'purple' | 'cyan'

export interface ProjectConfig {
  /** Unique slug — must match the MDX filename in site/projects/<id>.mdx */
  id: string
  /** false → hidden from home cards, nav dropdown, and route is not registered */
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
  /** Optional one-pager displayed prominently between the hero and project prose.
   *
   *  How to use:
   *    1. Export your one-pager as two images (front + back sides).
   *    2. Drop them in public/images/ (e.g. lotion-onepager-front.jpg).
   *    3. Uncomment the onePager block for this project below and fill in paths.
   *
   *  Leave undefined (or keep commented out) until you have images ready —
   *  the section is hidden entirely when undefined. */
  onePager?: {
    /** Path to the front side image, e.g. '/images/lotion-onepager-front.jpg' */
    front: string
    /** Path to the back side image, e.g. '/images/lotion-onepager-back.jpg' */
    back: string
    /** Alt text for the front page. Defaults to "One-pager front" */
    altFront?: string
    /** Alt text for the back page. Defaults to "One-pager back" */
    altBack?: string
  }
}


// ── PROJECTS ──────────────────────────────────────────────────────────────────
// Reorder entries to reorder the home cards and nav dropdown.
// Set enabled: false to hide a project site-wide (route, nav, home card).

export const projects: ProjectConfig[] = [

  {
    id:          'lotion',
    enabled:     true,
    path:        '/projects/lotion',
    title:       'Lotion Dispensing System',
    subtitle:    'Praxis I · Accessibility',
    description: 'A cerebral palsy-scoped redesign of a lotion dispenser — where physical accessibility constraints unlocked a better solution for everyone.',
    accentColor: 'passion',
    oneLiner:    '[One sentence: what was designed, for whom, and what makes it non-trivial. Edit in site/portfolio.config.ts]',
    ctmfIds: [
      { id: 'perspective-taking-scoping', name: 'Perspective Taking & Scoping' },
      { id: 'requirements',               name: 'Requirements' },
      { id: 'scamper',                    name: 'SCAMPER' },
      { id: 'pairwise-comparison',        name: 'Adversarial Pairwise Comparison' },
      { id: 'measurement-matrix',         name: 'Measurement Matrix & Pugh Chart' },
    ],
    // ── One-pager (uncomment + fill in paths when images are ready) ─────────
    // onePager: {
    //   front: '/images/lotion-onepager-front.jpg',
    //   back:  '/images/lotion-onepager-back.jpg',
    //   altFront: 'Lotion Dispensing System one-pager, front side',
    //   altBack:  'Lotion Dispensing System one-pager, back side',
    // },
  },

  {
    id:          'bridge',
    enabled:     true,
    path:        '/projects/bridge',
    title:       'CIV102 Bridge Design',
    subtitle:    'CIV102 · Structural Engineering',
    description: 'Fast-paced design of a matboard bridge maximising load capacity while minimising material — driven by code and systematic iteration.',
    accentColor: 'cyan',
    oneLiner:    '[One sentence about the bridge — what the structural challenge was and what your team built. Edit in site/portfolio.config.ts]',
    ctmfIds: [
      { id: 'requirements',      name: 'Requirements' },
      { id: 'triz',              name: 'TRIZ' },
      { id: 'reference-design',  name: 'Reference Design' },
      { id: 'testing-protocol',  name: 'Testing Protocol' },
    ],
    // ── One-pager (uncomment + fill in paths when images are ready) ─────────
    // onePager: {
    //   front: '/images/bridge-onepager-front.jpg',
    //   back:  '/images/bridge-onepager-back.jpg',
    //   altFront: 'CIV102 Bridge Design one-pager, front side',
    //   altBack:  'CIV102 Bridge Design one-pager, back side',
    // },
  },

  {
    id:          'film',
    enabled:     true,
    path:        '/projects/film',
    title:       'Filmography Enabler',
    subtitle:    'Praxis II · Accessibility',
    description: 'A GoPro support system giving Jonathan independent, intuitive camera control — where simplicity and clarity were the design.',
    accentColor: 'purple',
    oneLiner:    '[One sentence: the stakeholder, the opportunity, and the final solution. Edit in site/portfolio.config.ts]',
    ctmfIds: [
      { id: 'freewriting',           name: 'Freewriting' },
      { id: 'challenge-assumptions', name: 'Challenging Assumptions' },
      { id: 'morph-chart',           name: 'Morph Chart' },
      { id: 'externalization',       name: 'Externalization' },
    ],
    // ── One-pager (uncomment + fill in paths when images are ready) ─────────
    // onePager: {
    //   front: '/images/film-onepager-front.jpg',
    //   back:  '/images/film-onepager-back.jpg',
    //   altFront: 'Filmography Enabler one-pager, front side',
    //   altBack:  'Filmography Enabler one-pager, back side',
    // },
  },

  // ── Template for a new project ──────────────────────────────────────────
  // Uncomment and fill in to add a project. Then:
  //   1. Create site/projects/<id>.mdx  (copy an existing one as a template)
  //   2. That's it — the route registers automatically from this config entry.
  //
  // {
  //   id:          'new-project',
  //   enabled:     false,
  //   path:        '/projects/new-project',
  //   title:       'Project Title',
  //   subtitle:    'Course · Category',
  //   description: 'Short description for the home card.',
  //   accentColor: 'purple',          // 'passion' | 'purple' | 'cyan'
  //   oneLiner:    'One sentence hero subtitle.',
  //   ctmfIds: [
  //     { id: 'some-ctmf-id', name: 'CTMF Name' },
  //   ],
  // },

]

// Derived list used by Home, Nav, and App — do not edit.
export const enabledProjects = projects.filter(p => p.enabled)


// ── LAYOUT ────────────────────────────────────────────────────────────────────
// Change these numbers to adjust spacing and sizing globally.
// navHeight must match the h-16 (64px) height set in Nav.tsx.

export const layout = {
  /** Height of the fixed nav bar in px. Used by the CTMFs carousel snap math. */
  navHeight: 64,
  carousel: {
    /** Minimum card height in px */
    cardMinHeight:       520,
    /** Preferred card height (CSS value) */
    cardPreferredHeight: '80vh',
    /** Maximum card height in px */
    cardMaxHeight:       800,
    /** Left/right padding of the carousel section */
    sidePadding:         '10vw',
    /** Top/bottom padding of the carousel section */
    verticalPadding:     '1.5rem',
  },
  content: {
    /** Tailwind max-width class applied to intro sections */
    sectionMaxWidth: 'max-w-6xl',
  },
} as const
