import { MotionConfig } from 'motion/react'
import { lazy, Suspense, useCallback, useState } from 'react'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { useSectionTransition } from './hooks/useSectionTransition'

const Sections = lazy(() => import('./components/Sections'))

export default function App() {
  const [ready, setReady] = useState(false)
  const onReady = useCallback(() => setReady(true), [])
  useSectionTransition()

  return (
    <MotionConfig reducedMotion="user">
      <Header ready={ready} />
      <main id="main">
        <Hero />
        <Suspense>
          <Sections onReady={onReady} />
        </Suspense>
      </main>
    </MotionConfig>
  )
}
