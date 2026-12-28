import { useEffect, useState } from 'react'
import { StampBorders } from './components/StampBorders'
import { TopNav } from './components/TopNav'
import { AboutPage } from './pages/AboutPage'
import { HomePage } from './pages/HomePage'
import { WorkPage } from './pages/WorkPage'

function normalizePath(pathname) {
  if (pathname === '/work' || pathname.startsWith('/work/')) return '/work'
  if (pathname === '/about' || pathname.startsWith('/about/')) return '/about'
  return '/'
}

export function App() {
  const [currentPath, setCurrentPath] = useState(() =>
    normalizePath(window.location.pathname),
  )

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname))
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  useEffect(() => {
    const titles = {
      '/': 'Drishti Sharma — Full Stack Developer & Data Analyst',
      '/work': 'Work & GitHub Projects — Drishti Sharma',
      '/about': 'About — Drishti Sharma',
    }
    document.title = titles[currentPath] || titles['/']
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [currentPath])

  const navigate = (to) => {
    const target = normalizePath(to)
    if (target !== currentPath) {
      window.history.pushState({}, '', target)
      setCurrentPath(target)
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })
    }
  }

  return (
    <div className="relative min-h-screen w-full bg-[#1d1210] text-[#f4dfe1] overflow-x-clip">
      {/* Subtle full-page desk noise overlay */}
      <div aria-hidden="true" className="desk-noise" />

      {/* Fixed left & right vertical stamp borders */}
      <StampBorders />

      {/* Shared top navigation bar */}
      <TopNav currentPath={currentPath} navigate={navigate} />

      {/* Route views */}
      {currentPath === '/work' ? (
        <WorkPage />
      ) : currentPath === '/about' ? (
        <AboutPage />
      ) : (
        <HomePage navigate={navigate} />
      )}
    </div>
  )
}

export default App
