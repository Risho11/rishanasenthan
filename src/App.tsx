import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect, type ComponentType } from 'react'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'
import { Position } from './pages/Position'
import { LotionPage } from './pages/projects/Lotion'
import { BridgePage } from './pages/projects/Bridge'
import { FilmPage } from './pages/projects/Film'
import { CTMFs } from './pages/CTMFs'
import { References } from './pages/References'
import { enabledProjects } from './portfolio.config'

// Map project id → page component.
// When you add a new project, add one import above and one entry here.
const pageComponents: Record<string, ComponentType> = {
  lotion: LotionPage,
  bridge: BridgePage,
  film:   FilmPage,
}

// Scroll behaviour on route change:
//   - If the URL has a hash → scroll to that element (after a brief render delay)
//   - Otherwise → scroll to top
function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      // Give the page time to render the target element
      const id = hash.slice(1)
      const attempt = (retries: number) => {
        const el = document.getElementById(id)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' })
        } else if (retries > 0) {
          setTimeout(() => attempt(retries - 1), 80)
        }
      }
      setTimeout(() => attempt(6), 60)
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    // basename must match vite.config.ts `base` so links work on GitHub Pages.
    // Change to basename="/" if you move to a custom domain or Vercel.
    <BrowserRouter basename="/rishanasenthan">
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/"          element={<Home />} />
          <Route path="/position"  element={<Position />} />
          <Route path="/projects/ctmfs" element={<CTMFs />} />
          <Route path="/references" element={<References />} />

          {/* Project routes — auto-generated from enabledProjects in portfolio.config.ts */}
          {enabledProjects.map(p => {
            const Page = pageComponents[p.id]
            return Page ? <Route key={p.id} path={p.path} element={<Page />} /> : null
          })}
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}
