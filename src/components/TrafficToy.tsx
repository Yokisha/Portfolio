import { motion } from 'motion/react'
import { useRef, useState } from 'react'

const ROAD = 40
const LINES = { A: 35, B: 60 }
const GAP = (ROAD * (LINES.B - LINES.A)) / 100
const PAINT = ['#c9a0ac', '#bcd6ee', '#f6dc94', '#ffffff']

type Car = { id: number; lane: number; speed: number }

export function TrafficToy() {
  const next = useRef(0)
  const crossed = useRef(new Map<number, number>())
  const [cars, setCars] = useState<Car[]>([])
  const [count, setCount] = useState(0)
  const [reading, setReading] = useState('')

  function send() {
    const id = next.current++
    setCars((previous) => [...previous, { id, lane: id % 3, speed: 20 + Math.random() * 45 }])
  }

  function watch(id: number, left: number) {
    const start = crossed.current.get(id)
    if (start === undefined && left >= LINES.A) crossed.current.set(id, performance.now())
    if (start && left >= LINES.B) {
      const seconds = (performance.now() - start) / 1000
      crossed.current.set(id, 0)
      setCount((previous) => previous + 1)
      setReading(`${GAP} m in ${seconds.toFixed(2)} s, so about ${Math.round((GAP / seconds) * 3.6)} km/h`)
    }
  }

  return (
    <div>
      <h4 className="text-[1.35rem] font-semibold">How the speed is measured</h4>
      <p className="mt-1">Send cars over the two lines. The time between A and B gives the speed. This is a simplified illustration, not the program itself.</p>
      <div className="relative mt-4 h-48 overflow-hidden rounded-sm bg-[#56636f]">
        {[1, 2].map((lane) => (
          <span key={lane} className="absolute inset-x-0 border-t-4 border-dashed border-white/30" style={{ top: `${lane * 33.3}%` }} />
        ))}
        {Object.entries(LINES).map(([name, left]) => (
          <span key={name} className="absolute inset-y-0 w-1 bg-[#c9a0ac]" style={{ left: `${left}%` }}>
            <b className="absolute top-1 left-2 text-white">{name}</b>
          </span>
        ))}
        {cars.map(({ id, lane, speed }) => (
          <motion.span
            key={id}
            className="absolute h-8 w-14 -translate-x-full rounded-lg"
            style={{ top: `${lane * 33.3 + 8}%`, backgroundColor: PAINT[id % PAINT.length] }}
            initial={{ left: '0%' }}
            animate={{ left: '125%' }}
            transition={{ duration: (ROAD * 1.25) / (speed / 3.6), ease: 'linear' }}
            onUpdate={({ left }) => watch(id, parseFloat(String(left)))}
            onAnimationComplete={() => setCars((previous) => previous.filter((car) => car.id !== id))}
          >
            <i className="absolute inset-y-1 right-3 w-4 rounded bg-[#25313d]/60" />
          </motion.span>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
        <motion.button type="button" whileTap={{ scale: 0.92 }} onClick={send} className="button">
          Send a car
        </motion.button>
        <p role="status" className="font-medium tabular-nums">
          {count ? `${count} counted. Last one: ${reading}` : 'No cars counted yet'}
        </p>
      </div>
    </div>
  )
}
