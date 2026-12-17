import { motion } from 'motion/react'
import type { ReactNode } from 'react'

const ease = [0.22, 0.7, 0.2, 1] as const
const viewport = { once: true, margin: '0px 0px -12% 0px' }

type Props = { children: ReactNode; delay?: number; className?: string; as?: 'div' | 'li' }

export function Reveal({ children, delay = 0, className, as = 'div' }: Props) {
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewport}
      transition={{ duration: 0.8, ease, delay }}
    >
      {children}
    </Tag>
  )
}

export function Unveil({ children, delay = 0, className = '', as = 'div' }: Props) {
  const Tag = motion[as]
  return (
    <Tag className={`overflow-hidden ${className}`} initial="covered" whileInView="shown" viewport={viewport}>
      <motion.div
        variants={{
          covered: { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.12 },
          shown: { clipPath: 'inset(0% 0% 0% 0%)', scale: 1 },
        }}
        transition={{ duration: 1.1, ease, delay }}
      >
        {children}
      </motion.div>
    </Tag>
  )
}
