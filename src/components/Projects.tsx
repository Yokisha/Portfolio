import * as Dialog from '@radix-ui/react-dialog'
import { Shuffle } from 'lucide-react'
import { motion } from 'motion/react'
import { lazy, useState } from 'react'
import { groups, projects, type ProjectId } from '../data/content'
import { ExternalLink } from './ExternalLink'
import { Picture } from './Picture'
import { Facts, ProjectDetails } from './ProjectDetails'
import { Reveal } from './Reveal'
import { WhenNear } from './WhenNear'

const TrafficToy = lazy(() => import('./TrafficToy').then((module) => ({ default: module.TrafficToy })))

function Actions({ id }: { id: ProjectId }) {
  return (
    <div className="mt-2 flex flex-wrap gap-x-6">
      <Dialog.Trigger className="link min-h-11 font-medium" aria-label={`Details of ${projects[id].name}`}>
        Details
      </Dialog.Trigger>
      <ExternalLink href={projects[id].url}>GitHub</ExternalLink>
    </div>
  )
}

function Lead({ id, flip }: { id: ProjectId; flip: boolean }) {
  const project = projects[id]
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-8 lg:grid-cols-12">
      <Reveal className={`group lg:col-span-7 ${flip ? 'lg:order-last' : ''}`}>
        <Picture id={id} className={id === 'ovarhythm' ? 'aspect-[4/3]' : 'aspect-[16/10]'} />
        {id === 'traffic' && (
          <WhenNear className="mt-5 min-h-60">
            <TrafficToy compact />
          </WhenNear>
        )}
      </Reveal>
      <Reveal delay={0.1} className={`lg:col-span-5 ${flip ? 'lg:pr-6' : 'lg:pl-6'}`}>
        <h4 className="title">{project.name}</h4>
        <p className="mt-3 mb-6 text-lg">{project.summary}</p>
        <Facts project={project} />
        <div className="mt-4">
          <ExternalLink href={project.url}>GitHub</ExternalLink>
        </div>
      </Reveal>
    </div>
  )
}

function Card({ id, delay }: { id: ProjectId; delay: number }) {
  const project = projects[id]
  return (
    <Reveal as="li" delay={delay} className="flex flex-col">
      <Dialog.Root>
        <Dialog.Trigger tabIndex={-1} aria-hidden className="group block w-full text-left">
          <Picture id={id} className="aspect-[16/10]" />
        </Dialog.Trigger>
        <h4 className="title mt-5 text-[1.4rem]">{project.name}</h4>
        <p className="mt-2">{project.summary}</p>
        <p className="mt-2 text-[15px] text-soft">{project.tools}</p>
        <Actions id={id} />
        <ProjectDetails project={project} />
      </Dialog.Root>
    </Reveal>
  )
}

function Row({ id }: { id: ProjectId }) {
  const project = projects[id]
  return (
    <Reveal as="li" className="grid grid-cols-[minmax(0,1fr)] gap-x-8 border-t border-ink/20 py-7 md:grid-cols-12">
      <Dialog.Root>
        <h4 className="title text-[1.4rem] md:col-span-4">{project.name}</h4>
        <div className="mt-2 md:col-span-8 md:mt-0">
          <p className="max-w-[60ch]">{project.summary}</p>
          <p className="mt-2 text-[15px] text-soft">{project.tools}</p>
          <Actions id={id} />
        </div>
        <ProjectDetails project={project} />
      </Dialog.Root>
    </Reveal>
  )
}

const all = Object.keys(projects) as ProjectId[]

function Surprise() {
  const [id, setId] = useState<ProjectId>('ovarhythm')

  function pick() {
    const others = all.filter((other) => other !== id)
    setId(others[Math.floor(Math.random() * others.length)])
  }

  return (
    <Dialog.Root onOpenChange={(open) => open && pick()}>
      <Dialog.Trigger asChild>
        <motion.button
          type="button"
          whileHover="hover"
          whileTap={{ scale: 0.95 }}
          className="button-outline gap-2.5"
        >
          <motion.span variants={{ hover: { rotate: 180 } }} transition={{ type: 'spring', stiffness: 260, damping: 14 }}>
            <Shuffle aria-hidden size={18} />
          </motion.span>
          Surprise me
        </motion.button>
      </Dialog.Trigger>
      <ProjectDetails key={id} project={projects[id]} onNext={pick} />
    </Dialog.Root>
  )
}

export function Projects() {
  return (
    <section id="projects" className="flow section [--from:var(--lavender)] [--to:var(--page)]">
      <div className="shell">
        <Reveal className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
          <h2>Projects</h2>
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
    </section>
  )
}
