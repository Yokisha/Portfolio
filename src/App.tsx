import { MotionConfig } from 'motion/react'
import { lazy, Suspense, useCallback, useState } from 'react'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { useSectionTransition } from './hooks/useSectionTransition'

const Extras = lazy(() => import('./components/Extras'))
const Flowers = lazy(() => import('./components/Flowers'))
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
      <main id="main">
        <Hero>
          <Suspense>{ready && <Flowers />}</Suspense>
        </Hero>
        <Suspense>
          <Sections onReady={onReady} />
        </Suspense>
      </main>
      <Suspense>{ready && <Extras />}</Suspense>
    </MotionConfig>
  )
}
