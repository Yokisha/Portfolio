import { motion } from 'motion/react'
import type { ReactNode } from 'react'

const ease = [0.22, 0.7, 0.2, 1] as const
const viewport = { once: true, margin: '0px 0px -12% 0px' }

type Props = { children: ReactNode; delay?: number; className?: string; as?: 'div' | 'li' }

const hidden = { opacity: 0, y: 16 }
const shown = { opacity: 1, y: 0 }

export function Reveal({ children, delay = 0, className, as = 'div' }: Props) {
  const Tag = motion[as]
  return (
    <Tag className={className} initial={hidden} whileInView={shown} viewport={viewport} transition={{ duration: 0.6, ease, delay }}>
      {children}
    </Tag>
  )
}

export function Unveil({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={`overflow-hidden ${className}`}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={viewport}
      transition={{ duration: 0.6, ease }}
    >
      {children}
    </motion.div>
  )
}
