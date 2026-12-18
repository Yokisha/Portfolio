import { useInView } from 'motion/react'
import { Suspense, useRef, type ReactNode } from 'react'

export function WhenNear({ children, className }: { children: ReactNode; className?: string }) {
  const place = useRef<HTMLDivElement>(null)
  const near = useInView(place, { once: true, margin: '200px 0px' })
  return (
    <div ref={place} className={className}>
      {near && <Suspense>{children}</Suspense>}
    </div>
  )
}
