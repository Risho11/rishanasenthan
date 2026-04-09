import type { Config } from 'tailwindcss'

export default {
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
    './site/**/*.{ts,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // All pull from CSS custom properties in src/index.css
        // Change the variable there — updates everywhere.
        bg:       'var(--clr-bg)',
        bg2:      'var(--clr-bg2)',
        bg3:      'var(--clr-bg3)',
        bg4:      'var(--clr-bg4)',
        surface:  'var(--clr-surface)',
        surface2: 'var(--clr-surface2)',

        passion:   'var(--clr-passion)',
        purple:    'var(--clr-purple)',
        cyan:      'var(--clr-cyan)',
        amber:     'var(--clr-amber)',

        primary:  'var(--clr-text)',
        muted:    'var(--clr-text2)',
        dim:      'var(--clr-text3)',
        border:   'var(--clr-border)',
        border2:  'var(--clr-border2)',
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        body:    ['var(--font-body)', 'system-ui', 'sans-serif'],
        sans:    ['var(--font-body)', 'system-ui', 'sans-serif'],
      },
    },
  },
} satisfies Config
