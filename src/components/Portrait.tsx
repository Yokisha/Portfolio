import { Images } from 'lucide-react'
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { useRef, useState, type PointerEvent } from 'react'
import flowers from '../assets/flowers.webp'
import lake from '../assets/lake.webp'
import sun from '../assets/sun.webp'
import view from '../assets/view.webp'

const photos = [
  { src: '/portrait.webp', alt: 'Yokisha Poudel in a long burgundy coat and cream turtleneck' },
  { src: sun, alt: 'Yokisha with eyes closed in warm sunlight' },
  { src: flowers, alt: 'Yokisha smiling with a bouquet of roses' },
  { src: lake, alt: 'Yokisha sitting on a wooden dock beside a green lake' },
  { src: view, alt: 'Yokisha looking out at snow mountains at golden hour' },
]

export function Portrait() {
  const [turn, setTurn] = useState(0)
  const loading = useRef(false)
  const start = useRef<{ x: number; y: number } | null>(null)
  const swiped = useRef(false)
  const still = useReducedMotion()
  const across = useMotionValue(0)
  const down = useMotionValue(0)
  const rotateY = useSpring(across, { stiffness: 160, damping: 18 })
  const rotateX = useSpring(down, { stiffness: 160, damping: 18 })

  function tilt(event: PointerEvent<HTMLButtonElement>) {
    if (still) return
    const box = event.currentTarget.getBoundingClientRect()
    across.set(((event.clientX - box.left) / box.width - 0.5) * 9)
    down.set((0.5 - (event.clientY - box.top) / box.height) * 9)
  }

  function level() {
    across.set(0)
    down.set(0)
  }
  const photo = photos[turn % photos.length]

  function press(event: PointerEvent<HTMLButtonElement>) {
    swiped.current = false
    start.current = event.pointerType === 'mouse' ? null : { x: event.clientX, y: event.clientY }
  }

  function release(event: PointerEvent<HTMLButtonElement>) {
    if (!start.current) return
    const [right, down] = [event.clientX - start.current.x, event.clientY - start.current.y]
    start.current = null
    if (Math.abs(right) < 36 || Math.abs(right) < Math.abs(down)) return
    swiped.current = true
    show(right < 0 ? 1 : photos.length - 1)
  }

  async function show(by: number) {
    if (loading.current) return
    loading.current = true
    const image = new Image()
    image.src = photos[(turn + by) % photos.length].src
    await image.decode().catch(() => undefined)
    loading.current = false
    setTurn(turn + by)
  }

  return (
    <>
    <motion.button
      type="button"
      onClick={() => !swiped.current && show(1)}
      onPointerDown={press}
      onPointerUp={release}
      onPointerMove={tilt}
      onPointerLeave={level}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      aria-label={`Show another photo of Yokisha. Photo ${(turn % photos.length) + 1} of ${photos.length}`}
      whileHover="hover"
      whileTap={{ scale: 0.98 }}
      className="relative block touch-pan-y select-none aspect-[4/5] w-full overflow-hidden rounded-xl max-md:aspect-auto max-md:h-[50svh] max-md:min-h-72"
    >
      <AnimatePresence initial={false}>
        <motion.img
          key={turn}
          src={photo.src}
          alt={photo.alt}
          draggable={false}
          width={960}
          height={1200}
          fetchPriority="high"
          initial={{ clipPath: 'circle(0% at 90% 93%)' }}
          animate={{ clipPath: 'circle(145% at 90% 93%)' }}
          exit={{ opacity: 0.999 }}
          transition={{ duration: still ? 0 : 0.8, ease: [0.5, 0, 0.2, 1] }}
          className="absolute inset-0 size-full object-cover object-[42%_50%] max-md:object-[42%_25%]"
        />
      </AnimatePresence>
      <span className="absolute right-4 bottom-4 flex items-center gap-2 rounded-full bg-button px-4 py-2.5 text-[15px] font-medium text-on-button dark:bg-page dark:text-ink">
        <motion.span variants={{ hover: { rotate: [0, -14, 12, 0] } }} transition={{ duration: 0.5 }}>
          <Images aria-hidden size={18} />
        </motion.span>
        More of me
      </span>
    </motion.button>
    <div aria-hidden className="mt-3 flex justify-end md:mt-4 gap-2 pr-1">
      {photos.map(({ src }, index) => (
        <span
          key={src}
          className={`size-2 rounded-full border border-fluid transition-colors duration-300 ${index === turn % photos.length ? 'bg-fluid' : ''}`}
        />
      ))}
    </div>
    </>
  )
}
