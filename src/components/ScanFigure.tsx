import { MoveHorizontal } from 'lucide-react'
import { animate, motion, useMotionTemplate, useMotionValue, useReducedMotion, useTransform } from 'motion/react'
import { useEffect, useState } from 'react'
import scanImage from '../assets/scan.webp'
import scan from '../data/scan.json'

const REST = 64

export function ScanFigure() {
  const reduced = useReducedMotion()
  const position = useMotionValue(0)
  const [value, setValue] = useState(REST)
  const left = useMotionTemplate`${position}%`
  const hidden = useTransform(position, (p) => 100 - p)
  const clip = useMotionTemplate`inset(0 ${hidden}% 0 0)`

  useEffect(() => {
    if (reduced) {
      position.set(REST)
      return
    }
    const sweep = animate(position, [0, 100, REST], { duration: 3.6, times: [0, 0.68, 1], delay: 0.5, ease: 'easeInOut' })
    return () => sweep.stop()
  }, [position, reduced])

  const frame = { viewBox: `0 0 ${scan.width} ${scan.height}`, preserveAspectRatio: 'xMidYMid slice' }

  return (
    <div className="relative size-full overflow-hidden bg-black">
      <svg {...frame} className="absolute inset-0 size-full" role="img" aria-label="Cross-section of a swollen retina with a large dark pocket of fluid in the centre and smaller pockets on both sides">
        <image href={scanImage} width={scan.width} height={scan.height} />
      </svg>
      <motion.svg {...frame} aria-hidden className="absolute inset-0 size-full" style={{ clipPath: clip }}>
        {scan.retina.map((path) => (
          <path key={path} d={path} fill="#6f86ff" fillOpacity={0.22} stroke="#9fb0ff" strokeWidth={3} />
        ))}
        {scan.fluid.map((path) => (
          <path key={path} d={path} fill="#ff3f86" fillOpacity={0.5} stroke="#ff9abf" strokeWidth={3} />
        ))}
      </motion.svg>
      <motion.div aria-hidden className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white" style={{ left }}>
        <span className="absolute bottom-6 left-1/2 grid size-11 -translate-x-1/2 place-items-center rounded-full bg-white text-black">
          <MoveHorizontal size={20} />
        </span>
      </motion.div>
      <input
        type="range"
        min={0}
        max={100}
        value={value}
        aria-label="Share of the scan shown with annotations"
        aria-valuetext={`${value}% annotated`}
        onChange={(event) => {
          position.stop()
          position.set(Number(event.target.value))
          setValue(Number(event.target.value))
        }}
        className="wipe absolute inset-0 size-full"
      />
    </div>
  )
}
