import { useInView, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState, type PointerEvent } from 'react'
import mountains from '../assets/mountains.webp'
import { createScene, FIRST, LAST, SHORE, type Drop } from '../lib/scene'

const REST = 6

function nepalHour() {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kathmandu', hour: 'numeric', minute: 'numeric' }).format(new Date())
  const [hour, minute] = parts.split(':').map(Number)
  return hour + minute / 60
}

function clock(hour: number) {
  const minutes = Math.round(hour * 60) % 1440
  const whole = Math.floor(minutes / 60)
  return `${whole % 12 || 12}:${String(minutes % 60).padStart(2, '0')} ${whole < 12 ? 'am' : 'pm'}`
}

const clamp = (hour: number) => Math.min(LAST, Math.max(FIRST, hour))
const shownFor = (hour: number) => (hour < FIRST ? LAST : clamp(hour))

export function PokharaScene() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const still = useReducedMotion()
  const inView = useInView(canvas, { amount: 0.3 })
  const [now, setNow] = useState(nepalHour)
  const [picked, setPicked] = useState<number | null>(null)
  const [missing, setMissing] = useState(false)
  const hour = picked ?? shownFor(now)
  const live = useRef({ target: hour, hour: still ? hour : FIRST + 1.2, drops: [] as Drop[], woken: 0, wake: () => {} })
  const lastDrop = useRef(0)

  useEffect(() => {
    const timer = setInterval(() => setNow(nepalHour()), 20_000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    live.current.target = hour
    live.current.wake()
  }, [hour])

  useEffect(() => {
    if (!inView) return
    const state = live.current
    const photo = new Image()
    let frame = 0
    let stopped = false
    let cleanup = () => {}
    photo.src = mountains
    photo.decode().then(() => {
      if (stopped || !canvas.current) return
      const draw = createScene(canvas.current, photo)
      if (!draw) {
        setMissing(true)
        return
      }
      let before = performance.now()
      const tick = (stamp: number) => {
        const time = stamp / 1000
        const step = Math.min(0.05, (stamp - before) / 1000)
        before = stamp
        state.hour += (state.target - state.hour) * (still ? 1 : 1 - Math.exp(-step * 4.5))
        state.drops = state.drops.filter(({ born }) => time - born < 4.5)
        const awake = time - state.woken
        draw(state.hour, time, still ? 0 : Math.min(1, Math.max(0, (REST - awake) / 2)), still ? [] : state.drops)
        frame = !still && awake < REST ? requestAnimationFrame(tick) : 0
      }
      state.wake = () => {
        state.woken = performance.now() / 1000
        if (frame) return
        before = performance.now()
        frame = requestAnimationFrame(tick)
      }
      const resize = new ResizeObserver(() => state.wake())
      resize.observe(canvas.current)
      state.wake()
      cleanup = () => resize.disconnect()
    })
    return () => {
      stopped = true
      cancelAnimationFrame(frame)
      cleanup()
      state.wake = () => {}
    }
  }, [inView, still])

  function touch(event: PointerEvent<HTMLCanvasElement>) {
    const box = event.currentTarget.getBoundingClientRect()
    const [x, y] = [event.clientX - box.left, event.clientY - box.top]
    const held = event.currentTarget.hasPointerCapture(event.pointerId)
    event.currentTarget.style.cursor = y < box.height * SHORE || held ? 'ew-resize' : 'pointer'
    if (held) {
      setPicked(clamp(FIRST + ((LAST - FIRST) * x) / box.width))
      return
    }
    if (y < box.height * SHORE) return
    const time = performance.now() / 1000
    if (event.type === 'pointermove' && time - lastDrop.current < 0.22) return
    lastDrop.current = time
    live.current.drops = [...live.current.drops.slice(-11), { x, y, born: time }]
    live.current.wake()
  }

  return (
    <div>
      <canvas
        ref={canvas}
        role="img"
        aria-label={`Mountains above a lake in Pokhara at ${clock(picked ?? now)}`}
        className={`block h-[clamp(24rem,46vw,40rem)] w-full touch-pan-y select-none ${missing ? 'hidden' : ''}`}
        onPointerDown={(event) => {
          const box = event.currentTarget.getBoundingClientRect()
          if (event.clientY - box.top < box.height * SHORE) event.currentTarget.setPointerCapture(event.pointerId)
          touch(event)
        }}
        onPointerMove={touch}
      />
      {missing && <img src={mountains} alt="Mountains above Pokhara" className="w-full" />}
      <div className="shell flex flex-wrap items-center gap-x-6 gap-y-2 pt-5">
        <p className="min-w-52 font-medium tabular-nums">
          {picked === null ? `Right now in Nepal, ${clock(now)}` : clock(picked)}
        </p>
        <label className="flex min-h-11 grow basis-64 items-center gap-3 text-[15px] text-soft">
          Dawn
          <input
            type="range"
            min={FIRST}
            max={LAST}
            step={0.25}
            value={hour}
            aria-label="Hour of the day"
            aria-valuetext={clock(hour)}
            onChange={(event) => setPicked(Number(event.target.value))}
            className="h-11 min-w-0 grow cursor-pointer accent-fluid"
          />
          Night
        </label>
        <button
          type="button"
          onClick={() => setPicked(null)}
          disabled={picked === null}
          className="link min-h-11 font-medium disabled:invisible"
        >
          Back to now
        </button>
      </div>
    </div>
  )
}
