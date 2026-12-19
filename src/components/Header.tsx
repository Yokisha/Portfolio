import { Menu, Moon, Sun, X } from 'lucide-react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { links } from '../data/content'
import { sections } from '../data/sections'
import { toggleTheme, useTheme } from '../hooks/useTheme'
import { openPalette } from '../lib/signals'

const shortcut = /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘K' : 'Ctrl K'

function useActiveSection(ready: boolean) {
  const [active, setActive] = useState('')
  useEffect(() => {
    if (!ready) return
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ target, isIntersecting }) =>
          setActive((previous) => (isIntersecting ? target.id : previous === target.id ? '' : previous)),
        ),
      { rootMargin: '-45% 0px -54%' },
    )
    sections.forEach(({ id }) => {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    })
    return () => observer.disconnect()
  }, [ready])
  return active
}

function ThemeButton() {
  const theme = useTheme()
  const Icon = theme === 'dark' ? Sun : Moon
  const label = `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={(event) => toggleTheme(event.currentTarget)}
      className="grid size-11 place-items-center rounded-full border border-soft transition-colors hover:border-fluid hover:text-fluid"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ rotate: -60, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          exit={{ rotate: 60, opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          <Icon aria-hidden size={19} />
        </motion.span>
      </AnimatePresence>
    </button>
  )
}

export function Header({ ready }: { ready: boolean }) {
  const active = useActiveSection(ready)
  const header = useRef<HTMLElement>(null)
  const menuButton = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollY, scrollYProgress } = useScroll()
  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 8))

  useEffect(() => {
    if (!open) return
    const start = window.scrollY
    const close = () => setOpen(false)
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      close()
      menuButton.current?.focus()
    }
    const onPointer = (event: PointerEvent) => !header.current?.contains(event.target as Node) && close()
    const onScroll = () => Math.abs(window.scrollY - start) > 12 && close()
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', close)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', close)
    }
  }, [open])

  return (
    <header ref={header} className={`sticky top-0 z-40 border-b transition-colors duration-300 ${scrolled || open ? 'border-line bg-page' : 'border-transparent bg-dawn'}`}>
      <div className="shell flex h-[4.5rem] items-center justify-between gap-6">
        <a href="#top" className="title text-[1.35rem] whitespace-nowrap">
          Yokisha Poudel
        </a>
        <div className="flex items-center gap-2 md:gap-4 lg:gap-8">
          <nav aria-label="Main" className="hidden gap-3.5 md:flex lg:gap-7">
            {sections.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={active === id ? 'true' : undefined}
                className={`relative py-2 text-[15px] transition-colors hover:text-ink ${active === id ? 'text-ink' : 'text-soft'}`}
              >
                {label}
                {active === id && <motion.span layoutId="section" className="absolute inset-x-0 bottom-0.5 h-0.5 bg-fluid" />}
              </a>
            ))}
            <a href={links.resume} target="_blank" rel="noreferrer" className="py-2 text-[15px] text-soft transition-colors hover:text-ink">
              Résumé
            </a>
          </nav>
          {ready && (
            <button
              type="button"
              aria-label="Open the command palette"
              title="Open the command palette"
              onClick={openPalette}
              className="hidden min-h-8 items-center rounded-md border border-soft px-2 text-[13px] font-medium text-soft transition-colors hover:border-fluid hover:text-fluid lg:inline-flex"
            >
              {shortcut}
            </button>
          )}
          <ThemeButton />
          <button
            ref={menuButton}
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen(!open)}
            className="grid size-11 place-items-center md:hidden"
          >
            {open ? <X aria-hidden size={23} /> : <Menu aria-hidden size={23} />}
          </button>
        </div>
      </div>
      <motion.span aria-hidden style={{ scaleX: scrollYProgress }} className="absolute inset-x-0 top-full h-0.5 origin-left bg-fluid" />
      <AnimatePresence>
        {open && (
          <motion.nav
            id="menu"
            aria-label="Mobile"
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-x-0 top-full overflow-hidden border-b border-line bg-page md:hidden"
          >
            <div className="shell pb-5">
              {sections.map(({ id, label }) => (
                <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="block py-3 text-xl">
                  {label}
                </a>
              ))}
              <a href={links.resume} target="_blank" rel="noreferrer" onClick={() => setOpen(false)} className="block py-3 text-xl">
                Résumé
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
