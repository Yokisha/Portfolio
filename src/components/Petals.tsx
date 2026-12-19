import { useReducedMotion } from 'motion/react'
import { useEffect, useRef } from 'react'
import { useTheme } from '../hooks/useTheme'

type Petal = { x: number; y: number; dx: number; dy: number; fall: number; angle: number; spin: number; roll: number; turn: number; size: number; kind: number; age: number; front: boolean }

const SPRITE = 96
const between = (low: number, high: number) => low + Math.random() * (high - low)

function trace(brush: CanvasRenderingContext2D, lean: number) {
  brush.beginPath()
  brush.moveTo(-6, 40)
  brush.bezierCurveTo(-20, 32, -36 + lean, 14, -34 + lean, -8)
  brush.bezierCurveTo(-32 + lean, -30, -14, -42, 2 + lean, -41)
  brush.bezierCurveTo(20, -40, 35 + lean, -26, 34 + lean, -5)
  brush.bezierCurveTo(33, 15, 19, 33, 6, 40)
  brush.quadraticCurveTo(0, 43, -6, 40)
  brush.closePath()
}

function makeSprite(tip: string, base: string, lean: number, under: boolean) {
  const sprite = document.createElement('canvas')
  sprite.width = sprite.height = SPRITE
  const brush = sprite.getContext('2d')!
  brush.translate(SPRITE / 2, SPRITE / 2)
  trace(brush, lean)
  const wash = brush.createLinearGradient(-8, -40, 8, 42)
  wash.addColorStop(0, tip)
  wash.addColorStop(under ? 0.1 : 0.45, tip)
  wash.addColorStop(1, base)
  brush.fillStyle = wash
  brush.fill()
  brush.clip()
  const fold = brush.createLinearGradient(-30, 0, 30, 0)
  fold.addColorStop(0, 'rgb(255 255 255 / 0.28)')
  fold.addColorStop(0.45, 'rgb(255 255 255 / 0)')
  fold.addColorStop(1, 'rgb(8 45 60 / 0.16)')
  brush.fillStyle = fold
  brush.fillRect(-48, -48, 96, 96)
  brush.strokeStyle = base
  brush.globalAlpha = 0.22
  for (const bend of [-15, -6, 4, 14]) {
    brush.beginPath()
    brush.moveTo(0, 42)
    brush.quadraticCurveTo(bend * 1.3, 10, bend + lean, -28)
    brush.stroke()
  }
  return sprite
}

