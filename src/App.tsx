import { lazy, Suspense, useEffect } from 'react'
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { Home } from '@/pages/Home'
import { SiteThemeProvider } from '@/theme'

// review-2026-12-10: code-split documentation and FAQ routes so the landing page
// does not eagerly bundle every docs route into the initial entry chunk.
const DocsLayout = lazy(() => import('@/pages/docs/DocsLayout').then((m) => ({ default: m.DocsLayout })))
const Quickstart = lazy(() => import('@/pages/docs/Quickstart').then((m) => ({ default: m.Quickstart })))
const AgentGuide = lazy(() => import('@/pages/docs/AgentGuide').then((m) => ({ default: m.AgentGuide })))
const ConfigRef = lazy(() => import('@/pages/docs/ConfigRef').then((m) => ({ default: m.ConfigRef })))
const Maintenance = lazy(() => import('@/pages/docs/Maintenance').then((m) => ({ default: m.Maintenance })))
const Faq = lazy(() => import('@/pages/Faq').then((m) => ({ default: m.Faq })))

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function RouteFallback() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-24 text-center text-sm text-muted">
      加载中…
    </div>
  )
}

export function App() {
  return (
    <SiteThemeProvider>
      <HashRouter>
        <ScrollToTop />
        <div className="relative flex min-h-screen flex-col bg-bg text-fg">
          <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
            <div className="ws-backdrop-grid absolute inset-0" />
            <div className="ws-backdrop-glow absolute inset-0" />
          </div>
          <Navbar />
          <main className="flex-1">
            <Suspense fallback={<RouteFallback />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/docs" element={<DocsLayout />}>
                  <Route index element={<Navigate to="/docs/quickstart" replace />} />
                  <Route path="quickstart" element={<Quickstart />} />
                  <Route path="agent" element={<AgentGuide />} />
                  <Route path="config" element={<ConfigRef />} />
                  <Route path="maintenance" element={<Maintenance />} />
                </Route>
                <Route path="/faq" element={<Faq />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
        </div>
      </HashRouter>
    </SiteThemeProvider>
  )
}
