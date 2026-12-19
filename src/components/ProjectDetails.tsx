import * as Dialog from '@radix-ui/react-dialog'
import { ChevronDown, X } from 'lucide-react'
import { lazy, Suspense, useState, type ReactNode } from 'react'
import { groups, type Project } from '../data/content'
import { ExternalLink } from './ExternalLink'
import { Picture } from './Picture'

const TissueChart = lazy(() => import('./TissueChart').then((module) => ({ default: module.TissueChart })))

type SheetProps = { title: string; children: ReactNode; onCloseAutoFocus?: (event: Event) => void }

export function Sheet({ title, children, onCloseAutoFocus }: SheetProps) {
  return (
    <Dialog.Portal>
      <Dialog.Overlay className="overlay veil fixed inset-0 z-50" />
      <Dialog.Content
        aria-describedby={undefined}
        onCloseAutoFocus={onCloseAutoFocus}
        className="sheet fixed inset-x-0 top-[4svh] bottom-0 z-50 mx-auto w-full max-w-4xl overflow-y-auto overscroll-contain rounded-t-2xl border border-b-0 border-line bg-linear-to-b from-lavender to-page to-[32rem] shadow-2xl focus:outline-none md:top-[6svh]"
      >
        <div className="sticky top-0 z-10 flex h-0 justify-end">
          <Dialog.Close aria-label="Close" className="mt-4 mr-4 grid size-12 place-items-center rounded-full bg-page text-ink">
            <X aria-hidden />
          </Dialog.Close>
        </div>
        <div className="space-y-12 p-6 pb-16 sm:p-10 sm:pb-20">
          <Dialog.Title className="pr-14 text-[clamp(1.8rem,4vw,2.6rem)] leading-tight">{title}</Dialog.Title>
          {children}
        </div>
      </Dialog.Content>
    </Dialog.Portal>
  )
}

export function Facts({ project }: { project: Project }) {
  return (
    <div className="space-y-6">
      <div>
        <h4 className="font-semibold">The problem</h4>
        <p className="mt-1 max-w-[62ch] text-soft">{project.problem}</p>
      </div>
      <div>
        <h4 className="font-semibold">What it does</h4>
        <ul className="mt-1 max-w-[62ch] list-disc space-y-1 pl-5 text-soft marker:text-fluid">
          {project.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      </div>
      <div>
        <h4 className="font-semibold">Built with</h4>
        <p className="mt-1 text-soft">{project.tools}</p>
      </div>
      {project.note && <p className="max-w-[62ch] border-l-2 border-fluid pl-4 text-[15px]">{project.note}</p>}
    </div>
  )
}

function Results() {
  const [open, setOpen] = useState(false)
  return (
    <div>
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="link inline-flex min-h-11 items-center gap-1.5 font-medium">
        {open ? 'Hide the results' : 'Show the results'}
        <ChevronDown aria-hidden size={17} className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <Suspense>
          <div className="mt-4">
            <TissueChart />
          </div>
        </Suspense>
      )}
    </div>
  )
}

type DetailsProps = { project: Project; onNext?: () => void; onCloseAutoFocus: (event: Event) => void }

export function ProjectDetails({ project, onNext, onCloseAutoFocus }: DetailsProps) {
  const { id, name, summary, features, tools, note, url } = project
  const pictured = !groups.some(({ rows }) => rows.includes(id))
  return (
    <Dialog.Portal>
      <Dialog.Overlay className="overlay veil fixed inset-0 z-50 grid place-items-center overflow-y-auto p-4">
        <Dialog.Content
          aria-describedby={undefined}
          onCloseAutoFocus={onCloseAutoFocus}
          className={`sheet relative w-full rounded-2xl border border-line bg-linear-to-b from-lavender to-page p-6 shadow-2xl focus:outline-none sm:p-8 ${pictured ? 'max-w-4xl' : 'max-w-xl'}`}
        >
          <Dialog.Close aria-label="Close" className="absolute top-3 right-3 grid size-11 place-items-center rounded-full text-soft transition-colors hover:bg-page/60 hover:text-ink">
            <X aria-hidden size={21} />
          </Dialog.Close>
          <Dialog.Title className="pr-10 text-[clamp(1.6rem,3vw,2.1rem)] leading-tight">{name}</Dialog.Title>
          <p className="mt-2 max-w-[62ch] text-soft">{summary}</p>
          <div className={`mt-6 grid grid-cols-[minmax(0,1fr)] items-center gap-x-8 gap-y-6 ${pictured ? 'md:grid-cols-2' : ''}`}>
            {pictured && <Picture id={id} className={id === 'students' ? '' : 'aspect-[16/10]'} />}
            <div>
              <ul className="list-disc space-y-1.5 pl-5 marker:text-fluid">
                {features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <p className="mt-4 text-[15px] text-soft">{tools}</p>
            </div>
          </div>
          {note && <p className="mt-5 text-[15px] text-soft">{note}</p>}
          {id === 'tissue' && <Results />}
          <div className="mt-5 flex flex-wrap items-center gap-x-7 gap-y-3">
            {onNext && (
              <button type="button" onClick={onNext} className="button">
                Show me another
              </button>
            )}
            <ExternalLink href={url}>Code on GitHub</ExternalLink>
          </div>
        </Dialog.Content>
      </Dialog.Overlay>
    </Dialog.Portal>
  )
}
