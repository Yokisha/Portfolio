import * as Tabs from '@radix-ui/react-tabs'
import { MoveHorizontal } from 'lucide-react'
import { useState, type KeyboardEvent, type PointerEvent } from 'react'
import scan from '../assets/case.webp'
import truth from '../assets/mask-truth.webp'
import unet from '../assets/mask-unet.webp'
import unetpp from '../assets/mask-unetpp.webp'
import ynet from '../assets/mask-ynet.webp'
import { Switch } from './Switch'

type View = 'truth' | 'unet' | 'unetpp' | 'ynet'

const views: { value: View; label: string; mask: string; note: string }[] = [
  { value: 'truth', label: 'By hand', mask: truth, note: 'The annotation drawn by hand, used as the reference.' },
  { value: 'unet', label: 'U-Net', mask: unet, note: 'U-Net misses most of the upper fluid pocket.' },
  { value: 'unetpp', label: 'U-Net++', mask: unetpp, note: 'U-Net++ finds the upper pocket and adds a false strip at the left edge of the swelling.' },
  { value: 'ynet', label: 'Y-Net', mask: ynet, note: 'Y-Net finds the upper pocket and marks extra edema at the far left.' },
]

const steps: Record<string, number> = { ArrowLeft: -2, ArrowDown: -2, ArrowRight: 2, ArrowUp: 2, PageDown: -10, PageUp: 10, Home: -100, End: 100 }
const image = 'pointer-events-none absolute inset-x-0 top-0 -mt-[16%] w-full select-none'

export function CaseViewer() {
  const [view, setView] = useState<View>('truth')
  const [split, setSplit] = useState(60)
  const { label, mask, note } = views.find(({ value }) => value === view)!
  const move = (next: number) => setSplit(Math.round(Math.min(100, Math.max(0, next))))

  function drag(event: PointerEvent<HTMLDivElement>) {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) return
    const box = event.currentTarget.getBoundingClientRect()
    move((100 * (event.clientX - box.left)) / box.width)
  }

  function press(event: KeyboardEvent) {
    const step = steps[event.key]
    if (!step) return
    event.preventDefault()
    move(split + step)
  }

  return (
    <Tabs.Root value={view} onValueChange={(next) => setView(next as View)}>
      <Switch options={views} value={view} label="Segmentation shown on the scan" />
      <Tabs.Content value={view} className="mt-5">
        <div
          className="relative aspect-[43/27] cursor-ew-resize touch-pan-y overflow-hidden rounded-3xl bg-black"
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId)
            drag(event)
          }}
          onPointerMove={drag}
        >
          <img src={scan} alt="Retinal scan" draggable={false} className={image} />
          <div className="pointer-events-none absolute inset-0" style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}>
            <img src={mask} alt={`${label}: fluid and edema regions on the scan`} draggable={false} className={image} />
          </div>
          <span aria-hidden className="absolute bottom-3 left-4 rounded-full bg-black/65 px-3 py-1 text-[13px] text-white">{label}</span>
          <span aria-hidden className="absolute right-4 bottom-3 rounded-full bg-black/65 px-3 py-1 text-[13px] text-white">Raw scan</span>
          <div
            role="slider"
            tabIndex={0}
            aria-label={`Reveal the ${label} marking over the scan`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={split}
            aria-valuetext={`Marking shown on ${split}% of the scan`}
            onKeyDown={press}
            className="group/handle absolute inset-y-0 w-11 -translate-x-1/2 focus-visible:outline-none"
            style={{ left: `${split}%` }}
          >
            <span className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-[#faf6f3]" />
            <span className="absolute top-1/2 left-1/2 grid size-10 -translate-1/2 place-items-center rounded-full bg-[#faf6f3] text-[#6e1e2e] shadow-md group-focus-visible/handle:ring-3 group-focus-visible/handle:ring-[#6e1e2e] group-focus-visible/handle:ring-offset-2">
              <MoveHorizontal aria-hidden size={19} />
            </span>
          </div>
        </div>
        <p className="mt-3 min-h-12 text-sm text-soft">{note} One example case.</p>
      </Tabs.Content>
    </Tabs.Root>
  )
}
