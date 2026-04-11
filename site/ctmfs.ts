// ═══════════════════════════════════════════════════════════════════════════
// CTMF DEFINITIONS — site/ctmfs.ts
// ─────────────────────────────────────────────────────────────────────────
// Edit CTMF card content here. To change which project a CTMF belongs to,
// edit site/ctmf-assignments.ts instead.
//
// ┌─────────────────────────────────────────────────────────────────────┐
// │  FIELDS AT A GLANCE                                                 │
// │                                                                     │
// │  id           Slug — matches <CTMFReference id="..." /> in MDX     │
// │               and the key in site/ctmf-assignments.ts              │
// │                                                                     │
// │  name         Heading shown on the CTMF card                        │
// │                                                                     │
// │  strand       FDCR phase: 'Frame' | 'Diverge' | 'Converge'         │
// │               | 'Represent'                                         │
// │                                                                     │
// │  explanation  What this CTMF is and how it works (2–4 sentences)   │
// │                                                                     │
// │  evidence     How you specifically used it (2–4 sentences)         │
// │               The deeper story lives in site/projects/<id>.mdx     │
// │                                                                     │
// │  assessment   Honest evaluation: utility, fit, limitations         │
// │                                                                     │
// │  bestUsedWhen Transferable guidance for your future self            │
// │                                                                     │
// │  evidenceImages                                                     │
// │               Array of { src, caption } — images go in             │
// │               public/images/, reference as 'images/file.jpg'       │
// │               2+ images → carousel arrows appear automatically     │
// │                                                                     │
// │  projects     Auto-resolved from ctmf-assignments.ts — don't set   │
// │  projectPath  Auto-resolved from ctmf-assignments.ts — don't set   │
// └─────────────────────────────────────────────────────────────────────┘
// ═══════════════════════════════════════════════════════════════════════════

import { resolveAssignment } from './ctmf-assignments'

export type Strand = 'Frame' | 'Diverge' | 'Converge' | 'Represent'

export interface CTMF {
  id: string
  name: string
  strand: Strand
  projects: string[]
  explanation: string
  evidence: string
  assessment: string
  bestUsedWhen?: string
  evidenceImages?: { src: string; caption: string }[]
  projectPath?: string
}

// ── Edit all text content below ──────────────────────────────────────────────

