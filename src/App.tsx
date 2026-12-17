import { MotionConfig } from 'motion/react'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'
import { RetinaStudy } from './components/RetinaStudy'
import { TissueStudy } from './components/TissueStudy'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main>
        <Hero />
        <About />
        <div id="research">
          <RetinaStudy />
          <TissueStudy />
        </div>
        <Projects />
        <Experience />
        <Contact />
      </main>
    </MotionConfig>
  )
}
