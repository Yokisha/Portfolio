import { MotionConfig } from 'motion/react'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Experience } from './components/Experience'
import { Projects } from './components/Projects'
import { Research } from './components/Research'
import { useSectionTransition } from './hooks/useSectionTransition'

export default function App() {
  useSectionTransition()
  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main>
        <Hero />
        <About />
        <Experience />
        <Research />
        <Projects />
        <Contact />
      </main>
    </MotionConfig>
  )
}
