import { useEffect, useRef, useState, type PointerEvent } from 'react'
import scanImage from '../assets/scan.webp'
import scan from '../data/scan.json'

const WIDTH = scan.width / 2
const HEIGHT = scan.height / 2
const BRUSH = 26

function overlap(canvas: HTMLCanvasElement) {
  const target = new OffscreenCanvas(WIDTH, HEIGHT).getContext('2d')!
  target.scale(0.5, 0.5)
  scan.fluid.forEach((path) => target.fill(new Path2D(path)))
  const truth = target.getImageData(0, 0, WIDTH, HEIGHT).data
  const drawn = canvas.getContext('2d')!.getImageData(0, 0, WIDTH, HEIGHT).data
  let both = 0
  let either = 0
  for (let i = 3; i < truth.length; i += 4) {
    const real = truth[i] > 127
    const painted = drawn[i] > 127
    if (real && painted) both++
    if (real || painted) either++
  }
  return Math.round((100 * both) / either)
}

const verdict = (score: number) =>
  score >= 80 ? 'Excellent match.' : score >= 60 ? 'Very good. You found most of it.' : score >= 30 ? 'A good start. Fluid looks like dark, smooth pockets.' : 'This is hard to see. Look for the dark pockets inside the grey band.'

export function FluidGame() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const last = useRef<[number, number] | null>(null)
  const [painted, setPainted] = useState(false)
  const [score, setScore] = useState<number | null>(null)
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    const brush = canvas.current!.getContext('2d')!
    brush.strokeStyle = '#f6dc94'
    brush.lineWidth = BRUSH
    brush.lineCap = 'round'
    brush.lineJoin = 'round'
  }, [])

  function paint(event: PointerEvent<HTMLCanvasElement>) {
    if (revealed || !last.current) return
    const box = event.currentTarget.getBoundingClientRect()
    const point: [number, number] = [
      ((event.clientX - box.left) / box.width) * WIDTH,
      ((event.clientY - box.top) / box.height) * HEIGHT,
    ]
    const brush = event.currentTarget.getContext('2d')!
    brush.beginPath()
    brush.moveTo(...(last.current[0] < 0 ? point : last.current))
    brush.lineTo(...point)
    brush.stroke()
    last.current = point
    setPainted(true)
  }

  function reset() {
    canvas.current!.getContext('2d')!.clearRect(0, 0, WIDTH, HEIGHT)
    setPainted(false)
    setScore(null)
    setRevealed(false)
  }

  return (
    <div>
      <h4 className="text-[1.35rem] font-semibold">Identify the fluid</h4>
      <p className="mt-1">Paint over every dark pocket of fluid inside the retina, then compare your marking with the hand annotation.</p>
      <div className="relative mt-4 overflow-hidden rounded-sm bg-black" style={{ aspectRatio: `${scan.width}/${scan.height}` }}>
        <img src={scanImage} alt="Retinal scan with pockets of fluid" draggable={false} className="absolute inset-0 size-full" />
        <canvas
          ref={canvas}
          width={WIDTH}
          height={HEIGHT}
          aria-label="Painting area"
          className="absolute inset-0 size-full cursor-crosshair touch-none opacity-60"
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId)
            last.current = [-1, -1]
            paint(event)
          }}
          onPointerMove={paint}
          onPointerUp={() => (last.current = null)}
          onPointerCancel={() => (last.current = null)}
        />
        <svg viewBox={`0 0 ${scan.width} ${scan.height}`} aria-hidden className={`pointer-events-none absolute inset-0 size-full transition-opacity duration-500 ${revealed ? '' : 'opacity-0'}`}>
          {scan.fluid.map((path) => (
            <path key={path} d={path} fill="#ff3f86" fillOpacity={0.35} stroke="#ff9abf" strokeWidth={6} />
          ))}
        </svg>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          type="button"
          disabled={!painted || revealed}
          onClick={() => {
            setScore(overlap(canvas.current!))
            setRevealed(true)
          }}
          className="button disabled:opacity-50"
        >
          Check my answer
        </button>
        <button
          type="button"
          onClick={revealed || painted ? reset : () => setRevealed(true)}
          className="min-h-12 rounded-full border border-ink/30 px-5 font-semibold"
        >
          {revealed ? 'Try again' : painted ? 'Clear' : 'Show the answer'}
        </button>
        <p role="status" className="font-medium">
          {score !== null && `${score}% overlap. ${verdict(score)}`}
        </p>
      </div>
    </div>
  )
}
