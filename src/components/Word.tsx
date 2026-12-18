import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from 'motion/react'
import { useRef } from 'react'

const FAR = -9999

function Letter({ letter, pointer }: { letter: string; pointer: MotionValue<number> }) {
  const place = useRef<HTMLSpanElement>(null)
  const target = useTransform(pointer, (x) => {
    if (x === FAR || !place.current) return 0
    const { left, width } = place.current.getBoundingClientRect()
    return -width * 0.2 * Math.exp(-(((x - left - width / 2) / (width * 1.1)) ** 2))
  })
  const y = useSpring(target, { stiffness: 320, damping: 15 })
  return (
    <motion.span ref={place} className="inline-block" style={{ y }}>
      {letter}
    </motion.span>
  )
}

export function Word({ text }: { text: string }) {
  const pointer = useMotionValue(FAR)
  const still = useReducedMotion()
  return (
    <span
      className="inline-block touch-pan-y"
      onPointerDown={(event) => !still && pointer.set(event.clientX)}
      onPointerMove={(event) => !still && pointer.set(event.clientX)}
      onPointerLeave={() => pointer.set(FAR)}
    >
      {[...text].map((letter, index) => (
        <Letter key={index} letter={letter} pointer={pointer} />
      ))}
    </span>
  )
}
