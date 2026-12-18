import { useSyncExternalStore } from 'react'
import { projects, type ProjectId } from '../data/content'

const PREFIX = '#project-'
const CHANGE = 'projectlink'

export function linkedProject(): ProjectId | null {
  const id = location.hash.startsWith(PREFIX) ? location.hash.slice(PREFIX.length) : ''
  return Object.hasOwn(projects, id) ? (id as ProjectId) : null
}

function subscribe(listener: () => void) {
  const events = [CHANGE, 'popstate', 'hashchange']
  events.forEach((event) => window.addEventListener(event, listener))
  return () => events.forEach((event) => window.removeEventListener(event, listener))
}

export const useLinkedProject = () => useSyncExternalStore(subscribe, linkedProject)

export function openProject(id: ProjectId, surprise = false) {
  const state = { project: true, surprise }
  if (linkedProject()) history.replaceState({ ...history.state, surprise }, '', PREFIX + id)
  else {
    history.scrollRestoration = 'manual'
    history.pushState(state, '', PREFIX + id)
    window.addEventListener('popstate', () => setTimeout(() => (history.scrollRestoration = 'auto')), { once: true })
  }
  window.dispatchEvent(new Event(CHANGE))
}

export function closeProject() {
  if (history.state?.project) {
    history.back()
    return
  }
  history.replaceState(null, '', location.pathname + location.search)
  window.dispatchEvent(new Event(CHANGE))
}
