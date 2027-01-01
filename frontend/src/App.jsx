import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useState } from 'react'
import { ThemeProvider } from './components/ThemeContext'
import { ErrorBoundary } from './components/ErrorBoundary'
import { Navbar } from './components/Navbar'
import HomePage from './components/HomePage'
import { Footer } from './components/Footer'
import ChatButton from './components/ChatButton'

const AboutPage = lazy(() =>
  import('./components/AboutPage.jsx').then(({ AboutPage: Page }) => ({
    default: Page,
  })),
)
const ProjectsPage = lazy(() =>
  import('./components/ProjectsPage.jsx').then(({ ProjectsPage: Page }) => ({
    default: Page,
  })),
)
const Chat = lazy(() => import('./components/Chat.jsx'))

function RouteFallback() {
  return <main id="main-content" className="min-h-screen" aria-busy="true" />
}

function NotFoundPage({ onNavigate }) {
  useEffect(() => {
    document.title = '404 — Page Not Found | Aaron Arada'
  }, [])

  return (
    <main id="main-content" className="mx-auto flex min-h-[65vh] max-w-6xl flex-col items-start justify-center gap-4 px-6 py-20">
      <p className="font-mono text-xs uppercase tracking-widest" style={{ color: 'var(--ctp-accent)' }}>
        Error 404
      </p>
      <h1 className="font-sans text-3xl font-bold" style={{ color: 'var(--ctp-text)' }}>
        Page not found
      </h1>
      <p className="max-w-md font-sans text-base" style={{ color: 'var(--ctp-subtext1)' }}>
        The route you requested does not exist on this portfolio.
      </p>
      <a
        href="/"
        onClick={(event) => {
          event.preventDefault()
          onNavigate('/')
        }}
        className="mt-2 inline-flex min-h-11 items-center rounded-lg px-4 py-2 font-sans text-sm font-semibold transition-opacity hover:opacity-85"
        style={{ background: 'var(--ctp-accent)', color: 'var(--ctp-on-accent)' }}
      >
        Return home
      </a>
    </main>
  )
}

function normalizePath(pathname) {
  const cleaned = (pathname || '/').replace(/\/+$/, '')
  return cleaned || '/'
}

function getCurrentPath() {
  return normalizePath(window.location.pathname)
}

function App() {
  const [isChatOpen, setIsChatOpen] = useState(false)
  const [hasOpenedChat, setHasOpenedChat] = useState(false)
  const [currentPath, setCurrentPath] = useState(getCurrentPath)
  const [currentHash, setCurrentHash] = useState(() => window.location.hash)

  const openChat = useCallback(() => {
    setHasOpenedChat(true)
    setIsChatOpen(true)
  }, [])

  const navigate = useCallback((href) => {
    const url = new URL(href, window.location.origin)
    const nextPath = normalizePath(url.pathname)
    const nextHash = url.hash

    if (nextPath !== getCurrentPath() || nextHash !== window.location.hash) {
      window.history.pushState({}, '', `${nextPath}${nextHash}`)
    }

    setCurrentPath(nextPath)
    setCurrentHash(nextHash)

    if (!nextHash) {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }, [])

  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentPath(getCurrentPath())
      setCurrentHash(window.location.hash)
    }

    window.addEventListener('popstate', handleLocationChange)
    window.addEventListener('hashchange', handleLocationChange)

    return () => {
      window.removeEventListener('popstate', handleLocationChange)
      window.removeEventListener('hashchange', handleLocationChange)
    }
  }, [])

  useLayoutEffect(() => {
    if (currentPath !== '/' || currentHash !== '#contact') return

    const scrollToContact = () => {
      const contact = document.getElementById('contact')
      if (!contact) return false
      contact.scrollIntoView({ block: 'start' })
      return true
    }

    if (scrollToContact()) return

    const observer = new MutationObserver(() => {
      if (scrollToContact()) observer.disconnect()
    })

    observer.observe(document.body, { childList: true, subtree: true })
    return () => observer.disconnect()
  }, [currentHash, currentPath])

  const isHomePage = currentPath === '/'
  const isAboutPage = currentPath === '/about'
  const isProjectsPage = currentPath === '/projects'

  return (
    <div className="relative">
      <div id="portfolio-content">
        <ThemeProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:px-4 focus:py-2 focus:font-mono focus:text-sm focus:font-semibold"
            style={{ background: 'var(--ctp-accent)', color: 'var(--ctp-on-accent)' }}
          >
            Skip to main content
          </a>
          <Navbar currentPath={currentPath} onNavigate={navigate} />
          <ErrorBoundary>
            {isHomePage ? (
              <HomePage onOpenChat={openChat} onNavigate={navigate} />
            ) : isAboutPage ? (
              <Suspense fallback={<RouteFallback />}>
                <AboutPage onOpenChat={openChat} onNavigate={navigate} />
              </Suspense>
            ) : isProjectsPage ? (
              <Suspense fallback={<RouteFallback />}>
                <ProjectsPage onOpenChat={openChat} />
              </Suspense>
            ) : (
              <NotFoundPage onNavigate={navigate} />
            )}
          </ErrorBoundary>
          {hasOpenedChat ? (
            <ErrorBoundary fallback={null}>
              <Suspense fallback={null}>
                <Chat isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
              </Suspense>
            </ErrorBoundary>
          ) : null}
          {!isChatOpen ? <ChatButton onClick={openChat} /> : null}
          <Footer />
        </ThemeProvider>
      </div>
    </div>
  )
}

export default App
