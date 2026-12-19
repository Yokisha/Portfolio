import * as Dialog from '@radix-ui/react-dialog'
import { Shuffle } from 'lucide-react'
import { motion } from 'motion/react'
import { lazy, useEffect, useRef, useState } from 'react'
import { groups, projects, type ProjectId } from '../data/content'
import { goTo } from '../lib/goTo'
import { closeProject, openProject, useLinkedProject } from '../lib/projectLink'
import { ExternalLink } from './ExternalLink'
import { Picture } from './Picture'
import { Facts, ProjectDetails } from './ProjectDetails'
import { Reveal } from './Reveal'
import { WhenNear } from './WhenNear'

const TrafficToy = lazy(() => import('./TrafficToy').then((module) => ({ default: module.TrafficToy })))

function Actions({ id }: { id: ProjectId }) {
  return (
    <div className="mt-2 flex flex-wrap gap-x-6">
      <button type="button" onClick={() => openProject(id)} className="link min-h-11 font-medium" aria-label={`Details of ${projects[id].name}`}>
        Details
      </button>
      <ExternalLink href={projects[id].url}>GitHub</ExternalLink>
      {id === 'chatbot' && (
        <a href="#chat" className="link inline-flex min-h-11 items-center font-medium">
          Chat with it
        </a>
      )}
    </div>
  )
}

function Lead({ id, flip }: { id: ProjectId; flip: boolean }) {
  const project = projects[id]
  return (
    <div id={`card-${id}`} className="project grid grid-cols-[minmax(0,1fr)] items-center gap-8 lg:grid-cols-12">
      <Reveal from={flip ? 'right' : 'left'} className={`group lg:col-span-7 ${flip ? 'lg:order-last' : ''}`}>
        <Picture id={id} className={id === 'ovarhythm' ? 'aspect-[4/3]' : 'aspect-[16/10]'} />
        {id === 'traffic' && (
          <WhenNear className="mt-5 min-h-60">
            <TrafficToy compact />
          </WhenNear>
        )}
      </Reveal>
      <Reveal from={flip ? 'left' : 'right'} delay={0.1} className={`lg:col-span-5 ${flip ? 'lg:pr-6' : 'lg:pl-6'}`}>
        <h4 className="title">{project.name}</h4>
        <p className="mt-3 mb-6 text-lg">{project.summary}</p>
        <Facts project={project} />
        <Actions id={id} />
      </Reveal>
    </div>
  )
}

function Card({ id, delay }: { id: ProjectId; delay: number }) {
  const project = projects[id]
  return (
    <Reveal as="li" delay={delay}>
      <div id={`card-${id}`} className="project flex flex-col">
        <button type="button" tabIndex={-1} aria-hidden onClick={() => openProject(id)} className="group block w-full text-left">
          <Picture id={id} className="aspect-[16/10]" />
        </button>
        <h4 className="title mt-5 text-[1.4rem]">{project.name}</h4>
        <p className="mt-2">{project.summary}</p>
        <p className="mt-2 text-[15px] text-soft">{project.tools}</p>
        <Actions id={id} />
      </div>
    </Reveal>
  )
}

function Row({ id }: { id: ProjectId }) {
  const project = projects[id]
  return (
    <Reveal as="li" className="border-t border-ink/20 py-7">
      <div id={`card-${id}`} className="project grid grid-cols-[minmax(0,1fr)] gap-x-8 md:grid-cols-12">
        <h4 className="title text-[1.4rem] md:col-span-4">{project.name}</h4>
        <div className="mt-2 md:col-span-8 md:mt-0">
          <p className="max-w-[60ch]">{project.summary}</p>
          <p className="mt-2 text-[15px] text-soft">{project.tools}</p>
          <Actions id={id} />
        </div>
      </div>
    </Reveal>
  )
}

const all = Object.keys(projects) as ProjectId[]

function surprise(current?: ProjectId) {
  const others = all.filter((id) => id !== current)
  openProject(others[Math.floor(Math.random() * others.length)], true)
}

function pulse(id: ProjectId) {
  const card = document.getElementById(`card-${id}`)!
  goTo(`#card-${id}`, 'smooth')
  card.classList.add('pulse')
  setTimeout(() => card.classList.remove('pulse'), 2400)
}

function Surprise() {
  return (
    <motion.button
      type="button"
      whileHover="hover"
      whileTap={{ scale: 0.95 }}
      onClick={() => surprise()}
      className="button-outline gap-2.5"
    >
      <motion.span variants={{ hover: { rotate: 180 } }} transition={{ type: 'spring', stiffness: 260, damping: 14 }}>
        <Shuffle aria-hidden size={18} />
      </motion.span>
      Surprise me
    </motion.button>
  )
}

function LinkedDetails() {
  const id = useLinkedProject()
  const [shown, setShown] = useState<ProjectId | null>(id)
  const [surprised, setSurprised] = useState(() => Boolean(history.state?.surprise))
  const [previous, setPrevious] = useState(id)
  const opener = useRef<HTMLElement | null>(null)
  if (id !== previous) {
    setPrevious(id)
    if (id) {
      setShown(id)
      setSurprised(Boolean(history.state?.surprise))
    }
  }

  useEffect(() => {
    const remember = (event: MouseEvent) => {
      const button = (event.target as Element).closest('button')
      if (button && !button.closest('[role=dialog]')) opener.current = button
    }
    document.addEventListener('click', remember, true)
    return () => document.removeEventListener('click', remember, true)
  }, [])

  if (!shown) return null
  return (
    <Dialog.Root open={id !== null} onOpenChange={(open) => !open && closeProject()}>
      <ProjectDetails
        key={shown}
        project={projects[shown]}
        onNext={surprised ? () => surprise(shown) : undefined}
        onCloseAutoFocus={(event) => {
          event.preventDefault()
          if (id) return
          if (surprised) setTimeout(() => pulse(shown))
          else opener.current?.focus({ preventScroll: true })
        }}
      />
    </Dialog.Root>
  )
}

export function Projects() {
  return (
    <section id="projects" className="flow section [--from:var(--lavender)] [--to:var(--page)]">
      <div className="shell">
        <Reveal className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
          <h2 className="rule">Projects</h2>
          <Surprise />
        </Reveal>
        {groups.map(({ title, intro, leads, cards, rows }) => (
          <div key={title} className="mt-14 first-of-type:mt-10 md:mt-28">
            <Reveal className="mb-8 md:mb-10">
              <h3 className="title text-[clamp(1.7rem,3vw,2.25rem)]">{title}</h3>
              <p className="mt-2 text-soft">{intro}</p>
            </Reveal>
            <div className="space-y-16 md:space-y-24">
              {leads.map((id) => (
                <Lead key={id} id={id} flip={id === 'pagefinder'} />
              ))}
            </div>
            {cards.length > 0 && (
              <ul className="mt-16 grid grid-cols-[minmax(0,1fr)] gap-x-8 gap-y-12 md:grid-cols-2">
                {cards.map((id, position) => (
                  <Card key={id} id={id} delay={(position % 2) * 0.1} />
                ))}
              </ul>
            )}
            {rows.length > 0 && (
              <ul>
                {rows.map((id) => (
                  <Row key={id} id={id} />
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
      <LinkedDetails />
    </section>
  )
}
