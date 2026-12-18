import * as Dialog from '@radix-ui/react-dialog'
import { lazy, Suspense } from 'react'
import { CaseViewer } from './CaseViewer'
import { Sheet } from './ProjectDetails'
import { Publication } from './Publication'
import { Reveal } from './Reveal'
import { WhenNear } from './WhenNear'

const FluidGame = lazy(() => import('./FluidGame').then((module) => ({ default: module.FluidGame })))
const ScoreChart = lazy(() => import('./ScoreChart').then((module) => ({ default: module.ScoreChart })))
const YNetDiagram = lazy(() => import('./YNetDiagram').then((module) => ({ default: module.YNetDiagram })))

const networks = [
  { name: 'U-Net', text: 'An encoder and a decoder, joined by direct links that keep fine detail.' },
  { name: 'U-Net++', text: 'The same idea with denser, nested links between the two halves.' },
  { name: 'Y-Net variant', text: 'One shared encoder with two decoders, one for fluid and one for swelling.' },
]

export function Research() {
  return (
    <section id="research" className="flow section [--from:var(--page)] [--to:var(--lavender)]">
      <div className="shell">
        <Reveal>
          <h2>Research</h2>
          <h3 className="title mt-6 max-w-[34ch] text-soft">
            Comparative Study On Optical Coherence Tomography (OCT) Retinal Disease Segmentation
          </h3>
        </Reveal>
        <div className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-x-8 gap-y-12 lg:grid-cols-12">
          <Reveal className="space-y-7 lg:col-span-5">
            <div>
              <h4 className="font-semibold">Why it matters</h4>
              <p className="mt-1">
                Fluid in the retina is a sign of diabetic macular edema, which can damage sight. Outlining it by hand on every scan is slow, so we
                asked how well deep learning could do it.
              </p>
            </div>
            <div>
              <h4 className="font-semibold">What I contributed</h4>
              <p className="mt-1">
                I am the second author. I proposed the project, designed the Y-Net variant, wrote most of the code, and annotated 400 scans
                together with teammates.
              </p>
            </div>
            <div>
              <h4 className="font-semibold">What we found</h4>
              <p className="mt-1">
                In the paper, the Y-Net variant had the highest validation scores: F1 0.8651 and IoU 0.8142. Each network was trained once, and in
                our later code U-Net++ came out ahead, so the ranking is not settled.
              </p>
            </div>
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
          {networks.map(({ name, text }, index) => (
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
