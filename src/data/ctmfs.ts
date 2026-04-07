// ═══════════════════════════════════════════════════════════════════════════
// CTMF DATA — src/data/ctmfs.ts
// ─────────────────────────────────────────────────────────────────────────
// Edit your CTMF content here. Each entry maps directly to a card on the
// /ctmfs page. The filter tabs work automatically from the `strand` field.
//
// Strand values: 'Frame' | 'Diverge' | 'Converge' | 'Represent'
// id: lowercase, hyphenated — must match CTMFReference id in project MDX files
// ═══════════════════════════════════════════════════════════════════════════

export type Strand = 'Frame' | 'Diverge' | 'Converge' | 'Represent'

export interface CTMF {
  id: string
  name: string
  strand: Strand
  projects: string[]       // project names this CTMF appeared in
  explanation: string      // what it is and how it works
  evidence: string         // specific evidence of use in your projects
  assessment: string       // honest evaluation — utility, fit, limitations
  bestUsedWhen?: string    // transferable guidance for your future self
  /** Optional figures that illuminate the tool itself.
   *  Put images in public/images/ and reference as '/images/filename.jpg'.
   *  For project-specific evidence (photos of your work), use EvidenceCard
   *  in the project MDX files instead. */
  evidenceImages?: { src: string; caption: string }[]
  /** Path of the project page that contains the CTMFReference anchor for this
   *  tool — used for the "← Back to [Project]" link on the carousel card.
   *  e.g. '/projects/lotion'  (the anchor #id is appended automatically) */
  projectPath?: string
}

// ── Edit all text content below ──────────────────────────────────────────────

