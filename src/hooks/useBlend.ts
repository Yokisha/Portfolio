import { useEffect, type RefObject } from 'react'
import { useTheme } from './useTheme'

export function useBlend(bar: RefObject<HTMLElement | null>, edge: 'top' | 'bottom') {
  const theme = useTheme()

  useEffect(() => {
    const element = bar.current
    const main = document.getElementById('main')
    if (!element || !main) return

    function paint() {
      const line = edge === 'top' ? element!.offsetHeight : innerHeight - element!.offsetHeight
      for (const section of main!.querySelectorAll('.flow')) {
        const { top, bottom, height } = section.getBoundingClientRect()
        if (bottom <= line) continue
        const share = Math.min(1, Math.max(0, (line - top) / height)) * 100
        const style = getComputedStyle(section)
        element!.style.setProperty(
          'background-color',
          `color-mix(in srgb, ${style.getPropertyValue('--to')} ${share.toFixed(2)}%, ${style.getPropertyValue('--from')})`,
        )
        return
      }
    }

    const size = new ResizeObserver(paint)
    size.observe(main)
    window.addEventListener('scroll', paint, { passive: true })
    window.addEventListener('resize', paint)
    paint()
    return () => {
      size.disconnect()
      window.removeEventListener('scroll', paint)
      window.removeEventListener('resize', paint)
    }
  }, [bar, edge, theme])
}
