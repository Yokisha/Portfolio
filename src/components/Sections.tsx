import { useEffect } from 'react'
import { About } from './About'
import { Chat } from './Chat'
import { Contact } from './Contact'
import { Experience } from './Experience'
import { Projects } from './Projects'
import { Research } from './Research'

export default function Sections({ onReady }: { onReady: () => void }) {
  useEffect(() => {
    onReady()
    const target = document.getElementById(location.hash.slice(1))
    if (target) document.fonts.ready.then(() => target.scrollIntoView({ behavior: 'instant' }))
  }, [onReady])

  return (
    <>
      <About />
      <Experience />
      <Research />
      <Projects />
      <Chat />
      <Contact />
    </>
  )
}
