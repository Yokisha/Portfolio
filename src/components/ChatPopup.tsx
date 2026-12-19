import { MessageCircleHeart, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { useConversation } from '../lib/conversation'
import { signals } from '../lib/signals'

const Companion = lazy(() => import('./Companion'))

const pop = {
  initial: { opacity: 0, y: 28, scale: 0.9 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: 20, scale: 0.94, transition: { duration: 0.18 } },
  transition: { type: 'spring', stiffness: 260, damping: 24 },
} as const

export default function ChatPopup() {
  const [view, setView] = useState<'closed' | 'preview' | 'chat'>(() => (location.hash === '#chat' ? 'chat' : 'closed'))
  const { urgent } = useConversation()
  const panel = useRef<HTMLElement>(null)
  const launcher = useRef<HTMLButtonElement>(null)
  const opener = useRef<HTMLElement | null>(null)

  const open = useCallback(() => {
    if (document.activeElement instanceof HTMLElement) opener.current = document.activeElement
    setView('chat')
  }, [])

  useEffect(() => {
    signals.addEventListener('chat', open)
    return () => signals.removeEventListener('chat', open)
  }, [open])

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!document.querySelector('[role=dialog]')) setView((now) => (now === 'closed' ? 'preview' : now))
    }, 700)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (view !== 'preview') return
    const timer = setTimeout(() => setView((now) => (now === 'preview' ? 'closed' : now)), 5000)
    return () => clearTimeout(timer)
  }, [view])

  const stay = () => setView((now) => (now === 'preview' ? 'chat' : now))

  const focusBack = useCallback(() => {
    requestAnimationFrame(() => (launcher.current?.offsetParent ? launcher : opener).current?.focus({ preventScroll: true }))
  }, [])

  function close() {
    setView('closed')
    focusBack()
  }

  const shown = view !== 'closed'
  useEffect(() => {
    if (!shown || urgent) return
    const start = window.scrollY
    function hide() {
      if (Math.abs(window.scrollY - start) < 60) return
      const field = panel.current?.querySelector('input, textarea') as HTMLInputElement | null
      const typing = field === document.activeElement && matchMedia('(pointer: coarse)').matches
      if (field?.value || typing) return
      const inside = panel.current?.contains(document.activeElement)
      setView('closed')
      if (inside) focusBack()
    }
    window.addEventListener('scroll', hide, { passive: true })
    return () => window.removeEventListener('scroll', hide)
  }, [shown, urgent, focusBack])

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex flex-col items-end gap-3 md:inset-x-auto md:right-6 md:bottom-6 md:z-30 print:hidden">
      <AnimatePresence mode="popLayout">
        {view !== 'closed' && (
          <motion.section
            key="chat"
            {...pop}
            ref={panel}
            tabIndex={-1}
            aria-label="Mental Health Chatbot"
            onAnimationStart={() => view === 'chat' && !panel.current?.contains(document.activeElement) && panel.current?.focus({ preventScroll: true })}
            onKeyDown={(event) => event.key === 'Escape' && close()}
            onPointerDown={stay}
            onFocusCapture={stay}
            className={`pointer-events-auto flex w-full origin-bottom flex-col overflow-hidden rounded-t-2xl border border-line bg-page pb-[env(safe-area-inset-bottom)] shadow-2xl transition-[height] duration-300 focus:outline-none md:h-[min(40rem,calc(100dvh-6.5rem))] md:w-[25rem] md:origin-bottom-right md:rounded-2xl md:pb-0 ${view === 'preview' ? 'h-[min(31rem,72dvh)] max-[359px]:h-[calc(100dvh-2.5rem)]' : 'h-[calc(100dvh-2.5rem)]'}`}
          >
            <header className="flex items-center justify-between border-b border-line bg-dawn py-2 pr-2 pl-5">
              <p className="title text-[1.2rem]">Mental Health Chatbot</p>
              <button type="button" onClick={close} aria-label="Close the chat" className="grid size-11 place-items-center rounded-full hover:bg-page/50">
                <X aria-hidden size={20} />
              </button>
            </header>
            <Suspense fallback={<div className="flex-1" />}>
              <Companion />
            </Suspense>
          </motion.section>
        )}
        {view === 'closed' && (
          <motion.button
            key="launcher"
            ref={launcher}
            type="button"
            onClick={open}
            aria-label="Talk to my chatbot"
            title="Talk to my chatbot"
            initial={{ opacity: 0, y: 90 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 90 }}
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 320, damping: 20 }}
            className="pointer-events-auto relative hidden rounded-full border border-fluid/25 bg-dawn p-1.5 shadow-lg md:block"
          >
            <motion.span
              aria-hidden
              className="grid size-11 place-items-center rounded-full bg-button text-on-button"
              animate={{ rotate: [0, -12, 10, -6, 0] }}
              transition={{ duration: 0.8, repeat: Infinity, repeatDelay: 5 }}
            >
              <MessageCircleHeart size={25} />
            </motion.span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  )
}
