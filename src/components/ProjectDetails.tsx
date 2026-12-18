import * as Dialog from '@radix-ui/react-dialog'
import { X } from 'lucide-react'
import { lazy, Suspense, type ReactNode } from 'react'
import type { Project, ProjectId } from '../data/content'
import { ExternalLink } from './ExternalLink'
import { Picture } from './Picture'

const TissueChart = lazy(() => import('./TissueChart').then((module) => ({ default: module.TissueChart })))
const TrafficToy = lazy(() => import('./TrafficToy').then((module) => ({ default: module.TrafficToy })))

const extras: Partial<Record<ProjectId, ReactNode>> = {
  tissue: <TissueChart />,
  traffic: <TrafficToy />,
}

type SheetProps = { title: string; children: ReactNode; onCloseAutoFocus?: (event: Event) => void }

export function Sheet({ title, children, onCloseAutoFocus }: SheetProps) {
  return (
    <Dialog.Portal>
      <Dialog.Overlay className="overlay fixed inset-0 z-50 bg-black/60" />
      <Dialog.Content
        aria-describedby={undefined}
        onCloseAutoFocus={onCloseAutoFocus}
        className="sheet fixed inset-x-0 top-[4svh] bottom-0 z-50 mx-auto w-full max-w-4xl overflow-y-auto overscroll-contain rounded-t-sm bg-page focus:outline-none md:top-[6svh]"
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

type DetailsProps = { project: Project; onNext?: () => void; onCloseAutoFocus: (event: Event) => void }

export function ProjectDetails({ project, onNext, onCloseAutoFocus }: DetailsProps) {
  return (
    <Sheet title={project.name} onCloseAutoFocus={onCloseAutoFocus}>
      <p className="-mt-6 max-w-[60ch] text-lg">{project.summary}</p>
      <Picture id={project.id} className="aspect-[16/10]" />
      <Facts project={project} />
      <Suspense>{extras[project.id]}</Suspense>
      <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
        {onNext && (
          <button type="button" onClick={onNext} className="button">
            Show me another
          </button>
        )}
        <ExternalLink href={project.url}>Code on GitHub</ExternalLink>
      </div>
    </Sheet>
  )
}
