import type { Config } from 'tailwindcss'

// ─────────────────────────────────────────────────────────────────────────────
// All colors here pull from CSS custom properties defined in src/index.css.
// To change a color site-wide, update the variable in index.css — not here.
// ─────────────────────────────────────────────────────────────────────────────
export default {
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
    './content/**/*.mdx',
  ],
  theme: {
    extend: {
      colors: {
        // ── Backgrounds ─────────────────────────────────────
        canvas:  'var(--clr-bg)',       // bg-canvas   : main warm off-white
        void:    'var(--clr-bg-dark)',  // bg-void     : deep navy (hero / dark sections)
        surface: 'var(--clr-surface)', // bg-surface  : card / section surface

        // ── Accent pair ─────────────────────────────────────
        passion:   'var(--clr-passion)',   // warm terracotta
        structure: 'var(--clr-structure)', // rich indigo
        bridge:    'var(--clr-bridge)',    // muted purple

        // ── Text ────────────────────────────────────────────
        ink:   'var(--clr-ink)',   // near-black
        paper: 'var(--clr-paper)',// light (on dark backgrounds)
        muted: 'var(--clr-muted)',// secondary / captions

        // ── Borders ─────────────────────────────────────────
        edge:    'var(--clr-border)',
        'edge-dk': 'var(--clr-border-dk)',
      },
      fontFamily: {
        // font-display → Fraunces  (change --font-display in index.css)
        display: ['var(--font-display)', 'Georgia', 'serif'],
        // font-body    → DM Sans   (change --font-body in index.css)
        body:    ['var(--font-body)', 'system-ui', 'sans-serif'],
        sans:    ['var(--font-body)', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        sm: 'var(--r-sm)',
        md: 'var(--r-md)',
        lg: 'var(--r-lg)',
      },
      maxWidth: {
        prose: '68ch',
      },
    },
  },
} satisfies Config
