import * as Tabs from '@radix-ui/react-tabs'
import { animate, motion, useMotionValue, useTransform } from 'motion/react'
import { useEffect, useState } from 'react'
import { repositories } from '../data/content'
import { tissueCoverage, tissueSummary, type Recipe } from '../data/results'
import { ExternalLink } from './ExternalLink'
import { Reveal } from './Reveal'
import { Switch } from './Switch'

const recipes: { value: Recipe; label: string }[] = [
  { value: 'plain', label: 'Plain training' },
  { value: 'stain', label: 'With stain changes' },
]
const ease = [0.3, 0.7, 0.2, 1] as const

function Percent({ value }: { value: number }) {
  const number = useMotionValue(value)
  const text = useTransform(number, (n) => `${n.toFixed(1)}%`)
  useEffect(() => {
    const change = animate(number, value, { duration: 0.8, ease })
    return () => change.stop()
  }, [number, value])
  return <motion.span>{text}</motion.span>
}

export function TissueStudy() {
  const [recipe, setRecipe] = useState<Recipe>('plain')
  const summary = tissueSummary[recipe]
  return (
    <section className="bg-panel py-20 lg:py-28">
      <div className="shell">
        <Reveal className="grid gap-x-16 gap-y-6 lg:grid-cols-2">
          <h2 className="text-[clamp(2.1rem,4.4vw,3.4rem)] leading-[1.05] tracking-[-0.015em]">
            Does a model know when it is wrong?
          </h2>
          <div>
            <p className="max-w-[60ch]">
              A tissue classifier can do well on familiar images, then fail on new patients while still sounding sure. I
              trained ten networks on colorectal cancer slides and tested how far their confidence can be trusted on a
              separate patient cohort.
            </p>
            <p className="mt-4 max-w-[60ch] text-soft">
              Randomly changing the stain colours during training closed much of the gap. Cancer-associated stroma remained
              the weak point.
            </p>
          </div>
        </Reveal>

        <Tabs.Root value={recipe} onValueChange={(next) => setRecipe(next as Recipe)} className="mt-12 lg:mt-16">
          <Switch options={recipes} value={recipe} label="Training method" />
          <Tabs.Content value={recipe} className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-16">
            <dl className="grid grid-cols-2 gap-6 self-start lg:grid-cols-1 lg:gap-9">
              <div>
                <dd className="font-display text-[clamp(2.6rem,6vw,4rem)] leading-none tabular-nums">
                  <Percent value={summary.accuracy} />
                </dd>
                <dt className="mt-2 text-[15px] text-soft">accuracy on new patients</dt>
              </div>
              <div>
                <dd className="font-display text-[clamp(2.6rem,6vw,4rem)] leading-none text-fluid tabular-nums">
                  <Percent value={summary.coverage} />
                </dd>
                <dt className="mt-2 text-[15px] text-soft">of prediction sets held the true tissue. The target was 95%.</dt>
              </div>
            </dl>
            <div>
              <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                <h3 className="text-[1.4rem] leading-tight">Prediction sets that held the true tissue</h3>
                <p className="flex gap-5 text-sm">
                  <span className="inline-flex items-center gap-2">
                    <i className="size-3 rounded-full bg-tissue" /> Familiar source
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <i className="size-3 bg-fluid" /> New patients
                  </span>
                </p>
              </div>
              {tissueCoverage.map((row) => {
                const { same, external } = row[recipe]
                return (
                  <div key={row.tissue} className="grid grid-cols-[minmax(0,1fr)_3.5rem] items-center gap-x-4 border-t border-line py-2 sm:h-11 sm:grid-cols-[12.5rem_minmax(0,1fr)_3.5rem] sm:py-0">
                    <span className="text-[15px]">{row.tissue}</span>
                    <span className="relative order-last col-span-2 mx-2 h-6 sm:order-none sm:col-span-1">
                      <span className="absolute inset-y-0 left-[95%] border-l border-dashed border-soft" />
                      <motion.span
                        className="absolute top-1/2 h-0.5 -translate-y-1/2 bg-line"
                        initial={false}
                        animate={{ left: `${Math.min(same, external)}%`, width: `${Math.abs(same - external)}%` }}
                        transition={{ duration: 0.8, ease }}
                      />
                      <motion.span
                        className="absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-tissue"
                        initial={false}
                        animate={{ left: `${same}%` }}
                        transition={{ duration: 0.8, ease }}
                      />
                      <motion.span
                        className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 bg-fluid"
                        initial={false}
                        animate={{ left: `${external}%` }}
                        transition={{ duration: 0.8, ease }}
                      />
                    </span>
                    <span className="text-right text-[15px] font-medium text-fluid tabular-nums">{Math.round(external)}%</span>
                  </div>
                )
              })}
              <p className="mt-4 text-sm text-soft">
                The dashed line marks the 95% target. Large figures are the mean of five models; the chart averages their
                predictions. New-patient images come from 25 slides.
              </p>
            </div>
          </Tabs.Content>
        </Tabs.Root>
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-1">
          <ExternalLink href={repositories.tissue}>Code and full results</ExternalLink>
          <span className="text-sm text-soft">PyTorch. Built with an AI coding assistant.</span>
        </div>
      </div>
    </section>
  )
}
