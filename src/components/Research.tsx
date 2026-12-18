import * as Dialog from '@radix-ui/react-dialog'
import { lazy, Suspense } from 'react'
import { research } from '../data/content'
import { CaseViewer } from './CaseViewer'
import { Sheet } from './ProjectDetails'
import { Publication } from './Publication'
import { Reveal } from './Reveal'
import { WhenNear } from './WhenNear'

const FluidGame = lazy(() => import('./FluidGame').then((module) => ({ default: module.FluidGame })))
const ScoreChart = lazy(() => import('./ScoreChart').then((module) => ({ default: module.ScoreChart })))
const YNetDiagram = lazy(() => import('./YNetDiagram').then((module) => ({ default: module.YNetDiagram })))

export function Research() {
  return (
    <section id="research" className="flow section [--from:var(--page)] [--to:var(--lavender)]">
      <div className="shell">
        <Reveal>
          <h2>Research</h2>
          <h3 className="title mt-6 max-w-[34ch] text-soft">{research.title}</h3>
        </Reveal>
        <div className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-x-8 gap-y-12 lg:grid-cols-12">
          <Reveal className="space-y-7 lg:col-span-5">
            {research.points.map(({ heading, text }) => (
              <div key={heading}>
                <h4 className="font-semibold">{heading}</h4>
                <p className="mt-1">{text}</p>
              </div>
            ))}
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
            <CaseViewer />
          </Reveal>
        </div>
        <div className="mt-16 grid grid-cols-[minmax(0,1fr)] gap-x-8 gap-y-6 border-t border-ink/20 pt-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <h3 className="title">Try it yourself</h3>
            <p className="mt-3">
              Paint over every dark pocket of fluid inside the retina, then compare your marking with the hand annotation.
            </p>
            <p className="mt-3 text-[15px] text-soft">One example scan, for fun.</p>
          </Reveal>
          <WhenNear className="min-h-[28rem] lg:col-span-7 lg:col-start-6">
            <FluidGame />
          </WhenNear>
        </div>
        <dl className="mt-14 grid gap-x-8 gap-y-6 md:grid-cols-3">
          {research.networks.map(({ name, text }, index) => (
            <Reveal key={name} delay={index * 0.08} className="border-t border-ink/20 pt-4">
              <dt className="title text-[1.35rem]">{name}</dt>
              <dd className="mt-1 text-soft">{text}</dd>
            </Reveal>
          ))}
        </dl>
        <Reveal className="mt-12">
          <Dialog.Root>
            <Dialog.Trigger className="button">Explore the study</Dialog.Trigger>
            <Sheet title="Inside the study">
              <Suspense>
                <div>
                  <h4 className="title mb-4">My Y-Net: one encoder, two decoders</h4>
                  <YNetDiagram />
                </div>
                <div>
                  <h4 className="title mb-2">How they scored</h4>
                  <ScoreChart />
                </div>
              </Suspense>
            </Sheet>
          </Dialog.Root>
        </Reveal>
        <Reveal className="mt-12 border-t border-ink/20 pt-6">
          <Publication />
        </Reveal>
      </div>
    </section>
  )
}
