import { MotionConfig } from 'motion/react'
import { lazy, Suspense, useCallback, useState } from 'react'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { useSectionTransition } from './hooks/useSectionTransition'

const ChatPopup = lazy(() => import('./components/ChatPopup'))
const Extras = lazy(() => import('./components/Extras'))
const Petals = lazy(() => import('./components/Petals'))
const Sections = lazy(() => import('./components/Sections'))

export default function App() {
  const [ready, setReady] = useState(false)
  const onReady = useCallback(() => setReady(true), [])
  useSectionTransition()

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="button fixed top-3 left-3 z-50 -translate-y-24 focus-visible:translate-y-0"
      >
        Skip to content
      </a>
      <Header ready={ready} />
      <main id="main" className="isolate">
        <Hero />
        <Suspense>
          <Sections onReady={onReady} />
        </Suspense>
        <Suspense>{ready && <Petals />}</Suspense>
      </main>
      <Suspense>{ready && <ChatPopup />}</Suspense>
      <Suspense>{ready && <Extras />}</Suspense>
    </MotionConfig>
  )
}
