# CTMF Assignment Map

Visual index of all CTMF → project assignments. Use this as a reference when
reorganizing CTMFs. The source of truth is `site/ctmf-assignments.ts`.

---

## How to reassign a CTMF

**Step 1 — Edit [`site/ctmf-assignments.ts`](ctmf-assignments.ts)**

Change the `primary` and/or `all` values for the CTMF id you are moving.
This updates the project labels and "← Back to" link on the CTMF card automatically.

```ts
// Example: move 'scamper' from Lotion to Film
'scamper': { primary: 'film', all: ['film'] },
```

**Step 2 — Update the old project's MDX**

Remove the `<CTMFReference id="scamper" ... />` line (and its surrounding narrative)
from [`site/projects/lotion.mdx`](projects/lotion.mdx).

**Step 3 — Update the new project's MDX**

Add a `<CTMFReference id="scamper" name="SCAMPER" strand="Diverge" />` line
in the relevant section of [`site/projects/film.mdx`](projects/film.mdx).

> The card content (explanation, evidence, assessment) stays in
> [`site/ctmfs.ts`](ctmfs.ts) and does not need to change.

---

## Current assignments

### Frame

| CTMF | Primary project | All projects | MDX location |
|------|-----------------|--------------|--------------|
| `perspective-taking-scoping` — Perspective Taking & Scoping | Lotion | Lotion | [lotion.mdx](projects/lotion.mdx) |
| `requirements` — Requirements | Lotion | Lotion, Bridge | [lotion.mdx](projects/lotion.mdx), [bridge.mdx](projects/bridge.mdx) |
| `freewriting` — Freewriting | Film | Film | [film.mdx](projects/film.mdx) |
| `reference-design` — Reference Design | Bridge | Bridge | [bridge.mdx](projects/bridge.mdx) |

### Diverge

| CTMF | Primary project | All projects | MDX location |
|------|-----------------|--------------|--------------|
| `scamper` — SCAMPER | Lotion | Lotion | [lotion.mdx](projects/lotion.mdx) |
| `challenge-assumptions` — Challenging Assumptions | Film | Film | [film.mdx](projects/film.mdx) |

### Converge

| CTMF | Primary project | All projects | MDX location |
|------|-----------------|--------------|--------------|
| `pairwise-comparison` — Adversarial Pairwise Comparison | Lotion | Lotion | [lotion.mdx](projects/lotion.mdx) |
| `measurement-matrix` — Measurement Matrix & Pugh Chart | Lotion | Lotion | [lotion.mdx](projects/lotion.mdx) |
| `triz` — TRIZ | Bridge | Bridge | [bridge.mdx](projects/bridge.mdx) |
| `morph-chart` — Morph Chart | Film | Film | [film.mdx](projects/film.mdx) |

### Represent

| CTMF | Primary project | All projects | MDX location |
|------|-----------------|--------------|--------------|
| `externalization` — Externalization | Film | Film | [film.mdx](projects/film.mdx) |
| `testing-protocol` — Testing Protocol | Bridge | Bridge | [bridge.mdx](projects/bridge.mdx) |

---

## Project totals

| Project | CTMFs |
|---------|-------|
| Lotion Dispensing System | perspective-taking-scoping, requirements, scamper, pairwise-comparison, measurement-matrix |
| CIV102 Bridge Design | requirements, reference-design, triz, testing-protocol |
| Filmography Enabler | freewriting, challenge-assumptions, morph-chart, externalization |

---

## Adding a new CTMF

1. Add the content entry to [`site/ctmfs.ts`](ctmfs.ts)
2. Add the assignment to [`site/ctmf-assignments.ts`](ctmf-assignments.ts)
3. Add a `<CTMFReference>` in the relevant project MDX file in [`site/projects/`](projects/)
4. Update the tables in this file
