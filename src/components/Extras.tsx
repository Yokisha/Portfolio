import { lazy, Suspense, useEffect, useState } from 'react'
import { signals } from '../lib/signals'

const Palette = lazy(() => import('./Palette').then((module) => ({ default: module.Palette })))

const SECRET = 'pokhara'
const typing = (target: EventTarget | null) =>
  target instanceof HTMLElement && (target.isContentEditable || target.matches('input, textarea, select'))

function useGoldenHour() {
  useEffect(() => {
    let typed = ''
    let timer = 0
    const root = document.documentElement
    function listen(event: KeyboardEvent) {
      if (typing(event.target) || event.metaKey || event.ctrlKey || event.altKey || event.key.length !== 1) return
      typed = (typed + event.key.toLowerCase()).slice(-SECRET.length)
      if (typed !== SECRET) return
      typed = ''
      clearTimeout(timer)
      root.dataset.golden = ''
      timer = window.setTimeout(() => delete root.dataset.golden, 4000)
    }
    window.addEventListener('keydown', listen)
    return () => {
      window.removeEventListener('keydown', listen)
      clearTimeout(timer)
      delete root.dataset.golden
    }
  }, [])
}

export default function Extras() {
  const [open, setOpen] = useState(false)
  const [used, setUsed] = useState(false)
  const [message, setMessage] = useState('')
  useGoldenHour()

  useEffect(() => {
    let timer = 0
    const show = () => {
      setUsed(true)
      setOpen(true)
    }
    const press = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== 'k' || !(event.metaKey || event.ctrlKey) || event.shiftKey || event.altKey) return
      event.preventDefault()
      if (!document.querySelector('[role=dialog]')) show()
    }
    const say = (event: Event) => {
      clearTimeout(timer)
      setMessage((event as CustomEvent<string>).detail)
      timer = window.setTimeout(() => setMessage(''), 2500)
    }
    window.addEventListener('keydown', press)
    signals.addEventListener('palette', show)
    signals.addEventListener('toast', say)
    return () => {
      window.removeEventListener('keydown', press)
      signals.removeEventListener('palette', show)
      signals.removeEventListener('toast', say)
      clearTimeout(timer)
    }
  }, [])

  return (
    <>
      {used && (
        <Suspense>
          <Palette open={open} onOpenChange={setOpen} />
        </Suspense>
      )}
      <p
        role="status"
        className={`pointer-events-none fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full px-5 py-2.5 text-[15px] font-medium transition-opacity duration-200 ${message ? 'bg-button text-on-button opacity-100' : 'opacity-0'}`}
      >
        {message}
      </p>
    </>
  )
}
