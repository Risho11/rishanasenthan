# Portfolio editing guide

## File map — where things live

Everything you edit to update the portfolio lives in the `site/` folder.
`src/` is the rendering engine — you don't need to touch it for content changes.

| What you want to edit | File to open |
|---|---|
| Project titles, descriptions, order | [`site/portfolio.config.ts`](portfolio.config.ts) → `PROJECTS` section |
| Toggle CTMF hyperlinks on/off | [`site/portfolio.config.ts`](portfolio.config.ts) → `CTMF_LINKS_ENABLED` |
| Home page tagline, position teaser text | [`site/portfolio.config.ts`](portfolio.config.ts) → `SITE TEXT` section |
| Nav height, carousel card size | [`site/portfolio.config.ts`](portfolio.config.ts) → `LAYOUT` section |
| Project prose — sections, paragraphs, figures | [`site/projects/<project>.mdx`](projects/) |
| CTMF explanations, evidence text, assessment | [`site/ctmfs.ts`](ctmfs.ts) |
| CTMF evidence images | [`site/ctmfs.ts`](ctmfs.ts) → `evidenceImages` (images go in `public/images/`) |
| CTMF project assignments | [`site/ctmf-assignments.ts`](ctmf-assignments.ts) |
| Strand colours and descriptions | [`site/strands.ts`](strands.ts) |
| References | [`site/references.mdx`](references.mdx) |
| CTMF visual assignment map | [`site/ctmf-map.md`](ctmf-map.md) |
| Developer control panel | Visit `/studio` in the browser |

---

## Turn CTMF links off (e.g. for PDF export)

Open `site/portfolio.config.ts` and change:

```ts
export const CTMF_LINKS_ENABLED = true
```
to:
```ts
export const CTMF_LINKS_ENABLED = false
```

Every `<CTMFReference>` inline chip becomes plain text. Flip back to `true` when done.

---

## Disable a project (hide from nav + home, remove route)

In `site/portfolio.config.ts`, find the project entry and set `enabled: false`:

```ts
{
  id:      'bridge',
  enabled: false,   // ← one line
  ...
}
```

The project disappears from the nav dropdown, the home cards grid, and routing.
The MDX file is untouched — flip back to `true` to restore it instantly.

---

## Add a new project (2 steps)

### Step 1 — Create the MDX content file

Copy an existing file as a template:

```
site/projects/lotion.mdx  →  site/projects/myproject.mdx
```

Edit the sections, swap in your `<EvidenceCard>` and `<CTMFReference>` components.

### Step 2 — Add the entry to portfolio.config.ts

In `site/portfolio.config.ts`, uncomment the template at the bottom and fill in:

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

### Step 3 — Done

`npm run dev` — your project now appears in the nav, home cards, and has a live route.
No changes to `src/` are needed.

---

## Add a CTMF

Open `site/ctmfs.ts` and add an entry to the `ctmfs` array (in the correct strand section):

```ts
{
  id:          'my-ctmf',         // lowercase-hyphenated, must be unique
  name:        'My CTMF Name',
  strand:      'Frame',           // 'Frame' | 'Diverge' | 'Converge' | 'Represent'
  ...resolveAssignment('my-ctmf'),
  explanation: 'What this tool is and how it works.',
  evidence:    'Specific evidence of how you used it.',
  assessment:  'When it works, when it does not, what you learned.',
  bestUsedWhen: 'Guidance for your future self.',
  // Optional — images that illuminate the tool:
  evidenceImages: [
    { src: '/images/my-figure.jpg', caption: 'Figure caption.' },
  ],
},
```

Then add its assignment in `site/ctmf-assignments.ts`:

```ts
'my-ctmf': { primary: 'lotion', all: ['lotion'] },
```

To reference it inline in a project MDX file:

```mdx
<CTMFReference id="my-ctmf" name="My CTMF Name" strand="Frame" />
```

To add it to a project's footer chip strip, add `{ id: 'my-ctmf', name: 'My CTMF Name' }` to the `ctmfIds` array in `site/portfolio.config.ts`.