export default function Petals() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const above = useRef<HTMLCanvasElement>(null)
  const petals = useRef<Petal[]>([])
  const still = useReducedMotion()
  const theme = useTheme()

  useEffect(() => {
    const surface = canvas.current
    const cover = above.current
    if (!surface || !cover || still) return
    const back = surface.getContext('2d')!
    const front = cover.getContext('2d')!
    const styles = getComputedStyle(document.documentElement)
    const colour = (name: string) => styles.getPropertyValue(name).trim()
    const sprites = [1, 2, 3].map((n) =>
      [false, true].map((under) => makeSprite(colour(`--petal-${n}`), colour(`--petal-${n}-base`), (n - 2) * 4, under)),
    )
    let [width, height, frame, before, scrolled] = [0, 0, 0, 0, window.scrollY]
    let covered = false
    let rest = 0
    let last: { x: number; y: number; time: number } | null = null

    function measure() {
      const ratio = Math.min(devicePixelRatio, 2)
      const wide = width
      width = surface!.clientWidth
      height = surface!.clientHeight
      for (const context of [back, front]) {
        context.canvas.width = width * ratio
        context.canvas.height = height * ratio
        context.setTransform(ratio, 0, 0, ratio, 0, 0)
      }
      if (wide) petals.current.forEach((petal) => (petal.x *= width / wide))
      wake()
    }

    function add(x: number, y: number, dx: number, dy: number, front = false) {
      petals.current.push({
        x,
        y,
        dx,
        dy,
        fall: between(42, 78),
        angle: between(0, 6.28),
        spin: between(-0.5, 0.5),
        roll: between(0, 6.28),
        turn: between(0.7, 1.7),
        size: between(12, width < 700 ? 27 : 36),
        kind: Math.floor(Math.random() * 3),
        age: 0,
        front,
      })
    }

    function flurry() {
      const small = width < 700
      const count = Math.min(small ? 16 : 32, (small ? 30 : 64) - petals.current.length)
      for (let i = 0; i < count; i++) add(Math.random() * width, height * (0.5 - (1.5 * (i + Math.random())) / count), 0, 50)
      wake()
    }

    function draw(stamp: number) {
      const step = Math.min(0.04, (stamp - before) / 1000)
      before = stamp
      rest -= step
      if (rest < 0 && petals.current.length < (width < 700 ? 14 : 28)) {
        rest = between(0.2, 0.7)
        add(Math.random() * width, -36, 0, 40)
      }
      back.clearRect(0, 0, width, height)
      if (covered) front.clearRect(0, 0, width, height)
      covered = false
      petals.current = petals.current.filter((petal) => petal.y < height + 40)
      for (const petal of petals.current) {
        petal.age += step
        petal.roll += petal.turn * step
        const drift = Math.sin(petal.roll * 0.9) * 34 + 9
        petal.dx += (drift - petal.dx) * step * 1.4
        petal.dy += (petal.fall * (1 + 0.3 * Math.cos(petal.roll * 1.8)) - petal.dy) * step * 1.6
        petal.x += petal.dx * step
        petal.y += petal.dy * step
        petal.spin *= 1 - step * 0.4
        petal.angle += (petal.spin + petal.dx * 0.012) * step
        if (petal.x < -30) petal.x = width + 28
        if (petal.x > width + 30) petal.x = -28
        const face = Math.cos(petal.roll)
        const context = petal.front ? front : back
        covered ||= petal.front
        context.save()
        context.globalAlpha = petal.front ? 1 : Math.min(1, petal.age)
        context.translate(petal.x, petal.y)
        context.rotate(petal.angle)
        context.scale(0.25 + 0.75 * Math.abs(face), 1)
        context.drawImage(sprites[petal.kind][face < 0 ? 1 : 0], -petal.size / 2, -petal.size / 2, petal.size, petal.size)
        context.restore()
      }
      frame = requestAnimationFrame(draw)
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
        petal.dx += near * (right + ax * 1.4)
        petal.dy += near * (down + ay * 0.8 - 40)
        petal.spin = Math.max(-4, Math.min(4, petal.spin + near * between(-2, 2)))
      }
    }

    function follow(x: number, y: number, time: number) {
      if (last && time - last.time < 90) push(x, y, (x - last.x) * 3, (y - last.y) * 3, 110)
      last = { x, y, time }
    }

    const point = (event: PointerEvent) => event.pointerType !== 'touch' && follow(event.clientX, event.clientY, event.timeStamp)
    const swipe = (event: TouchEvent) => follow(event.touches[0].clientX, event.touches[0].clientY, event.timeStamp)

    function tap(event: PointerEvent) {
      if (surface!.closest('main')?.contains(event.target as Node) !== true) return
      push(event.clientX, event.clientY, 0, -180, 200)
      if (event.pointerType !== 'touch') return
      while (petals.current.length > 40) petals.current.shift()
      for (let i = 0; i < 6; i++) add(event.clientX, event.clientY, between(-150, 150), between(-190, -70), true)
      wake()
    }

    function scroll() {
      const by = Math.max(-80, Math.min(80, window.scrollY - scrolled))
      scrolled = window.scrollY
      for (const petal of petals.current) petal.y = Math.max(-height * 1.2, petal.y - by * (petal.size / 70))
    }

    const size = new ResizeObserver(measure)
    size.observe(surface)
    measure()
    const arrive = new IntersectionObserver((entries) => entries.some((entry) => entry.isIntersecting) && flurry(), {
      rootMargin: '-50% 0px -49% 0px',
    })
    document.querySelectorAll('main > section, main > footer').forEach((section) => arrive.observe(section))
    window.addEventListener('pointermove', point)
    window.addEventListener('pointerdown', tap)
    window.addEventListener('touchmove', swipe, { passive: true })
    window.addEventListener('scroll', scroll, { passive: true })
    return () => {
      size.disconnect()
      arrive.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', point)
      window.removeEventListener('pointerdown', tap)
      window.removeEventListener('touchmove', swipe)
      window.removeEventListener('scroll', scroll)
    }
  }, [still, theme])

  if (still) return null
  return (
    <>
      <canvas ref={canvas} aria-hidden className="pointer-events-none fixed inset-0 -z-1 size-full" />
      <canvas ref={above} aria-hidden className="pointer-events-none fixed inset-0 z-10 size-full" />
    </>
  )
}