export const ctmfs: CTMF[] = [

  // ── FRAME ──────────────────────────────────────────────────────────────────

  {
    id:          'perspective-taking-scoping',
    name:        'Perspective Taking & Scoping',
    strand:      'Frame',
    ...resolveAssignment('perspective-taking-scoping'),
    explanation: 'Perspective taking is the vantage point from which a person views the situation — whether yourself, team members, or stakeholders. Scoping is the boundaries and focus set by those perspectives and the current context. Together they determine what is in and out of the design space from the very start.',
    evidence:    'In the Lotion Dispensing project, getting each team member to define "convenience" grounded our ideas and made them relevant, directly leading to our four core goals in the project (1,2). Scoping through the lens of cerebral palsy then helped the team set focus on physical effort and force, giving us a benchmark for research.',
    assessment:  'The design scope acts as the structure of a design project, and utilizing it early on hones focus significantly. Finding a perspective the whole team agrees aligns with stakeholder values can streamline the entire process (3).\n\nI find that this CTMF must be used in moderation, as constantly changing the scope and perspective or constantly adding to it can actually hinder the process, a problem I faced in my Praxis II project. By constantly bringing myself back to the purpose, I either found myself oversimplifying the context or overcomplicating it. Scope is a powerful and complex concept that I hope to better utilize and grasp throughout my journey as an engineer.',
    bestUsedWhen: 'Right at the very beginning of a project, and again when prioritizing requirements for testing. Revisit whenever the team\'s ideas start drifting outside the original intent.',
    evidenceImages: [
      {src: 'images/before_conveniencescope.jpeg', caption: 'Figure 1 - '},
      {src: 'images/after_conveniencescope.jpeg', caption: 'Figure 2 - '},
      {src: 'images/beta_perspectives.jpeg', caption: 'Figure 3 - '},
    ],
  },

  {
    id:          'requirements',
    name:        'Requirements',
    strand:      'Frame', //ADD: REPRESENT
    ...resolveAssignment('requirements'),
    explanation: 'Requirements define what the design must do to meet stakeholder needs, characterized by an aspect/property, a metric, and a quantifiable limit. They transform vague goals into specific, testable targets.',
    evidence:    'In the Lotion project, secondary research on cerebral palsy revealed upper and lower force limits for dispensing — too much effort excludes users, too little causes involuntary activation (1). In addition to this, requirements such as a carrying force limit and perfoemance consistency were well-researched and laid out. In Praxis II, we rescoped the supporting RFP to focus on two primary requirements as a basis for design and testing: a 30º tilt/pan freedom and a ratio for screen size to distance rather than the fixed distance originally given to the team (3).',
    assessment:  'Defined early on in first-year, I believe learning the concept of requirements alongside a defined unit and limit was my first glimpse into the structured approach of engineering design, introducing a thinking process that has been the foundation of my position. Quantifiable metrics create an objective foundation for testing, and setting requirements is an easy and simple way for me to fully grasp the design space and constrain it accordingly. \n\nOutside of explicit use, the objective approach that Requirements provide in making decisions has shown up in the way I represent choices, such as assigning numerical value to each NGO to rescope the Accessible Filming RFP based on importance and feasibility.',
    bestUsedWhen: 'During primary and secondary research, before ideation begins. Requirements and their supporting research and evidence should be built simultaneously.',


  evidenceImages: [
      {src: 'images/req_cerebralpalsy.jpeg', caption: 'Figure 1 - '},
      {src: 'images/visual-req.jpeg', caption: 'Figure 1 - '},
      {src: 'images/mobility_sketch.jpeg', caption: 'Figure 1 - '},
    ],

  },

  {
    id:          'freewriting',
    name:        'Freewriting',
    strand:      'Frame',
    ...resolveAssignment('freewriting'),
    explanation: 'Writing as thinking — similar to brainstorming but in sentence and paragraph form. There is an emphasis on unfiltered thought process externalization, taking away the barriers by writing without editing or going back.',
    evidence:    'Used throughout Praxis II for individual reflection before team meetings, to resolve perspective differences, and to articulate design intent before externalizing ideas to the team. Often the act of writing a summary sentence for the opportunity surfaced the core tension faster than any discussion.',
    assessment:  'Of all the tools I have used, freewriting has most directly shaped my thinking as an engineer. Despite needing structure, too much of it can start to constrain passion and hinder me from moving on from an idea. I\'ve found that whenever I feel stressed about a specific aspect of the process or can\'t figure out the exact words to express an idea, framework or pitch that simply writing down my thoughts clear many underlying questions I had about myself – questions I hadn\'t even realized existed.\n\nThe more you understand your own mind — what you actually believe about the problem — the more clearly you can communicate, organize, and adapt. Freewriting has influenced my passion by allowing me to express my unique thought process, no matter how messy, and I find it extremely helpful when just starting a daunting task or to gather rough ideas from individual work to a team meeting. The importance of writing this down instead of keeping it in my head has resonated with me, and has greatly influenced the value I place in documentation, as my freewriting sessions often act as my personal \'version history\' of my current engineering design position.\n\nHowever, there needs to be space for freewriting, and in my case it can\'t be used when in the wrong mindset, such as a work-heavy period of a project or when my focus is scattered across various tasks and stressors. This tool is greatly personal to me and I want to continue using it to both get my ideas and thoughts together as well as use it as a point of reflection on who I am as an engineer, which is constantly changing and growing.',
    bestUsedWhen: 'At any point in the process where there is space for individual reflection — before a major team decision, after a confusing stakeholder meeting, or whenever the design direction feels muddled.',
    evidenceImages: [
      {src: 'images/freewriting_tabs.jpeg', caption: 'Figure 1 - '},
      {src: 'images/stuff.jpeg', caption: 'Figure 1 - '},
    ],
    
  },

  {
    id:          'reference-design',
    name:        'Reference Design',
    strand:      'Frame',
    ...resolveAssignment('reference-design'),
    explanation: 'Using existing designs, engineering precedents, or built structures as a starting point to understand performance characteristics, failure modes, and solution patterns before beginning original design work.',
    evidence:    'In CIV102, studying the traditional pi-girder cross-sectional layout provided the insight needed to converge on a final design concept. Two candidate iterations were derived from it, and the final design — the more material-efficient of the two — directly built on what the pi girder revealed about load distribution.',
    assessment:  'Reference designs accelerate the learning curve dramatically when entering an unfamiliar structural or engineering domain. Before first-year engineering, I often tried to push myself to always come up with something entirely new, but understanding the concept and utility of reference designs has taught me the value and effectiveness of building off of another idea, rather than reinventing the wheel. Rather than rediscovering known tradeoffs through brute-force iteration, you inherit the understanding embedded in existing solutions and can focus your iterations on genuine improvements. The key is not to be constrained by the reference.',
    bestUsedWhen: 'Especially helpful when entering a design space that has been thoroughly explored in the past, such as structural engineering, mechanical design, and ergonomics. Most valuable before ideation, to set a baseline that creative divergence can build from and reduce pressure to create something entirely new.',
    evidenceImages: [
      {src: 'images/pi-girder.jpeg', caption: 'Figure 1 - '},
    ],
  },


  // ── DIVERGE ────────────────────────────────────────────────────────────────

  {
    id:          'scamper',
    name:        'SCAMPER',
    strand:      'Diverge',
    ...resolveAssignment('scamper'),
    explanation: 'A structured ideation technique using seven prompts — Substitute, Combine, Adapt, Modify/Magnify, Put to another use, Eliminate, and Reverse/Rearrange — to systematically generate creative variations on existing ideas.',
    evidence:    'Used in Praxis I alongside a rotative team design iteration exercise. Together they produced a range of concepts that the team grouped by similarity, eventually yielding four distinct prototype directions to pursue.',
    assessment:  'Diverging tools are most useful when paired with solid framing — the structure of SCAMPER brings creative energy without letting ideas escape the design scope. I found that using it after classical brainstorming helped the team build off each other\'s ideas rather than starting from scratch, with each prompt opening directions the group hadn\'t considered. The fast-paced, low-perfection outset was key: it let creativity flow before judgment set in.',
    bestUsedWhen: 'Just after the context and scope are established, as a supplement to open brainstorming. Works especially well in a team setting where earlier rounds of brainstorming have already primed people\'s thinking.',
    evidenceImages: [
      {src: 'images/scamper.jpeg', caption: 'Figure 1 - '},
    ],
  },

  {
    id:          'challenge-assumptions',
    name:        'Challenging Assumptions',
    strand:      'Diverge',
    ...resolveAssignment('challenge-assumptions'),
    explanation: 'A practice of explicitly questioning underlying assumptions about the design space, stakeholder needs, or problem constraints — asking "why do we believe this is true?" before accepting it as a given.',
    evidence:    'In the Filmography Enabler project, challenging assumptions during divergence generated a wider variety of design concepts than conventional brainstorming had produced. One concept devised through assumption-questioning became the basis for one of the two alternate designs presented alongside the final recommendation.',
    assessment:  'Opens the design space beyond what first feels obvious or constrained by the RFP language. For a highly individualized stakeholder like Jonathan, assumptions about what "camera control" meant were especially worth questioning — the solution space looked very different once we separated the question of *what* he wanted to film from *how* he wanted to control the camera.\n\nThis method is also an excellent way to get to know the design space from a different angle, and having a new perspective is something I deeply value.',
    bestUsedWhen: 'Early in divergence, especially when the problem feels tightly constrained by its initial framing or when the team\'s ideas are clustering around similar directions.',
    evidenceImages: [
      {src: 'images/challenge_assumptions.jpeg', caption: 'Figure 1 - '},
    ],
  },


  // ── CONVERGE ───────────────────────────────────────────────────────────────

  {
    id:          'pairwise-comparison',
    name:        'Adversarial Pairwise Comparison',
    strand:      'Converge',
    ...resolveAssignment('pairwise-comparison'),
    explanation: 'Every possible prototype pairing is evaluated through structured debate — with each team member advocating *against* their own design rather than for it. This forces rigorous identification of each concept\'s weaknesses before testing begins.',
    evidence:    'Used in Praxis I after four prototypes were fabricated. The wall-mounted design was eliminated after losing every debate. More significantly, a force-related argument I devised against my own concept — one I had never considered before the activity — became the deciding factor in its elimination, a decision I now fully agree with from a factual standpoint.',
    assessment:  'Excellent decision-making tool when used immediately before proxy testing — it guides what to test and which requirements to prioritize. The adversarial format is more powerful than standard discussion because arguing against your own idea forces you to find its real weaknesses. The key points from the debate became the four major testing requirements, which meant the measurement matrix that followed was testing exactly the right things.',
    bestUsedWhen: 'After initial prototypes are built, before formal testing — to identify the most critical requirements and eliminate concepts that can\'t survive scrutiny. Works best with at least four concepts to pair.',
    evidenceImages: [
      {src: 'images/comp-matrix.jpeg', caption: 'Figure 1 - Results of Pairwise Comparison discussion'},
      {src: 'images/pairwise_notes.jpeg', caption: 'Figure 1 - Notes taken from observer during the adverserial discussion period, with key components highlighted.'},
    ],
  },

  {
    id:          'measurement-matrix',
    name:        'Measurement Matrix & Pugh Chart',
    strand:      'Converge',
    ...resolveAssignment('measurement-matrix'),
    explanation: 'A structured matrix comparing prototypes against quantified requirements, scored using objective test data. A Pugh chart extends this by benchmarking each concept against a reference design using +/S/– scoring.',
    evidence:    'In Praxis I, proxy testing results were entered into a measurement matrix, and the force limitation surfaced during the adversarial comparison became the deciding factor in the final convergence decision. The matrix consolidated numerical evidence into a clear, defensible recommendation.',
    assessment:  'Led to major design decisions because the data was actually quantitative — not preference, not intuition. Having numerical testing procedures and metrics was a breakthrough: when the decision is grounded in numbers, the conversation moves from "I think" to "the data shows." This is the final step before converging on the funnel-shaped design and the single experience where structure most visibly governed the outcome.',
    bestUsedWhen: 'After proxy testing, when you need to translate raw data into a convergence decision. Define the matrix criteria *before* building prototypes so you are testing the right things — not retrofitting criteria to outcomes you already have.',
    evidenceImages: [
      {src: 'images/stuff.jpeg', caption: 'Figure 1 - '},
      {src: 'images/stuff.jpeg', caption: 'Figure 1 - '},
    ],
  },

  {
    id:          'triz',
    name:        'TRIZ',
    strand:      'Converge',
    ...resolveAssignment('triz'),
    explanation: 'A systematic innovation methodology that identifies and resolves design contradictions — situations where improving one performance parameter necessarily worsens another. TRIZ provides structured strategies for resolving these tradeoffs without accepting them as fixed.',
    evidence:    'In CIV102, understanding the connected relationships between failure mode parameters (P1→P6 inversely through flange width, P5→P6 at the same thickness, P3→P8) was critical to navigating the design space. The optimization process used TRIZ-style thinking to prioritize which relationships to resolve first.',
    assessment:  'Most valuable when there are many interdependent variables and naive iteration would take exponentially long. The moment I mapped the relationships between the seven failure modes, the design space shrank dramatically — I could see which parameters to change and in what direction. Without that structure, iteration on cross-sectional geometry would have been essentially random.',
    bestUsedWhen: 'When facing genuine design contradictions — improving strength by adding material adds weight, increasing depth improves bending resistance but worsens buckling. If you find yourself going in circles, a TRIZ-style contradiction analysis will often reveal why.',
    evidenceImages: [
      {src: 'images/critical_connectedvalues.jpeg', caption: 'Figure 1 - '},
      {src: 'images/connections_trials.jpeg', caption: 'Figure 1 - '},
      {src: 'images/excel_format.jpeg', caption: 'Figure 1 - '},
    ],
  },

  {
    id:          'morph-chart',
    name:        'Morph Chart',
    strand:      'Converge',
    ...resolveAssignment('morph-chart'),
    explanation: 'A matrix that organizes design concepts by decomposing the design into sub-functions (rows) and listing alternative solutions for each (columns). Teams can then combine partial solutions across rows to generate coherent full concepts.',
    evidence:    'In the Filmography Enabler project, the morph chart revealed a pattern of two major design categories: mechanical-control (MC) designs and remote-control (RC) designs. This categorization made the convergence discussion far more structured than it had been when ideas were unsorted, and also grew into one of the most important tools used to communicate our prototypes in a simple and clear manner.',
    assessment:  'I find that morph charts are not only helpful for diverging but acts as a sorting mechanism to group together similar ideas, which is the manner in which I have used this CTMF most. Excellent for managing a messy idea space where concepts overlap or blur boundaries. Before the morph chart, the team was conflating functionally different concepts and losing track of which sub-problems each idea was actually solving. As an organization tool, the morph chart doesn\'t just organize ideas — it reveals the underlying structure of the design space.\n\nI want to explore the CTMF in the future as both a diverging and converging tool, rather than purely the latter. I believe that there is merit in ideating from possible functions and implementations, however as I have not used the morph chart extensively in that manner I cannot comment on its utility in that aspect.',
    bestUsedWhen: 'When the team has generated many concepts that seem similar but are actually different in important ways. If you find yourselves comparing apples to oranges, the morph chart forces you to identify what dimensions you are actually comparing along.',
    evidenceImages: [
      {src: 'images/stuff.jpeg', caption: 'Figure 1 - '},
      {src: 'images/stuff.jpeg', caption: 'Figure 1 - '},
    ],
  },


  // ── REPRESENT ──────────────────────────────────────────────────────────────
  {
    id:          'proxy-testing',
    name:        'Proxy Testing',
    strand:      'Represent', //AND CONVERGE
    ...resolveAssignment('proxy-testing'),
    explanation: 'Proxy testing is the method of using materials available to you to approximate results in a more efficient way.',
    evidence:    'Many of our designs for our Praxis II project were too complex and large-scale to have ready in time for the validation meeting, especially the \'handlebar design\'. However, the team was able to use proxy testing through a cardboard cutout of the design at approximate scale (1) to determine degrees of freedom and a CAD assembly as a simulation (2).',
    assessment:  'I believe that this tool is an excellent way to represent results without going through intense, complex testing procedures – they are easy to summarize and convey to an audience and reduces the verification process significantly without hindering quality. I do believe that planning possible proxy tests needs to be thorough to make sure that results are accurate and that the procedures taken to get there are justifiable, as I have found it easy to low-ball proxy testing and struggling to use them as a representation tool due to flimsy planning. This is a concept that I believe should be approached with effort and creativity, and if used the right way can greatly increase the efficiency of the testing process and act as solid evidence to support design claims.',
    bestUsedWhen: 'High-fidelity prototypes are too complex and time-consuming, and if alternatives for testing are available.',
    evidenceImages: [
      {src: 'images/proxy_handlebar.jpeg', caption: 'Figure 1 - '},
      {src: 'images/stuff.jpeg', caption: 'Figure 1 - '},
    ],  
  },


  {
    id:          'sketching',
    name:        'Sketching',
    strand:      'Represent',
    ...resolveAssignment('sketching'),
    explanation: 'Making internal thinking visible — through diagrams, sketches, models, or written documentation — to enable shared understanding, efficient team handoff, and alignment without requiring everyone to be present for every conversation.',
    evidence:    'In Praxis II, designs were documented so that any team member could jump in at any point — transferability was a core value. The BETA Bristol board became the primary externalization artefact: a physical instantiation of a lot of hard work in framing the opportunity and the most useful thing to hand another person trying to understand where the project stood.',
    assessment:  'Designs must be easy to hand off. Most of the time working in a team goes toward explaining things to people — a clear, concise externalization dramatically compresses that overhead. Treating every externalization as a mini-presentation (what do I want them to understand?) changed the quality of my documentation. The more you externalize, the faster a team member can orient themselves, and the more clearly *you* understand what you actually believe.',
    bestUsedWhen: 'Throughout the entire process, but especially before team syncs, after divergence sessions (to capture the idea space), and before any major convergence decision. If you cannot draw it or write it simply, you probably do not understand it yet.',
    evidenceImages: [
      {src: 'images/airpump_sketch.jpeg', caption: 'Figure 1 - Graphical prototype of air pressure pump concept, highlighting key functions and features.'},
      {src: 'images/offsetsplice_sketch.jpeg', caption: 'Figure 2 - Drawing of our final design for the matboard splice at a cross-section to convey our splicing strategy more intuitively.'},
      {src: 'images/d5_vs_d6_sketch.jpeg', caption: 'Figure 3 - Drawing as justification for final bridge design convergence'},
      {src: 'images/mobility_sketch.jpeg', caption: 'Figure 4 - Sketch as justification of GoPro mobility requirements for Jonathan'},
    ],
  },


]
