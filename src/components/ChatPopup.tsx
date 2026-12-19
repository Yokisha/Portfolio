import { MessageCircleHeart, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { signals } from '../lib/signals'

const Companion = lazy(() => import('./Companion'))

const KEY = 'chat-invited'
const pop = {
  initial: { opacity: 0, y: 28, scale: 0.9 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: 20, scale: 0.94, transition: { duration: 0.18 } },
  transition: { type: 'spring', stiffness: 260, damping: 24 },
} as const

function invited() {
  try {
    return sessionStorage.getItem(KEY) !== null
  } catch {
    return false
  }
}

function remember() {
  try {
    sessionStorage.setItem(KEY, '1')
  } catch {
    return
  }
}

export default function ChatPopup() {
  const [view, setView] = useState<'closed' | 'invite' | 'chat'>(() => (location.hash === '#chat' ? 'chat' : 'closed'))
  const panel = useRef<HTMLElement>(null)
  const launcher = useRef<HTMLButtonElement>(null)

  const open = useCallback(() => {
    remember()
    setView('chat')
  }, [])

  useEffect(() => {
    signals.addEventListener('chat', open)
    return () => signals.removeEventListener('chat', open)
  }, [open])

  useEffect(() => {
    if (invited()) return
    const timer = setTimeout(() => {
      remember()
      setView((now) => (now === 'closed' ? 'invite' : now))
    }, 5000)
    return () => clearTimeout(timer)
  }, [])

  function close() {
    setView('closed')
    requestAnimationFrame(() => launcher.current?.focus({ preventScroll: true }))
  }

  return (
    <div className="pointer-events-none fixed inset-x-3 bottom-3 z-30 flex flex-col items-end gap-3 sm:inset-x-auto sm:right-6 sm:bottom-6 print:hidden">
      <AnimatePresence mode="popLayout">
        {view === 'invite' && (
          <motion.section
            key="invite"
            {...pop}
            role="status"
            className="pointer-events-auto relative w-full max-w-[21rem] origin-bottom-right rounded-2xl rounded-br-md border border-line bg-page p-5 shadow-2xl"
          >
            <button type="button" onClick={close} aria-label="Dismiss" className="absolute top-2 right-2 grid size-10 place-items-center rounded-full text-soft hover:text-ink">
              <X aria-hidden size={18} />
            </button>
            <p className="title pr-8 text-[1.3rem]">How are you, really?</p>
            <p className="mt-2">Would you like to try my mental health chatbot? You can talk, ask a question, or just breathe for a minute.</p>
            <div className="mt-4 flex flex-wrap items-center gap-x-5">
              <button type="button" onClick={open} className="button min-h-11 px-5">
                Yes, let’s talk
              </button>
              <button type="button" onClick={close} className="link min-h-11 font-medium">
                Maybe later
              </button>
            </div>
          </motion.section>
        )}
        {view === 'chat' && (
          <motion.section
            key="chat"
            {...pop}
            ref={panel}
            tabIndex={-1}
            aria-label="Mental Health Chatbot"
            onAnimationStart={() => !panel.current?.contains(document.activeElement) && panel.current?.focus({ preventScroll: true })}
            onKeyDown={(event) => event.key === 'Escape' && close()}
            className="pointer-events-auto flex h-[min(40rem,calc(100dvh-6.5rem))] w-full origin-bottom-right flex-col overflow-hidden rounded-2xl border border-line bg-page shadow-2xl focus:outline-none sm:w-[25rem]"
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
        {view !== 'chat' && (
          <motion.button
            key="launcher"
            ref={launcher}
            type="button"
            onClick={open}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 320, damping: 20 }}
            className="pointer-events-auto relative flex min-h-16 items-center gap-3 rounded-full border-2 border-page bg-button py-2 pr-6 pl-3 text-[17px] font-semibold text-on-button shadow-2xl"
          >
            <motion.span
              aria-hidden
              className="absolute inset-0 -z-1 rounded-full bg-button"
              animate={{ scaleX: [1, 1.14], scaleY: [1, 1.4], opacity: [0.45, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 1.2, ease: 'easeOut' }}
            />
            <motion.span
              aria-hidden
              className="grid size-11 place-items-center rounded-full bg-on-button text-button"
              animate={{ rotate: [0, -12, 10, -6, 0] }}
              transition={{ duration: 0.8, repeat: Infinity, repeatDelay: 5 }}
            >
              <MessageCircleHeart size={25} />
            </motion.span>
            Talk to my chatbot
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  )
}
