import { lazy, useEffect } from 'react'
import { About } from './About'
import { Contact } from './Contact'
import { Experience } from './Experience'
import { Projects } from './Projects'
import { Research } from './Research'
import { Reveal } from './Reveal'
import { WhenNear } from './WhenNear'

const PokharaScene = lazy(() => import('./PokharaScene').then((module) => ({ default: module.PokharaScene })))
const PhotoPuzzle = lazy(() => import('./PhotoPuzzle').then((module) => ({ default: module.PhotoPuzzle })))

export default function Sections({ onReady }: { onReady: () => void }) {
  useEffect(() => {
    onReady()
    const target = document.getElementById(location.hash.slice(1))
    if (target) document.fonts.ready.then(() => target.scrollIntoView({ behavior: 'instant' }))
  }, [onReady])

  return (
    <>
      <About />
      <section id="pokhara" className="bg-mint pt-6 pb-10">
        <Reveal className="shell pb-10">
          <h2>Pokhara, for a minute</h2>
          <p className="mt-5 max-w-[60ch] text-pretty">Drag across the sky to change the hour. Touch the lake to disturb it.</p>
        </Reveal>
        <WhenNear className="min-h-[calc(clamp(24rem,46vw,40rem)+4rem)]">
          <PokharaScene />
        </WhenNear>
      </section>
      <Experience />
      <Research />
      <Projects />
      <section id="break" className="section">
        <WhenNear className="shell min-h-[46rem] md:min-h-[30rem]">
          <PhotoPuzzle />
        </WhenNear>
      </section>
      <Contact />
    </>
  )
}
