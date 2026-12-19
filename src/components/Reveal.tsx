import { motion } from 'motion/react'
import type { ReactNode } from 'react'

const ease = [0.22, 0.7, 0.2, 1] as const
const viewport = { once: true, margin: '0px 0px -12% 0px' }

type From = 'below' | 'left' | 'right'
type Props = { children: ReactNode; delay?: number; className?: string; as?: 'div' | 'li'; from?: From }

const hidden = {
  below: { opacity: 0, x: 0, y: 44, scale: 0.97 },
  left: { opacity: 0, x: -64, y: 20, scale: 0.97 },
  right: { opacity: 0, x: 64, y: 20, scale: 0.97 },
}
const shown = { opacity: 1, x: 0, y: 0, scale: 1 }

export function Reveal({ children, delay = 0, className, as = 'div', from = 'below' }: Props) {
  const Tag = motion[as]
  return (
    <Tag className={className} initial={hidden[from]} whileInView={shown} viewport={viewport} transition={{ duration: 0.85, ease, delay }}>
      {children}
    </Tag>
  )
}

export function Unveil({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={`overflow-hidden ${className}`}
      initial={{ opacity: 0, scale: 0.95, clipPath: 'inset(12% 8% 12% 8% round 12px)' }}
      whileInView={{ opacity: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0% round 0px)' }}
      viewport={viewport}
      transition={{ duration: 0.95, ease }}
    >
      {children}
    </motion.div>
  )
}
