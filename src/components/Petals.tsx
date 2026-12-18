import { useReducedMotion } from 'motion/react'
import { useEffect, useRef } from 'react'
import { useTheme } from '../hooks/useTheme'

type Petal = { x: number; y: number; rest: number; dx: number; dy: number; angle: number; spin: number; size: number; color: number; sway: number }

const colors = ['--petal-1', '--petal-2', '--petal-3', '--petal-4']

function shape(size: number) {
  const path = new Path2D()
  path.moveTo(0, size)
  path.bezierCurveTo(-size * 1.05, size * 0.35, -size * 0.8, -size, -size * 0.12, -size * 0.86)
  path.quadraticCurveTo(0, -size * 0.62, size * 0.12, -size * 0.86)
  path.bezierCurveTo(size * 0.8, -size, size * 1.05, size * 0.35, 0, size)
  return path
}

export default function Petals() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const petals = useRef<Petal[]>([])
  const still = useReducedMotion()
  const theme = useTheme()

  useEffect(() => {
    const surface = canvas.current!
    const area = surface.parentElement!
    const context = surface.getContext('2d')!
    const styles = getComputedStyle(document.documentElement)
    const paints = colors.map((name) => styles.getPropertyValue(name).trim())
    let [width, height, frame, before, scrolled] = [0, 0, 0, 0, window.scrollY]
    let last: { x: number; y: number; time: number } | null = null

    function measure() {
      const ratio = Math.min(devicePixelRatio, 2)
      const wide = width
      width = area.clientWidth
      height = area.clientHeight
      surface.width = width * ratio
      surface.height = height * ratio
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      if (!petals.current.length) {
        petals.current = Array.from({ length: width < 700 ? 18 : 34 }, (_, i) => {
          const rest = 0.66 + Math.random() * 0.3
          return {
            x: Math.random() * width,
            y: still ? rest * height : -40 - Math.random() * height * 0.75,
            rest,
            dx: 0,
            dy: 40,
            angle: Math.random() * 6.28,
            spin: Math.random() - 0.5,
            size: 7 + Math.random() * 8,
            color: i % colors.length,
            sway: Math.random() * 6.28,
          }
        })
      } else if (wide) petals.current.forEach((petal) => (petal.x *= width / wide))
      wake()
    }

    function draw(stamp: number) {
      const step = Math.min(0.04, (stamp - before) / 1000)
      before = stamp
      let moving = false
      context.clearRect(0, 0, width, height)
      for (const petal of petals.current) {
        const floor = petal.rest * height
        const falling = petal.y < floor - 1 || Math.abs(petal.dx) > 3 || petal.dy < -3
        if (falling && !still) {
          moving = true
          petal.sway += step * 1.7
          petal.dx += (Math.sin(petal.sway) * 26 - petal.dx) * step * 1.3
          petal.dy += (petal.y < floor ? 74 - petal.dy : -petal.dy * 5) * step * 1.5
          petal.x += petal.dx * step
          petal.y = Math.min(floor, petal.y + petal.dy * step)
          petal.angle += (petal.spin + petal.dx * 0.02) * step
          if (petal.y >= floor) petal.dx *= 1 - Math.min(1, step * 6)
          if (petal.x < -20) petal.x = width + 18
          if (petal.x > width + 20) petal.x = -18
        } else if (petal.y > floor) petal.y = floor
        context.save()
        context.translate(petal.x, petal.y)
        context.rotate(petal.angle)
        context.scale(1, 0.72 + 0.28 * Math.sin(petal.sway))
        context.fillStyle = paints[petal.color]
        context.fill(shape(petal.size))
        context.restore()
      }
      frame = moving ? requestAnimationFrame(draw) : 0
    }

    function wake() {
      if (frame) return
      before = performance.now()
      frame = requestAnimationFrame(draw)
    }

    function push(x: number, y: number, right: number, down: number, reach: number) {
      for (const petal of petals.current) {
        const [ax, ay] = [petal.x - x, petal.y - y]
        const near = Math.exp(-(ax * ax + ay * ay) / (reach * reach))
        if (near < 0.04) continue
        petal.dx += near * (right + ax * 1.6)
        petal.dy += near * (down + ay * 0.8 - 90)
        petal.spin = Math.max(-5, Math.min(5, petal.spin + near * (Math.random() - 0.5) * 4))
      }
      wake()
    }

    function move(event: PointerEvent) {
      const box = area.getBoundingClientRect()
      const now = { x: event.clientX - box.left, y: event.clientY - box.top, time: event.timeStamp }
      if (last && now.time - last.time < 90) push(now.x, now.y, (now.x - last.x) * 3, (now.y - last.y) * 3, 110)
      last = now
    }

    function tap(event: PointerEvent) {
      const box = area.getBoundingClientRect()
      push(event.clientX - box.left, event.clientY - box.top, 0, -260, 230)
    }

    function scroll() {
      const by = Math.max(-60, Math.min(60, window.scrollY - scrolled))
      scrolled = window.scrollY
      if (scrolled > height || Math.abs(by) < 4) return
      petals.current.forEach((petal) => (petal.dy -= Math.abs(by) * (0.6 + Math.random())))
      wake()
    }

    const size = new ResizeObserver(measure)
    size.observe(area)
    if (!still) {
      area.addEventListener('pointermove', move)
      area.addEventListener('pointerdown', tap)
      window.addEventListener('scroll', scroll, { passive: true })
    }
    return () => {
      size.disconnect()
      cancelAnimationFrame(frame)
      area.removeEventListener('pointermove', move)
      area.removeEventListener('pointerdown', tap)
      window.removeEventListener('scroll', scroll)
    }
  }, [still, theme])

  return <canvas ref={canvas} aria-hidden className="pointer-events-none absolute inset-0 size-full" />
}