---

## Reassign a CTMF to a different project

See [`site/ctmf-map.md`](ctmf-map.md) for the full assignment map and step-by-step instructions.

Short version:
1. Change the assignment in `site/ctmf-assignments.ts`
2. Remove `<CTMFReference>` from the old project MDX
3. Add `<CTMFReference>` in the new project MDX

---

## Add a one-pager to a project

Each project page can display your double-sided one-pager (front + back) prominently
between the hero header and the project prose.

### Step 1 — Prepare images

Export your one-pager as two separate images (one per side), ideally at least 1200px
wide. Place them in `public/images/`:

```
public/images/lotion-onepager-front.jpg
public/images/lotion-onepager-back.jpg
```

### Step 2 — Uncomment the onePager block

In `site/portfolio.config.ts`, find the project entry and uncomment the `onePager`
block, then fill in the image paths:

```ts
onePager: {
  front: '/images/lotion-onepager-front.jpg',
  back:  '/images/lotion-onepager-back.jpg',
  altFront: 'Lotion Dispensing System one-pager, front side',  // optional
  altBack:  'Lotion Dispensing System one-pager, back side',   // optional
},
```

### Step 3 — Done

The one-pager section appears automatically. Re-comment the block to hide it.

---

## Add multiple evidence images to a CTMF

Each CTMF card can display multiple evidence images in a mini carousel:

```ts
{
  id: 'my-ctmf',
  // ...other fields...
  evidenceImages: [
    { src: '/images/figure-1.jpg', caption: 'Caption for first image.' },
    { src: '/images/figure-2.jpg', caption: 'Caption for second image.' },
  ],
},
```

- **1 image** → displays as before, no arrows shown
- **2+ images** → ← → arrows appear, with an `n/total` counter

---

## Add images to project pages

Put image files in `public/images/`. Then in the MDX file (`site/projects/<id>.mdx`):

```mdx
<EvidenceCard label="Figure 1 — Title" caption="Caption describing what the reader sees.">
  <img src="/images/myimage.jpg" alt="Description" className="w-full rounded" />
</EvidenceCard>
```

---

## Remove or rename a page from the nav

The nav links are all driven by `enabledProjects` from config, except Position, CTMFs, and References. To hide those:

- **Position / CTMFs / References** — comment out the relevant `<NavLink>` lines in `src/components/Nav.tsx`.

---

## Developer control panel

Visit `/studio` in the browser to see a live dashboard that shows:
- All projects (enabled/disabled status, CTMF count)
- CTMF assignment map by strand
- Live layout config values
- A file map reference for every file in `site/`

This page is not linked in the nav — access it by URL during development.

---

## Post-course transformation guide

When ESC102 is over and you want to keep this as a general engineering portfolio:

### 1. Remove course branding

- `site/portfolio.config.ts` → change `siteText.eyebrow` from `'ESC102 — Engineering Design Portfolio · 2026'` to whatever you want (or empty string `''`).
- `src/pages/Home.tsx` → find `'Design projects — 2025–2026'` and update the year range.

### 2. Add future projects

Follow the 2-step process above. There is no limit on the number of projects.

### 3. Remove ESC102-specific sections

- The "CTMFs" page is specific to this course. When it's no longer relevant, you can remove the nav link in `src/components/Nav.tsx` and the route in `src/App.tsx`. Or repurpose it as a "Methods" or "Toolkit" page.
- The `<PositionReflection>` and `<CTMFReference>` MDX components will still render fine even if the CTMFs page is gone — they'll just link to a 404. Set `CTMF_LINKS_ENABLED = false` to prevent that.

### 4. Deploy on a custom domain

If you deploy to Vercel or Netlify:
- Open `src/App.tsx` and change `basename="/rishanasenthan"` to `basename="/"`.
- In `vite.config.ts`, remove or change the `base` setting to `'/'`.

### 5. Iterate on the design

The colour system is in `src/index.css` (CSS custom properties under `:root`). The fonts are loaded in `index.html`. Both are straightforward to update without touching any component files.
