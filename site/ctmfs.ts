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
// │               → For multi-strand CTMFs, pass an array:             │
// │                 strand: ['Frame', 'Represent']                      │
// │                 This enables gradient border + aurora glow          │
// │                 and makes the card appear in all matching filters.  │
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
// │  projectPaths Auto-resolved from ctmf-assignments.ts — don't set   │
// └─────────────────────────────────────────────────────────────────────┘
// ═══════════════════════════════════════════════════════════════════════════

import { resolveAssignment } from './ctmf-assignments'

export type Strand = 'Frame' | 'Diverge' | 'Converge' | 'Represent'

export interface CTMF {
  id: string
  name: string
  /** Single strand, or array for multi-strand CTMFs (enables gradient effects). */
  strand: Strand | Strand[]
  projects: string[]
  explanation: string
  evidence: string
  assessment: string
  bestUsedWhen?: string
  evidenceImages?: { src: string; caption: string }[]
  projectPath?: string
  projectPaths?: { name: string; path: string }[]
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
    assessment:  'The design scope acts as the structure of a design project, and utilizing it early on hones focus significantly. Finding a perspective the whole team agrees aligns with stakeholder values can streamline the entire process [Figure 3].\n\nI find that this CTMF must be used in moderation, as constantly changing the scope and perspective or constantly adding to it can actually hinder the process, a problem I faced in my Praxis II project. By constantly bringing myself back to the purpose, I either found myself oversimplifying the context or overcomplicating it. Scope is a powerful and complex concept that I hope to better utilize and grasp throughout my journey as an engineer.',
    bestUsedWhen: 'Right at the very beginning of a project, and again when prioritizing requirements for testing. Revisit whenever the team\'s ideas start drifting outside the original intent.',
    evidenceImages: [
      {src: 'images/before_conveniencescope.jpeg', caption: 'Figure 1 - Team brainstorm before aligning on a shared definition of "convenience", showing the range of assumptions across team members'},
      {src: 'images/convenience_scope.jpeg', caption: 'Figure 2 - Revised objective framework after scoping to cerebral palsy, organized around Functionality, Reliability, Accessibility, and Mobility'},
      {src: 'images/beta_perspectives.jpeg', caption: 'Figure 3 - Stakeholder perspectives and objectives mapped during the Beta phase of the Filmography Enabler project'},
    ],
  },

  {
    id:          'requirements',
    name:        'Requirements',
    strand:      ['Frame', 'Represent'],
    ...resolveAssignment('requirements'),
    explanation: 'Requirements define what the design must do to meet stakeholder needs, characterized by an aspect/property, a metric, and a quantifiable limit. They transform vague goals into specific, testable targets.',
    evidence:    'In the Lotion project, secondary research on cerebral palsy revealed upper and lower force limits for dispensing — too much effort excludes users, too little causes involuntary activation [Figure 1]. In addition to this, requirements such as a carrying force limit and performance consistency were well-researched and laid out. In Praxis II, we rescoped the supporting RFP to focus on two primary requirements as a basis for design and testing: a 30º tilt/pan freedom and a ratio for screen size to distance rather than the fixed distance originally given to the team [Figure 3].',
    assessment:  'Defined early on in first-year, I believe learning the concept of requirements alongside a defined unit and limit was my first glimpse into the structured approach of engineering design, introducing a thinking process that has been the foundation of my position. Quantifiable metrics create an objective foundation for testing, and setting requirements is an easy and simple way for me to fully grasp the design space and constrain it accordingly. \n\nOutside of explicit use, the objective approach that Requirements provide in making decisions has shown up in the way I represent choices, such as assigning numerical value to each NGO to rescope the Accessible Filming RFP based on importance and feasibility.',
    bestUsedWhen: 'During primary and secondary research, before ideation begins. Requirements and their supporting research and evidence should be built simultaneously.',


  evidenceImages: [
      {src: 'images/req_cerebralpalsy.jpeg', caption: 'Figure 1 - Secondary research on cerebral palsy force limitations, establishing the quantitative upper and lower bounds used to anchor the lotion dispenser\'s force requirements'},
      {src: 'images/visual-req.jpeg', caption: 'Figure 2 - Justification sketch and mathematical calculations of variable screen distance requirement'},
      {src: 'images/mobility_sketch.jpeg', caption: 'Figure 3 - Sketch justifying the mobility requirement for Jonathan\'s filming setup, translating stakeholder needs into testable parameters'},
    ],

  },

  {
    id:          'freewriting',
    name:        'Freewriting',
    strand:      'Frame',
    ...resolveAssignment('freewriting'),
    explanation: 'Writing as thinking — similar to brainstorming but in sentence and paragraph form. There is an emphasis on unfiltered thought process externalization, taking away the barriers by writing without editing or going back.',
    evidence:    'Self-reflection is crucial in Praxis, however the use of freewriting has extended beyond the projects. Whenever I start a project and am unsure of where to start, I always make space for a \'freewriting\' or \'braindump\' sub-folder to get all of my ideas. In various projects, the way I approach self-documentation is less structured for the reader, but tailored to my thinking patterns and my train of thought.',
    assessment:  'Of all the tools I have used, freewriting has most directly shaped my thinking as an engineer. Despite needing structure, too much of it can start to constrain passion and hinder me from moving on from an idea. I\'ve found that whenever I feel stressed about a specific aspect of the process or can\'t figure out the exact words to express an idea, framework or pitch that simply writing down my thoughts clear many underlying questions I had about myself – questions I hadn\'t even realized existed. This also applied to times in which I felt as if we weren\'t going in the right direction or wanted to express an opinion or thought I couldn\'t articulate in my head – once I wrote them in a freewriting session, I had it in front of me and it was suddenly a lot easier to sort my thoughts and articulating them\n\nThe more you understand your own mind — what you actually believe about the problem — the more clearly you can communicate, organize, and adapt. Freewriting has influenced my stance on the place for passion in engineering design by allowing me to express my unique thought process, no matter how messy, and I find it extremely helpful when just starting a daunting task or to gather rough ideas from individual work to a team meeting. The importance of writing this down instead of keeping it in my head has resonated with me, and has greatly influenced the value I place in documentation, as my freewriting sessions often act as my personal \'version history\' of my current engineering design position, values, and breakthoughs.\n\nHowever, there needs to be space for freewriting, and in my case it can\'t be used when in the wrong mindset, such as a work-heavy period of a project or when my focus is scattered across various tasks and stressors. This tool is greatly personal to me and I want to continue using it to both get my ideas and thoughts together as well as use it as a point of reflection on who I am as an engineer, which is constantly changing and growing.',
    bestUsedWhen: 'At any point in the process where there is space for individual reflection — at the onset of a project, after a confusing stakeholder meeting, or when something *feels* off about the current process and you just can\'t figure out exactly what.',
    evidenceImages: [
      {src: 'images/freewriting_tabs.jpeg', caption: 'Figure 1 - Document tabs for separate assignments in Praxis II, including the January position statement, both including \'freewriting\' as a sub-tab.'},
      {src: 'images/first-freewrite.jpeg', caption: 'Figure 2 - First freewriting session from Praxis I studio, highlighting the nature of my thinking progress and the way I make connections between engineering activitites and the real world.'},
    ],

  },

  {
    id:          'reference-design',
    name:        'Reference Design',
    strand:      ['Frame', 'Diverge'],
    ...resolveAssignment('reference-design'),
    explanation: 'Using existing designs, engineering precedents, or built structures as a starting point for iteration and divergence, as well as understanding limitations to frame the opportunity scope.',
    evidence:    'In CIV102, studying the traditional pi-girder cross-sectional layout provided the insight needed to converge on a final design concept. Two candidate iterations were derived from it, and the final design ended up being the more material-efficient of the two. The reference design opened up a new pathway of thinking for the team, which involved taking unnecessary material off of the base.',
    assessment:  'Before first-year engineering, I often tried to push myself to always come up with something entirely new, but understanding the concept and utility of reference designs has taught me the value and effectiveness of building off of another idea, rather than reinventing the wheel. Rather than rediscovering known tradeoffs through brute-force iteration, you inherit the understanding embedded in existing solutions and can focus your iterations on genuine improvements. \n\nReference designs are also a great tool to understand the design space, however it is not my go-to CTMF to use in that situation. I believe reference designs are most helpful as a reminder to myself that not all',
    bestUsedWhen: 'Especially helpful when entering a design space that has been thoroughly explored in the past.',
    evidenceImages: [
      {src: 'images/pi-girder.jpeg', caption: 'Figure 1 - Pi-girder cross-section reference design, the structural precedent that anchored both final design candidates in CIV102'},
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
    bestUsedWhen: 'Just after the context and scope are established, as a supplement to open brainstorming.',
    evidenceImages: [
      {src: 'images/scamper.jpeg', caption: 'Figure 1 - SCAMPER and rotative design exercise output from Praxis I, generating concept variations that were then grouped into four distinct prototype directions'},
    ],
  },

  {
    id:          'challenge-assumptions',
    name:        'Challenging Assumptions',
    strand:      'Diverge',
    ...resolveAssignment('challenge-assumptions'),
    explanation: 'A practice of explicitly questioning underlying assumptions about the design space, stakeholder needs, or problem constraints — asking "why do we believe this is true?" before accepting it as a given.',
    evidence:    'In the Filmography Enabler project, challenging assumptions during divergence generated a wider variety of design concepts than conventional brainstorming had produced. The sheet detailing our use of the CTMF [Figure 1] reveals the importance of the diverging tool in generating meaningful concepts – all three major prototypes and designs stemmed, in some way, from our ideas challenging assumptions.',
    assessment:  'Opens the design space beyond what first feels obvious or constrained by the RFP language. For a highly individualized stakeholder like Jonathan, assumptions about what "camera control" meant were especially worth questioning — the solution space looked very different once we separated the question of *what* he wanted to film from *how* he wanted to control the camera.\n\nThis method is also an excellent way to get to know the design space from a different angle, and having a new perspective is something I deeply value.',
    bestUsedWhen: 'Early in divergence, especially when the team\'s ideas are clustering around similar directions.',
    evidenceImages: [
      {src: 'images/challenge_assumptions.jpeg', caption: 'Figure 1 - Challenging assumptions exercise output from the Filmography Enabler project, questioning constraints in the original RFP to open the design space'},
    ],
  },


  // ── CONVERGE ───────────────────────────────────────────────────────────────

  {
    id:          'pairwise-comparison',
    name:        'Adversarial Pairwise Comparison',
    strand:      'Converge',
    ...resolveAssignment('pairwise-comparison'),
    explanation: 'Every possible prototype pairing is evaluated through a structured debate-like discussion, with each team member advocating *against* their own design rather than for it. Notes are compiled by a third-party neutral observer, noting down the key discussion points for future reference.',
    evidence:    'This tool was used during the Praxis I project just after Alpha Release, in which we had four candidate prototypes to choose from. Observer notes compiled during the session [Figure 2] captured a force-related argument I raised against my own air-pressure design — one I had not previously considered — which became a proxy testing criterion and the deciding factor in eliminating it.',
    assessment:  'I found this tool to be very unique and effective in the way it adresses bias, and it cleared a lot of ambiguity in terms of next steps as conclusions drawn from observer notes directly influenced our proxy testing.The adversarial format is more powerful than standard discussion because arguing against your own idea forces you to find its real weaknesses and consider creative angles and a variety of perspectives. \n\nUsing this tool taught me about how biases can unknowingly show up in decisions, and the importance of using tools like these to make decisions based on the true situation. So far, I believe this tool is the most effective way I have encountered in reducing myside bias in the converging process.',
    bestUsedWhen: 'After initial prototypes are built, before testing and verification procedures.',
    evidenceImages: [
      {src: 'images/comp-matrix.jpeg', caption: 'Figure 1 - Results of Pairwise Comparison discussion'},
      {src: 'images/pairwise_notes.jpeg', caption: 'Figure 2 - Notes taken from observer during the adverserial discussion period, with key components highlighted.'},
    ],
  },

  {
    id:          'measurement-matrix',
    name:        'Measurement Matrix & Pugh Chart',
    strand:      'Converge',
    ...resolveAssignment('measurement-matrix'),
    explanation: 'A measurement matrix compares prototypes against quantified requirements in a side-by-side matrix format, scored using objective test data. A Pugh chart extends this by benchmarking each concept against a reference design using +/S/– scoring.',
    evidence:    'In Praxis I, proxy testing results were entered into a measurement matrix, and the force limitation surfaced during the adversarial comparison became the deciding factor in the final convergence decision.',
    assessment:  'The measurement matrix is an efficient and easy-to-follow arrangement of verification and testing data, while also providing means for direct comparison between prototypes. I believe this CTMF has a very specific use but is very effective in narrowing down options based on numerical evidence. However, a measurement matrix is only as helpful as the requirements being tested. If minor or irrelevant requirements are chosen for testing, the resulting numbers inputted into the matrix don\'t matter as much and obscures objectivity despite there being numerical data.',
    bestUsedWhen: 'Great tool to use after proxy testing results are finalized. Define the matrix criteria *before* building prototypes to avoid confirmation bias.',
    evidenceImages: [
      {src: 'images/measurement_matrix.jpeg', caption: 'Figure 1 - Measurement matrix comparing all four Praxis I prototypes against quantified force requirements, populated with proxy testing data'},
      {src: 'images/airpress_pugheliminate.jpeg', caption: 'Figure 2 - Critical design decision used to eliminate the air-pressure concept based on force inconsistency results from the measurement matrix'},
    ],
  },

  {
    id:          'triz',
    name:        'TRIZ',
    strand:      'Converge',
    ...resolveAssignment('triz'),
    explanation: 'A systematic innovation methodology that identifies and resolves design contradictions. TRIZ provides structured strategies for resolving tradeoffs by comparing areas where an improvement in one parameter leads to a decline in another.',
    evidence:    'In CIV102, understanding the connected relationships between failure mode parameters (P1→P6 inversely through flange width, P5→P6 at the same thickness, P3→P8) helped me with understanding what strategies to use to optimize the balance of all seven failure modes. Though this project was completed long before TRIZ was introduced to me, the underlying concepts of tradeoffs helped me understand the impact of cross-sectional design iterations on various failure modes.',
    assessment:  'Though I have never used TRIZ in the explicit sense, I find that the concept of finding contradictions and using a structured approach to address them has been extremely helpful in complex design spaces. With as many as seven failure modes to stabilize, cross-sectional iteration without understanding would have been aimless. I could see which parameters to change and in what direction, which laid the foundation for .',
    bestUsedWhen: 'When the design space involves many complexities and different variables that are hard to figure out independently.',
    evidenceImages: [
      {src: 'images/critical_connectedvalues.jpeg', caption: 'Figure 1 - Diagram of connected failure mode parameters in CIV102, highlight where improving one mode creates tradeoffs in another'},
      {src: 'images/connections_trials.jpeg', caption: 'Figure 2 - Cross-sectional iteration data showing how changes to each design parameter shifted the balance across all seven failure modes — generated by varying Excel inputs against the same analysis code'},
    ],
  },

  {
    id:          'morph-chart',
    name:        'Morph Chart',
    strand:      ['Converge', 'Diverge'],
    ...resolveAssignment('morph-chart'),
    explanation: 'A matrix that organizes design concepts by decomposing the design into sub-functions (rows) and listing alternative solutions for each (columns). Teams can then combine partial solutions across rows to generate coherent full concepts.',
    evidence:    'In the Filmography Enabler project, the morph chart revealed a pattern of two major design categories: mechanical-control (MC) designs and remote-control (RC) designs. This categorization made the convergence discussion far more structured than it had been when ideas were unsorted, and also grew into one of the most important tools used to communicate our prototypes in a simple and clear manner.',
    assessment:  'I find that morph charts are not only helpful for diverging but acts as a sorting mechanism to group together similar ideas, which is the manner in which I have used this CTMF most. As with any creative process, it can be hard to organize one\'s thoughts in a coherent and organized way, and the morph chart is an excellent way to do so. The morph chart, when used after the ideation process, also reveals similarities and overlap in design concepts that may not have been visible before.\n\nI want to explore the CTMF in the future as both a diverging and converging tool, rather than purely the latter. I believe that there is merit in ideating from possible functions and implementations, however as I have not used the morph chart extensively in that manner I cannot comment on its utility in that aspect.',
    bestUsedWhen: 'Right after the diverging process, when the team has a numerous amount of design ideas.',
    evidenceImages: [
      {src: 'images/p2-morph.jpeg', caption: 'Figure 1 - Morph chart from the Filmography Enabler project, revealing mechanical-control and remote-control as the two dominant design categories'},
      {src: 'images/p1-morph.jpeg', caption: 'Figure 2 - Morph chart from the Lotion Dispensing project, used to organize SCAMPER and rotative exercise output into four distinct prototype directions'},
    ],
  },


  // ── REPRESENT ──────────────────────────────────────────────────────────────
  {
    id:          'mathematical-prototyping',
    name:        'Mathematical Prototyping',
    strand:      'Represent',
    ...resolveAssignment('mathematical-prototyping'),
    explanation: 'Analytical and mathematical representations of design concepts such as through a table, graph or set of equations.',
    evidence:    'In CIV102, an Excel table format of mathematical prototyping was created to consist of three columns (base, height, initial height) that can represent almost any rectangular-based cross section by splitting it up. As a representation of separate design concept that ___ In CIV102, the MATLAB testing program paired with a  Excel input format allowed every cross-sectional design to be evaluated against all seven failure modes without rebuilding anything. Changing the design meant changing a few numbers in a spreadsheet — the analysis ran instantly. This made it possible to run more iterations in an afternoon than would have been feasible to build and test physically in weeks.',
    assessment:  'I find these types of prototypes flow into the testing process quite well, and produce the most accurate (albeit theoretical) results. This is one of the few CTMFs in which I struggle to see a wide range of situations in which it can be used, but I know that it works extremely well in spaces where mathematical prototyping is an option.',
    bestUsedWhen: 'In technical design spaces or when testing a design against a strict numerical limit (requirement).',
    evidenceImages: [
      {src: 'images/excel-annotated.jpeg', caption: 'Figure 1 - Cross-sectional iteration data showing how changes to each design parameter shifted the balance across all seven failure modes — generated by varying Excel inputs against the same analysis code'},
    ],
  },

  {
    id:          'proxy-testing',
    name:        'Proxy Testing',
    strand:      ['Represent', 'Converge'],
    ...resolveAssignment('proxy-testing'),
    explanation: 'Proxy testing is the method of using materials available to you to approximate results in a more efficient way.',
    evidence:    'Many of our designs for our Praxis II project were too complex and large-scale to have ready in time for the validation meeting, especially the \'handlebar design\'. However, the team was able to use proxy testing through a cardboard cutout of the design at approximate scale [Figure 1] to determine degrees of freedom and a CAD assembly as a simulation [Figure 2].',
    assessment:  'I believe that this tool is an excellent way to represent results without going through intense, complex testing procedures – they are easy to summarize and convey to an audience and reduces the verification process significantly without hindering quality. I do believe that planning possible proxy tests needs to be thorough to make sure that results are accurate and that the procedures taken to get there are justifiable, as I have found it easy to low-ball proxy testing and struggling to use them as a representation tool due to flimsy planning. This is a concept that I believe should be approached with effort and creativity, and if used the right way can greatly increase the efficiency of the testing process and act as solid evidence to support design claims.',
    bestUsedWhen: 'If high-fidelity prototypes are too complex and time-consuming, and if alternatives for testing are available.',
    evidenceImages: [
      {src: 'images/proxy_handlebar.jpeg', caption: 'Figure 1 - Cardboard proxy model of the handlebar design used to evaluate degrees of freedom and range of motion during the in-person validation meeting.'},
      {src: 'images/cad-sim.jpeg', caption: 'Figure 2 - CAD simulation used as a proxy to assess the mechanical feasibility and max/min screen distance of the handlebar support assembly.'},
    ],
  },


  {
    id:          'sketching',
    name:        'Sketching',
    strand:      'Represent',
    ...resolveAssignment('sketching'),
    explanation: 'Graphical prototypes, visual justification, or communication tools: concepts that are drawn out in a sketch and uses images and rough ideas to convey meaning rather than relying on a physical demonstration or purely verbal communication.',
    evidence:    'All three of my projects involved sketching in one way or another – my graphical prototype of the Praxis I air pump design [Figure 1], the various drawings of design changes that show the iteration process for CIV102 [Figure 3], and justifying several NGOs for the rescoped Accessible Filming RFP [Figures 4, 5] are all examples of how I have used sketching to convey a message effectively and clearly. The bristol board for Beta Release involves three detailed sketches of the prototypes, which was helpful since by that time we only had one low-fidelity prototype out of three to present.',
    assessment:  'I am definitely partial to this CTMF given how much I love to draw – however, there is some real utility in this strategy. It is an excellent alternative to physical prototyping, which can take significant effort, materials and time, and it serves as an easy-to-understand supplement to any presentation or pitch. I find that there is always a lot of freedom in the way you can arrange data in a way that is pleasing to the eye, and various different arrangements of data (sizing, orientation, etc.) can leave the reader with completely different messages, which is great for emphasizing importance or preference. I believe sketching as a way to convey information should not just be limited to an external audience, as it has also been useful to convey structure to my teammates. For example, in the Praxis II project we found that each team member had a very different idea of what each prototype we came up with was supposed to look like and how they would function – this made sense because words often don\'t do justice when communicating prototype ideas. Once we sketched them out, our understanding of our prototypes was a lot more integrated as ideas were more intuitive in a drawing and are easy to look back to. \n\nThis tool only does its job if the sketch is simple and easy to follow. It\'s far too easy to cram notes and sketches to fill every empty spot in the page, but if the sketch is too complex it will prove to be overwhelming rather than illuminating. I also must take this moment to remind my future that despite the helpfulness of this CTMF, that does **not** give you the liberty to spend an obscene amount of time making the sketch look visually aesthetic and flawless – there is a line between striving for better design while it actually benefits understanding and fussing over the minor details, a line that is crossed *far* too often.',
    bestUsedWhen: 'Throughout the entire process, but especially before/during team syncs, presentations and prototyping in situations where a physical model is not feasible in the time frame of the project.',
    evidenceImages: [
      {src: 'images/airpump_sketch.jpeg', caption: 'Figure 1 - Graphical prototype of air pressure pump concept, highlighting key functions and features.'},
      {src: 'images/offsetsplice_sketch.jpeg', caption: 'Figure 2 - Drawing of our final design for the matboard splice at a cross-section to convey our splicing strategy more intuitively.'},
      {src: 'images/d5_vs_d6_sketch.jpeg', caption: 'Figure 3 - Drawing as justification for final bridge design convergence'},
      {src: 'images/mobility_sketch.jpeg', caption: 'Figure 4 - Sketch as justification of GoPro mobility requirements for Jonathan'},
      {src: 'images/visual-req.jpeg', caption: 'Figure 5 - Sketch as justification of screen size versus screen distance requirement as a linear function.'},
    ],
  },


]