export const ctmfs: CTMF[] = [

  // ── FRAME ──────────────────────────────────────────────────────────────────
  {
    id:          'how-might-we-statements',
    name:        'How Might We Statements',
    strand:      'Frame',
    projects:    ['Lotion Dispensing System'],
    projectPath: '/projects/lotion',
    explanation: '[Edit in src/data/ctmfs.ts — What HMW statements are and how they reframe a problem as a design opportunity.]',
    evidence:    '[Edit in src/data/ctmfs.ts — How you used HMW in the Lotion project. What problem were you reframing?]',
    assessment:  '[Edit in src/data/ctmfs.ts — When this tool works best and where it can lead you astray. What did you gain?]',
    bestUsedWhen: '[Edit in src/data/ctmfs.ts — Transferable guidance for future framing phases.]',
  },
  {
    id:          'stakeholder-mapping',
    name:        'Stakeholder Mapping',
    strand:      'Frame',
    projects:    ['Filmography Enabler'],
    projectPath: '/projects/film',
    explanation: '[Edit in src/data/ctmfs.ts — What stakeholder mapping is and how it surfaces competing needs.]',
    evidence:    '[Edit in src/data/ctmfs.ts — Specific evidence from the Filmography project.]',
    assessment:  '[Edit in src/data/ctmfs.ts — Your honest assessment of its utility and fit.]',
    bestUsedWhen: '[Edit in src/data/ctmfs.ts — When to use this and when not to.]',
  },

  // ── DIVERGE ────────────────────────────────────────────────────────────────
  {
    id:          'ideation-method-one',
    name:        '[Ideation Method — edit name]',
    strand:      'Diverge',
    projects:    ['[Project name]'],
    projectPath: '/projects/lotion',
    explanation: '[Edit in src/data/ctmfs.ts — What this diverge tool is.]',
    evidence:    '[Edit in src/data/ctmfs.ts — Evidence of use in your project.]',
    assessment:  '[Edit in src/data/ctmfs.ts — Assessment.]',
    bestUsedWhen: '[Edit in src/data/ctmfs.ts]',
  },
  {
    id:          'ideation-method-two',
    name:        '[Ideation Method 2 — edit name]',
    strand:      'Diverge',
    projects:    ['[Project name]'],
    projectPath: '/projects/lotion',
    explanation: '[Edit in src/data/ctmfs.ts]',
    evidence:    '[Edit in src/data/ctmfs.ts]',
    assessment:  '[Edit in src/data/ctmfs.ts]',
  },

  // ── CONVERGE ───────────────────────────────────────────────────────────────
  {
    id:          'comparison-matrix',
    name:        'Comparison Matrix',
    strand:      'Converge',
    projects:    ['Lotion Dispensing System'],
    projectPath: '/projects/lotion',
    explanation: '[Edit in src/data/ctmfs.ts — What a comparison matrix is and how structured comparison enables defensible decisions.]',
    evidence:    '[Edit in src/data/ctmfs.ts — What you were comparing in the Lotion project and what the matrix revealed.]',
    assessment:  '[Edit in src/data/ctmfs.ts — Strengths, limitations, and when it gives false confidence.]',
    bestUsedWhen: '[Edit in src/data/ctmfs.ts]',
  },
  {
    id:          'measurement-matrix',
    name:        'Measurement Matrix',
    strand:      'Converge',
    projects:    ['Lotion Dispensing System'],
    projectPath: '/projects/lotion',
    explanation: '[Edit in src/data/ctmfs.ts]',
    evidence:    '[Edit in src/data/ctmfs.ts]',
    assessment:  '[Edit in src/data/ctmfs.ts]',
    bestUsedWhen: '[Edit in src/data/ctmfs.ts]',
  },
  {
    id:          'prototyping-and-iteration',
    name:        'Prototyping & Iteration',
    strand:      'Converge',
    projects:    ['CIV102 Bridge Design'],
    projectPath: '/projects/bridge',
    explanation: '[Edit in src/data/ctmfs.ts — How iteration narrows the design space through structured testing.]',
    evidence:    '[Edit in src/data/ctmfs.ts — Testing moments in the bridge project.]',
    assessment:  '[Edit in src/data/ctmfs.ts — What iteration taught you in a non-Praxis-explicit context.]',
    bestUsedWhen: '[Edit in src/data/ctmfs.ts]',
  },
  {
    id:          'requirements-analysis',
    name:        'Requirements Analysis',
    strand:      'Converge',
    projects:    ['CIV102 Bridge Design'],
    projectPath: '/projects/bridge',
    explanation: '[Edit in src/data/ctmfs.ts]',
    evidence:    '[Edit in src/data/ctmfs.ts]',
    assessment:  '[Edit in src/data/ctmfs.ts]',
    bestUsedWhen: '[Edit in src/data/ctmfs.ts]',
  },
  {
    id:          'scope-management',
    name:        'Scope Management',
    strand:      'Converge',
    projects:    ['Filmography Enabler'],
    projectPath: '/projects/film',
    explanation: '[Edit in src/data/ctmfs.ts — Scope as both a tool and a governing philosophy.]',
    evidence:    '[Edit in src/data/ctmfs.ts — Evidence of scope decisions in the Film project.]',
    assessment:  '[Edit in src/data/ctmfs.ts — When scoping is most critical.]',
    bestUsedWhen: '[Edit in src/data/ctmfs.ts]',
  },

  // ── REPRESENT ──────────────────────────────────────────────────────────────
  {
    id:          'externalization',
    name:        'Externalization',
    strand:      'Represent',
    projects:    ['Filmography Enabler'],
    projectPath: '/projects/film',
    explanation: '[Edit in src/data/ctmfs.ts — Externalization as more than visuals — documentation as version history, hand-off readiness.]',
    evidence:    '[Edit in src/data/ctmfs.ts — A moment where externalizing an idea changed how your team worked.]',
    assessment:  '[Edit in src/data/ctmfs.ts — When it is most valuable and when it becomes excessive.]',
    bestUsedWhen: '[Edit in src/data/ctmfs.ts]',
  },
  {
    id:          'testing-protocol',
    name:        'Testing Protocol',
    strand:      'Represent',
    projects:    ['CIV102 Bridge Design'],
    projectPath: '/projects/bridge',
    explanation: '[Edit in src/data/ctmfs.ts]',
    evidence:    '[Edit in src/data/ctmfs.ts]',
    assessment:  '[Edit in src/data/ctmfs.ts]',
    bestUsedWhen: '[Edit in src/data/ctmfs.ts]',
  },

]
