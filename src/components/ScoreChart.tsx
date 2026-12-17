import * as Tabs from '@radix-ui/react-tabs'
import { motion } from 'motion/react'
import { useState } from 'react'
import { retinaScores, type Source } from '../data/results'
import { Switch } from './Switch'

const LOW = 0.6
const HIGH = 0.9
const place = (score: number) => `${(100 * (score - LOW)) / (HIGH - LOW)}%`

const sources: { value: Source; label: string; note: string }[] = [
  { value: 'paper', label: 'Published paper', note: 'Validation set. The Y-Net variant scored highest.' },
  {
    value: 'repository',
    label: 'Later code',
    note: 'Test set, with different preprocessing and data splits. Here U-Net++ scored highest, so the ranking is not settled.',
  },
]

export function ScoreChart() {
  const [source, setSource] = useState<Source>('paper')
  const rows = retinaScores[source]
  const best = Math.max(...rows.map((row) => row.f1))
  return (
    <Tabs.Root value={source} onValueChange={(next) => setSource(next as Source)}>
      <Switch options={sources} value={source} label="Source of the scores" />
      <Tabs.Content value={source} className="mt-6">
        {(['f1', 'iou'] as const).map((measure) => (
          <div key={measure} className="mb-7">
            <h4 className="mb-2 font-semibold">{measure === 'f1' ? 'F1 score' : 'Overlap with the reference (IoU)'}</h4>
            {rows.map((row) => (
              <div key={row.model} className="grid h-9 grid-cols-[5rem_minmax(0,1fr)_3.5rem] items-center gap-3 text-[15px]">
                <span className={row.f1 === best ? 'font-semibold' : 'text-soft'}>{row.model}</span>
                <span className="relative h-px bg-line">
                  <motion.span
                    className={`absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full ${row.f1 === best ? 'bg-fluid' : 'bg-soft'}`}
                    initial={{ left: '0%' }}
                    whileInView={{ left: place(row[measure]) }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }}
                  />
                </span>
                <span className="text-right tabular-nums">{row[measure].toFixed(4)}</span>
              </div>
            ))}
            <div className="mr-[4.25rem] ml-[5.75rem] flex justify-between text-[13px] text-soft tabular-nums">
              <span>0.6</span>
              <span>0.7</span>
              <span>0.8</span>
              <span>0.9</span>
            </div>
          </div>
        ))}
        <p className="min-h-18 text-sm text-soft">
          {sources.find(({ value }) => value === source)!.note} Each model was trained once, so small gaps may be chance.
        </p>
      </Tabs.Content>
    </Tabs.Root>
  )
}
