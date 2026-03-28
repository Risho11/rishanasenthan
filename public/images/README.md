# Images

Drop your project images here. They are served at the site root at build time.

## How to reference in MDX

```jsx
<EvidenceCard label="Figure 1 — Prototype sketch" caption="Lotion dispenser, October 2025">
  <img
    src="/rishanasenthan/images/lotion-sketch.jpg"
    alt="Hand-drawn sketch of the lotion dispenser prototype"
    className="w-full rounded"
  />
</EvidenceCard>
```

## Path prefix

All image paths must start with `/rishanasenthan/` because that is the Vite `base`
config required for GitHub Pages. If you move to a custom domain, update `base`
in `vite.config.ts` to `'/'` and drop the `/rishanasenthan/` prefix from image paths.

## Naming convention (suggestion)

  lotion-sketch-01.jpg
  lotion-prototype.jpg
  bridge-design.jpg
  bridge-test.jpg
  film-stakeholder-map.jpg
  film-scope-diagram.jpg
