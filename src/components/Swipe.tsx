import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useReducedMotion } from 'motion/react'
import { Children, useEffect, useRef, useState, type ReactNode, type UIEvent } from 'react'

type Props = { label: string; children: ReactNode; as?: 'div' | 'ul'; className?: string; wrapper?: string }

const arrow = 'grid size-11 place-items-center rounded-full border border-soft text-ink transition active:scale-90 active:bg-button active:text-on-button disabled:opacity-35'

export function Swipe({ label, children, as: Tag = 'div', className = '', wrapper = '' }: Props) {
  const track = useRef<HTMLElement | null>(null)
  const [current, setCurrent] = useState(0)
  const still = useReducedMotion()
  const count = Children.count(children)

  useEffect(() => {
    const element = track.current
    const slide = element?.children[current] as HTMLElement | undefined
    if (!element || !slide) return
    const fit = new ResizeObserver(() => element.style.setProperty('--slide', `${slide.offsetHeight}px`))
    fit.observe(slide)
    return () => fit.disconnect()
  }, [current])

  function step(element: HTMLElement) {
    const [first, second] = element.children as unknown as HTMLElement[]
    return second ? second.offsetLeft - first.offsetLeft : element.clientWidth
  }

  function follow(event: UIEvent<HTMLElement>) {
    const element = event.currentTarget
    const ended = element.scrollLeft + element.clientWidth >= element.scrollWidth - 4
    setCurrent(ended ? count - 1 : Math.min(count - 1, Math.round(element.scrollLeft / step(element))))
  }

  function show(index: number) {
    const element = track.current
    element?.scrollTo({ left: step(element) * index, behavior: still ? 'instant' : 'smooth' })
  }

  return (
    <div role="group" aria-label={label} className={wrapper}>
      <Tag
        ref={(element: HTMLElement | null) => {
          track.current = element
        }}
        onScroll={follow}
        className={`swipe ${className}`}
      >
        {children}
      </Tag>
      <div className="mt-4 flex items-center justify-between md:hidden">
        <div aria-hidden className="flex items-center gap-2">
          {Array.from({ length: count }, (_, index) => (
            <span key={index} className={`h-2 rounded-full transition-all duration-300 ${index === current ? 'w-7 bg-fluid' : 'w-2 bg-fluid/30'}`} />
          ))}
        </div>
        <div className="flex gap-2">
          <button type="button" aria-label="Previous" disabled={current === 0} onClick={() => show(current - 1)} className={arrow}>
            <ArrowLeft aria-hidden size={19} />
          </button>
          <button type="button" aria-label="Next" disabled={current === count - 1} onClick={() => show(current + 1)} className={arrow}>
            <ArrowRight aria-hidden size={19} />
          </button>
        </div>
      </div>
    </div>
  )
}
