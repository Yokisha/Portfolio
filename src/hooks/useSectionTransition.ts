import { useEffect } from 'react'

export function useSectionTransition() {
  useEffect(() => {
    function follow(event: MouseEvent) {
      if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]')
      const section = link && document.getElementById(link.hash.slice(1))
      if (!section) return
      event.preventDefault()

      const root = document.documentElement
      const show = () => {
        section.scrollIntoView({ behavior: 'instant' })
        section.tabIndex = -1
        section.focus({ preventScroll: true })
      }
      history.pushState(null, '', link.hash)
      if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
        show()
        return
      }
      root.dataset.move = section.getBoundingClientRect().top > 0 ? 'forward' : 'back'
      document.startViewTransition(show).finished.finally(() => delete root.dataset.move)
    }
    document.addEventListener('click', follow)
    return () => document.removeEventListener('click', follow)
  }, [])
}
