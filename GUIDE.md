# Portfolio editing guide

## Where everything lives

| What you want to edit | File to open |
|---|---|
| Project titles, descriptions, CTMFs on a project | `src/portfolio.config.ts` |
| Toggle CTMF hyperlinks on/off | `src/portfolio.config.ts` → `CTMF_LINKS_ENABLED` |
| Home page tagline, position teaser text | `src/portfolio.config.ts` → `siteText` |
| Project prose — sections, paragraphs, figures | `content/projects/<project>.mdx` |
| CTMF explanations, evidence text, assessment | `src/data/ctmfs.ts` |
| CTMF evidence images | `src/data/ctmfs.ts` → `evidenceImages` (images go in `public/images/`) |
| Position page text — passion, structure, evolution | `src/pages/Position.tsx` |
| CTMFs page intro paragraph | `src/pages/CTMFs.tsx` (search for `[Intro —`) |
| References | `content/references.mdx` |

---

## Turn CTMF links off (e.g. for PDF export)

Open `src/portfolio.config.ts` and change:

```ts
export const CTMF_LINKS_ENABLED = true
```
to:
```ts
export const CTMF_LINKS_ENABLED = false
```

Every `<CTMFReference>` inline chip and every CTMF chip in the project footer strip becomes plain text. Flip back to `true` when done.

---

## Disable a project (hide from nav + home, remove route)

In `src/portfolio.config.ts`, find the project entry and set `enabled: false`:

```ts
{
  id:      'bridge',
  enabled: false,   // ← one line
  ...
}
```

The project disappears from the nav dropdown, the home cards grid, and routing. The MDX file and page component are untouched — flip back to `true` to restore it instantly.

---

## Add a new project (5 steps)

### Step 1 — Create the MDX content file

Copy an existing file as a template:

```
content/projects/lotion.mdx  →  content/projects/myproject.mdx
```

Edit the sections, swap in your `<EvidenceCard>` and `<CTMFReference>` components.

### Step 2 — Create the page component

Create `src/pages/projects/MyProject.tsx`:

```tsx
import { ProjectLayout } from '../../components/ProjectLayout'
import { projects } from '../../portfolio.config'
import MyContent from '../../../content/projects/myproject.mdx'

const config = projects.find(p => p.id === 'myproject')!

export function MyProjectPage() {
  return (
    <ProjectLayout meta={config}>
      <MyContent />
    </ProjectLayout>
  )
}
```

### Step 3 — Add the entry to portfolio.config.ts

In `src/portfolio.config.ts`, add to the `projects` array:

```ts
{
  id:          'myproject',
  enabled:     true,
  path:        '/projects/myproject',
  title:       'My Project Title',
  subtitle:    'Course · Category',
  description: 'Short description shown on the home card.',
  accentColor: 'purple',          // 'passion' | 'purple' | 'cyan'
  oneLiner:    'Hero subtitle shown at top of project page.',
  ctmfIds: [
    { id: 'some-ctmf-id', name: 'CTMF Name' },
  ],
},
```

### Step 4 — Register the route in App.tsx

Open `src/App.tsx`. Add one import:

```tsx
import { MyProjectPage } from './pages/projects/MyProject'
```

Add one entry to `pageComponents`:

```tsx
const pageComponents: Record<string, ComponentType> = {
  lotion:    LotionPage,
  bridge:    BridgePage,
  film:      FilmPage,
  myproject: MyProjectPage,   // ← add this line
}
```

### Step 5 — Done

`npm run dev` — your project now appears in the nav, home cards, and has a live route.

---

## Add a CTMF

Open `src/data/ctmfs.ts` and add an entry to the `ctmfs` array. Match the strand to where it belongs in the FDCR process:

```ts
{
  id:          'my-ctmf',         // lowercase-hyphenated, must be unique
  name:        'My CTMF Name',
  strand:      'Frame',           // 'Frame' | 'Diverge' | 'Converge' | 'Represent'
  projects:    ['Project Name'],
  explanation: 'What this tool is and how it works.',
  evidence:    'Specific evidence of how you used it.',
  assessment:  'When it works, when it does not, what you learned.',
  bestUsedWhen: 'Guidance for your future self.',
  // Optional — images that illuminate the tool itself (not project photos):
  evidenceImages: [
    { src: '/images/my-figure.jpg', caption: 'Figure caption.' },
  ],
},
```

To reference it inline in a project MDX file:

```mdx
<CTMFReference id="my-ctmf" name="My CTMF Name" strand="Frame" />
```

To add it to a project's footer chip strip, add `{ id: 'my-ctmf', name: 'My CTMF Name' }` to the `ctmfIds` array in `portfolio.config.ts`.

---

## Add images to projects

Put image files in `public/images/`. Then in the MDX file:

```mdx
<EvidenceCard label="Figure 1 — Title" caption="Caption describing what the reader is looking at.">
  <img src="/images/myimage.jpg" alt="Description" className="w-full rounded" />
</EvidenceCard>
```

---

## Remove or rename a page from the nav

The nav links are all driven by `enabledProjects` from config, except Position, CTMFs, and References. To hide those:

- **Position / CTMFs / References** — comment out or delete the relevant `<NavLink>` lines in `src/components/Nav.tsx`.

---

## Post-course transformation guide

When ESC102 is over and you want to keep this as a general engineering portfolio:

### 1. Remove course branding

- `src/portfolio.config.ts` → change `siteText.eyebrow` from `'ESC102 — Engineering Design Portfolio · 2026'` to whatever you want (or empty string `''`).
- `src/pages/Home.tsx` → find `'Design projects — 2025–2026'` and update the year range.

### 2. Add future projects

Follow the 5-step process above. There is no limit on the number of projects.

### 3. Remove ESC102-specific sections

- The "CTMFs" page is specific to this course. When it's no longer relevant, you can remove the nav link in `Nav.tsx` and the route in `App.tsx`. Or repurpose it as a "Methods" or "Toolkit" page by renaming.
- The `<PositionReflection>` and `<CTMFReference>` MDX components will still render fine even if the CTMFs page is gone — they'll just link to a 404. Set `CTMF_LINKS_ENABLED = false` to prevent that.

### 4. Deploy on a custom domain

If you deploy to Vercel or Netlify:
- Open `src/App.tsx` and change `basename="/rishanasenthan"` to `basename="/"`.
- In `vite.config.ts`, remove or change the `base` setting to `'/'`.

If you stay on GitHub Pages at a custom domain (via CNAME):
- Same change to `basename="/"` and `base: '/'`.

### 5. Iterate on the design

The colour system is in `src/index.css` (CSS custom properties under `:root`). The fonts are loaded in `index.html`. Both are straightforward to update without touching any component files.
