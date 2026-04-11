import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import mdx from '@mdx-js/rollup'
import remarkGfm from 'remark-gfm'
import rehypeSlug from 'rehype-slug'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [
    // MDX must come before the React plugin
    {
      enforce: 'pre',
      ...mdx({
        remarkPlugins: [remarkGfm],
        // rehypeSlug auto-generates id attributes from heading text.
        // e.g. "## Comparison Matrix" → id="comparison-matrix"
        // This is what CTMFReference links and /ctmfs anchor links target.
        rehypePlugins: [rehypeSlug],
        // Enables using <Component /> syntax inside .mdx files
        // via the MDXProvider wrapper in main.tsx
        providerImportSource: '@mdx-js/react',
      }),
    },
    react(),
  ],
  // ── GitHub Pages deployment ──────────────────────────────
  // Deployed to https://risho11.github.io/rishanasenthan/
  // If you move to a custom domain or Vercel, change this to '/'.
  base: mode === 'production' ? '/rishanasenthan/' : '/',
}))
