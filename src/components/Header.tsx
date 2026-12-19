import { FileDown, Moon, Sun } from 'lucide-react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { links } from '../data/content'
import { sections } from '../data/sections'
import { useBlend } from '../hooks/useBlend'
import { toggleTheme, useTheme } from '../hooks/useTheme'
import { TabBar } from './TabBar'

const menu = sections.filter(({ id }) => id !== 'chat')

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
      className="grid size-11 place-items-center rounded-full border border-fluid/20 transition-colors hover:border-fluid hover:text-fluid"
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
  const last = useRef(0)
  const bar = useRef<HTMLElement>(null)
  useBlend(bar, 'top')
  const [away, setAway] = useState(false)
  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, 'change', (y) => {
    if (Math.abs(y - last.current) < 8) return
    setAway(y > 160 && y > last.current)
    last.current = y
  })

  return (
    <>
    <header
      ref={bar}
      className={`sticky top-0 z-40 bg-dawn transition-transform duration-300 max-md:has-[:focus-visible]:translate-y-0 ${away ? 'max-md:-translate-y-full' : ''}`}
    >
      <div className="shell flex h-15 items-center justify-between gap-3 md:h-[4.5rem] lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <a href="#top" className="title inline-flex min-h-11 items-center justify-self-start text-[1.35rem] whitespace-nowrap max-[359px]:text-[1.15rem]">
          Yokisha Poudel
        </a>
        <nav aria-label="Main" className="hidden rounded-full border border-fluid/20 p-1 md:flex lg:gap-1">
          {menu.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? 'true' : undefined}
              className={`relative flex min-h-9 items-center rounded-full px-1.5 text-[14px] font-medium transition-colors lg:px-4 lg:text-[15px] ${active === id ? 'text-on-button' : 'text-soft hover:text-ink'}`}
            >
              {active === id && (
                <motion.span layoutId="section" transition={{ type: 'spring', stiffness: 420, damping: 34 }} className="absolute inset-0 rounded-full bg-button" />
              )}
              <span className="relative">{label}</span>
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2 lg:justify-self-end">
          <a
            href={links.resume}
            download
            aria-label="Download my résumé"
            className="group relative grid size-11 place-items-center rounded-full border border-fluid/20 transition hover:border-fluid hover:text-fluid active:scale-95"
          >
            <FileDown aria-hidden size={19} />
            <span
              aria-hidden
              className="pointer-events-none absolute top-full right-0 mt-2 hidden translate-y-1 rounded-full bg-button px-3.5 py-1.5 text-sm font-medium whitespace-nowrap text-on-button opacity-0 transition duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 md:block"
            >
              Download my résumé
            </span>
          </a>
          <ThemeButton />
        </div>
      </div>
    </header>
    <TabBar active={active} />
    </>
  )
}
