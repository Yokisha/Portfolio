import { useSyncExternalStore } from 'react'
import { flushSync } from 'react-dom'

type Theme = 'light' | 'dark'

const listeners = new Set<() => void>()
const current = () => document.documentElement.dataset.theme as Theme

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function toggleTheme(from?: HTMLElement) {
  const next: Theme = current() === 'dark' ? 'light' : 'dark'
  const apply = () => {
    document.documentElement.dataset.theme = next
    localStorage.setItem('colour-theme', next)
    flushSync(() => listeners.forEach((listener) => listener()))
  }
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    apply()
    return
  }
  const box = from?.getBoundingClientRect()
  const x = box ? box.left + box.width / 2 : innerWidth / 2
  const y = box ? box.top + box.height / 2 : 0
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
  document.startViewTransition(apply).ready.then(() => {
    document.documentElement.animate(
      { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 550, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' },
    )
  })
}

export const useTheme = () => useSyncExternalStore(subscribe, current)
