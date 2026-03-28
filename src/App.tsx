import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'
import { Position } from './pages/Position'
import { LotionPage } from './pages/projects/Lotion'
import { BridgePage } from './pages/projects/Bridge'
import { FilmPage } from './pages/projects/Film'
import { CTMFs } from './pages/CTMFs'
import { References } from './pages/References'

// Scroll to top on every route change
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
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
          <Route path="/"                  element={<Home />} />
          <Route path="/position"          element={<Position />} />
          <Route path="/projects/lotion"   element={<LotionPage />} />
          <Route path="/projects/bridge"   element={<BridgePage />} />
          <Route path="/projects/film"     element={<FilmPage />} />
          <Route path="/ctmfs"             element={<CTMFs />} />
          <Route path="/references"        element={<References />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}
