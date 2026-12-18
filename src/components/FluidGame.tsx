import { Undo2 } from 'lucide-react'
import { useRef, useState, type PointerEvent } from 'react'
import scanImage from '../assets/scan.webp'
import scan from '../data/scan.json'

const WIDTH = scan.width / 2
const HEIGHT = scan.height / 2
const PAINT = '#f6dc94'
const brushes = [
  { name: 'Small', width: 12, dot: 'size-2' },
  { name: 'Medium', width: 26, dot: 'size-3.5' },
  { name: 'Large', width: 46, dot: 'size-5.5' },
]

type Point = [number, number]
type Stroke = { width: number; points: Point[] }

function draw(canvas: HTMLCanvasElement, strokes: Stroke[]) {
  const context = canvas.getContext('2d')!
  context.clearRect(0, 0, WIDTH, HEIGHT)
  context.strokeStyle = PAINT
  context.lineCap = 'round'
  context.lineJoin = 'round'
  strokes.forEach(({ width, points }) => {
    context.lineWidth = width
    context.beginPath()
    context.moveTo(...points[0])
    points.forEach((point) => context.lineTo(...point))
    context.stroke()
  })
}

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
  const strokes = useRef<Stroke[]>([])
  const [count, setCount] = useState(0)
  const [brush, setBrush] = useState(1)
  const [touchReady, setTouchReady] = useState(false)
  const [score, setScore] = useState<number | null>(null)
  const [revealed, setRevealed] = useState(false)

  function paint(event: PointerEvent<HTMLCanvasElement>) {
    if (revealed || !event.currentTarget.hasPointerCapture(event.pointerId)) return
    const box = event.currentTarget.getBoundingClientRect()
    strokes.current.at(-1)!.points.push([
      ((event.clientX - box.left) / box.width) * WIDTH,
      ((event.clientY - box.top) / box.height) * HEIGHT,
    ])
    draw(event.currentTarget, strokes.current)
  }

  function keep(next: Stroke[]) {
    strokes.current = next
    setCount(next.length)
    draw(canvas.current!, next)
  }

  function reset() {
    keep([])
    setScore(null)
    setRevealed(false)
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
        <div role="radiogroup" aria-label="Brush size" className="flex items-center gap-1">
          {brushes.map(({ name, dot }, index) => (
            <label
              key={name}
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-transparent px-3 text-[15px] text-soft transition-colors hover:text-ink has-checked:border-fluid has-checked:text-fluid has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-fluid"
            >
              <input type="radio" name="brush" className="sr-only" checked={brush === index} onChange={() => setBrush(index)} />
              <span aria-hidden className={`rounded-full bg-current ${dot}`} />
              {name}
            </label>
          ))}
        </div>
        <div className="flex gap-5">
          <button type="button" disabled={!count || revealed} onClick={() => keep(strokes.current.slice(0, -1))} className="link inline-flex min-h-11 items-center gap-1.5 font-medium disabled:opacity-50">
            <Undo2 aria-hidden size={17} />
            Undo
          </button>
          <button type="button" disabled={!count || revealed} onClick={reset} className="link min-h-11 font-medium disabled:opacity-50">
            Clear
          </button>
        </div>
      </div>
      <div className="relative mt-4 overflow-hidden rounded-sm bg-black" style={{ aspectRatio: `${scan.width}/${scan.height}` }}>
        <img src={scanImage} alt="Retinal scan with pockets of fluid" draggable={false} className="absolute inset-0 size-full" />
        <canvas
          ref={canvas}
          width={WIDTH}
          height={HEIGHT}
          aria-label="Painting area"
          className={`absolute inset-0 size-full opacity-60 ${revealed ? '' : 'cursor-crosshair touch-none'}`}
          onPointerDown={(event) => {
            if (revealed || event.button) return
            event.currentTarget.setPointerCapture(event.pointerId)
            strokes.current.push({ width: brushes[brush].width, points: [] })
            setCount(strokes.current.length)
            paint(event)
          }}
          onPointerMove={paint}
        />
        <svg viewBox={`0 0 ${scan.width} ${scan.height}`} aria-hidden className={`pointer-events-none absolute inset-0 size-full transition-opacity duration-500 ${revealed ? '' : 'opacity-0'}`}>
          {scan.fluid.map((path) => (
            <path key={path} d={path} fill="#ff3f86" fillOpacity={0.35} stroke="#ff9abf" strokeWidth={6} />
          ))}
        </svg>
        {!touchReady && !revealed && (
          <div className="absolute inset-0 hidden place-items-center bg-black/25 pointer-coarse:grid">
            <button type="button" onClick={() => setTouchReady(true)} className="button">
              Start painting
            </button>
          </div>
        )}
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-3">
        {revealed ? (
          <button type="button" onClick={reset} className="button">
            Try again
          </button>
        ) : (
          <>
            <button
              type="button"
              disabled={!count}
              onClick={() => {
                setScore(overlap(canvas.current!))
                setRevealed(true)
              }}
              className="button disabled:opacity-50"
            >
              Check my answer
            </button>
            <button type="button" onClick={() => setRevealed(true)} className="button-outline">
              Show the answer
            </button>
          </>
        )}
        <p role="status" className="font-medium">
          {score !== null && `${score}% overlap. ${verdict(score)}`}
        </p>
      </div>
    </div>
  )
}
