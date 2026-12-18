import { useReducedMotion } from 'motion/react'
import { useEffect, useRef } from 'react'
import { useTheme } from '../hooks/useTheme'

type Flower = { x: number; y: number; rest: number; dx: number; dy: number; angle: number; spin: number; size: number; color: number; sway: number }

const colors = ['--flower-1', '--flower-2', '--flower-3', '--flower-4']

function drawFlower(context: CanvasRenderingContext2D, size: number, paint: string, heart: string) {
  context.fillStyle = paint
  for (let i = 0; i < 5; i++) {
    context.rotate((Math.PI * 2) / 5)
    context.beginPath()
    context.ellipse(0, -size * 0.58, size * 0.34, size * 0.46, 0, 0, Math.PI * 2)
    context.fill()
  }
  context.fillStyle = heart
  context.beginPath()
  context.arc(0, 0, size * 0.22, 0, Math.PI * 2)
  context.fill()
}

export default function Flowers() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const flowers = useRef<Flower[]>([])
  const still = useReducedMotion()
  const theme = useTheme()

  useEffect(() => {
    const surface = canvas.current!
    const area = surface.parentElement!
    const context = surface.getContext('2d')!
    const styles = getComputedStyle(document.documentElement)
    const paints = colors.map((name) => styles.getPropertyValue(name).trim())
    const heart = styles.getPropertyValue('--flower-heart').trim()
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
      if (!flowers.current.length) {
        flowers.current = Array.from({ length: width < 700 ? 12 : 22 }, (_, i) => {
          const rest = 0.66 + Math.random() * 0.3
          return {
            x: Math.random() * width,
            y: still ? rest * height : -40 - Math.random() * height * 0.75,
            rest,
            dx: 0,
            dy: 40,
            angle: Math.random() * 6.28,
            spin: Math.random() - 0.5,
            size: 9 + Math.random() * 8,
            color: i % colors.length,
            sway: Math.random() * 6.28,
          }
        })
      } else if (wide) flowers.current.forEach((flower) => (flower.x *= width / wide))
      wake()
    }

    function draw(stamp: number) {
      const step = Math.min(0.04, (stamp - before) / 1000)
      before = stamp
      let moving = false
      context.clearRect(0, 0, width, height)
      for (const flower of flowers.current) {
        const floor = flower.rest * height
        const falling = flower.y < floor - 1 || Math.abs(flower.dx) > 3 || flower.dy < -3
        if (falling && !still) {
          moving = true
          flower.sway += step * 1.7
          flower.dx += (Math.sin(flower.sway) * 26 - flower.dx) * step * 1.3
          flower.dy += (flower.y < floor ? 74 - flower.dy : -flower.dy * 5) * step * 1.5
          flower.x += flower.dx * step
          flower.y = Math.min(floor, flower.y + flower.dy * step)
          flower.angle += (flower.spin + flower.dx * 0.02) * step
          if (flower.y >= floor) flower.dx *= 1 - Math.min(1, step * 6)
          if (flower.x < -20) flower.x = width + 18
          if (flower.x > width + 20) flower.x = -18
        } else if (flower.y > floor) flower.y = floor
        context.save()
        context.translate(flower.x, flower.y)
        context.rotate(flower.angle)
        context.scale(1, 0.72 + 0.28 * Math.sin(flower.sway))
        drawFlower(context, flower.size, paints[flower.color], heart)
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
      for (const flower of flowers.current) {
        const [ax, ay] = [flower.x - x, flower.y - y]
        const near = Math.exp(-(ax * ax + ay * ay) / (reach * reach))
        if (near < 0.04) continue
        flower.dx += near * (right + ax * 1.6)
        flower.dy += near * (down + ay * 0.8 - 90)
        flower.spin = Math.max(-5, Math.min(5, flower.spin + near * (Math.random() - 0.5) * 4))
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
      flowers.current.forEach((flower) => (flower.dy -= Math.abs(by) * (0.6 + Math.random())))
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
