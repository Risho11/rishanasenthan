import React from 'react'
import ReactDOM from 'react-dom/client'
import { MDXProvider } from '@mdx-js/react'
import App from './App'
import { mdxComponents } from './components/MDXComponents'
import './index.css'

// MDXProvider makes custom components (EvidenceCard, PositionReflection, etc.)
// available in all .mdx files without needing to import them individually.
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <MDXProvider components={mdxComponents}>
      <App />
    </MDXProvider>
  </React.StrictMode>,
)
