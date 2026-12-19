import { openChat } from './signals'

export function goTo(hash: string, behavior: 'page' | 'smooth' = 'page') {
  if (hash === '#chat') {
    openChat()
    return true
  }
  const section = document.getElementById(hash.slice(1))
  if (!section) return false
  const root = document.documentElement
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  const show = (scroll: ScrollBehavior) => {
    section.scrollIntoView({ behavior: scroll })
    section.tabIndex = -1
    section.focus({ preventScroll: true })
  }
  if (location.hash !== hash) history.pushState(null, '', hash)
  if (calm || behavior === 'smooth' || !document.startViewTransition) {
    show(calm || behavior === 'page' ? 'instant' : 'smooth')
    return true
  }
  root.dataset.move = section.getBoundingClientRect().top > 0 ? 'forward' : 'back'
  document.startViewTransition(() => show('instant')).finished.finally(() => delete root.dataset.move)
  return true
}
