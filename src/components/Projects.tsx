import * as Dialog from '@radix-ui/react-dialog'
import { Plus, Shuffle } from 'lucide-react'
import { lazy, useEffect, useRef, useState } from 'react'
import { groups, projects, type ProjectId } from '../data/content'
import { goTo } from '../lib/goTo'
import { closeProject, openProject, useLinkedProject } from '../lib/projectLink'
import { Picture } from './Picture'
import { ProjectDetails } from './ProjectDetails'
import { Reveal } from './Reveal'
import { Swipe } from './Swipe'
import { WhenNear } from './WhenNear'

const TrafficToy = lazy(() => import('./TrafficToy').then((module) => ({ default: module.TrafficToy })))

const BOX = 'h-52 md:aspect-[16/10] md:h-auto'

function Caption({ name, tag, onClick }: { name: string; tag: string; onClick: () => void }) {
  return (
    <div className="mt-4 flex items-start justify-between gap-4">
      <div>
        <h4 className="title text-[1.35rem]">
          <button type="button" onClick={onClick} aria-haspopup="dialog" className="text-left after:absolute after:inset-0 after:rounded-xl">
            {name}
          </button>
        </h4>
        <p className="mt-1 text-[15px] leading-snug text-soft">{tag}</p>
      </div>
      <span aria-hidden className="pointer-events-none grid size-10 shrink-0 place-items-center rounded-full border border-fluid text-fluid transition duration-300 group-hover:rotate-90 group-hover:bg-button group-hover:text-on-button group-active:scale-90">
        <Plus size={19} />
      </span>
    </div>
  )
}

function Tile({ id, delay }: { id: ProjectId; delay: number }) {
  const { name, tag } = projects[id]
  return (
    <Reveal as="li" delay={delay}>
      <div id={`card-${id}`} className="project group relative">
        {id === 'traffic' ? (
          <WhenNear className={BOX}>
            <TrafficToy />
          </WhenNear>
        ) : (
          <Picture id={id} className={BOX} />
        )}
        <Caption name={name} tag={tag} onClick={() => openProject(id)} />
      </div>
    </Reveal>
  )
}

function Row({ id }: { id: ProjectId }) {
  const { name, tag } = projects[id]
  return (
    <Reveal as="li">
      <div id={`card-${id}`} className="project group relative flex min-h-18 items-center justify-between gap-4 border-b border-ink/20 py-3">
        <div>
          <h4 className="title text-[1.25rem]">
            <button type="button" onClick={() => openProject(id)} aria-haspopup="dialog" className="text-left after:absolute after:inset-0">
              {name}
            </button>
          </h4>
          <p className="text-[15px] leading-snug text-soft">{tag}</p>
        </div>
        <Plus aria-hidden size={19} className="pointer-events-none shrink-0 text-fluid transition-transform duration-300 group-hover:rotate-90" />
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
    <Reveal as="li" delay={0.08}>
      <div className="group relative">
        <div className={`grid place-items-center rounded-xl bg-button text-on-button ${BOX}`}>
          <Shuffle aria-hidden size={52} strokeWidth={1.5} className="transition-transform duration-500 group-hover:rotate-180" />
        </div>
        <Caption name="Surprise me" tag="Open any one of my projects" onClick={() => surprise()} />
      </div>
    </Reveal>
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
        <Reveal>
          <h2 className="rule">Projects</h2>
        </Reveal>
        {groups.map(({ title, tiles, rows }) => (
          <div key={title} className="mt-10 md:mt-16">
            <Reveal className="mb-4 md:mb-8">
              <h3 className="title text-[clamp(1.5rem,3vw,2.1rem)]">{title}</h3>
            </Reveal>
            {tiles.length > 0 && (
              <Swipe as="ul" label={title} className="md:grid md:grid-cols-2 md:gap-x-7 md:gap-y-11">
                {[
                  ...tiles.map((id, position) => <Tile key={id} id={id} delay={(position % 2) * 0.08} />),
                  <Surprise key="surprise" />,
                ]}
              </Swipe>
            )}
            {rows.length > 0 && (
              <ul className="grid gap-x-12 md:grid-cols-2">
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
