import { Menu, Moon, Sun, X } from 'lucide-react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { useEffect, useState } from 'react'
import { useTheme } from '../hooks/useTheme'

const sections = [
  { id: 'about', label: 'About' },
  { id: 'research', label: 'Research' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

function useActiveSection() {
  const [active, setActive] = useState('')
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ target, isIntersecting }) =>
          setActive((previous) => (isIntersecting ? target.id : previous === target.id ? '' : previous)),
        ),
      { rootMargin: '-45% 0px -54%' },
    )
    sections.forEach(({ id }) => observer.observe(document.getElementById(id)!))
    return () => observer.disconnect()
  }, [])
  return active
}

function ThemeButton() {
  const { theme, toggle } = useTheme()
  const Icon = theme === 'dark' ? Sun : Moon
  const label = `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={(event) => toggle(event.currentTarget)}
      className="grid size-11 place-items-center rounded-full border border-line transition-colors hover:border-ink"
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

export function Header() {
  const active = useActiveSection()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 8))

  return (
    <header className={`sticky top-0 z-40 border-b bg-page transition-colors ${scrolled || open ? 'border-line' : 'border-transparent'}`}>
      <div className="shell flex h-[4.5rem] items-center justify-between gap-6">
        <a href="#top" className="font-display text-xl font-medium">
          Yokisha Poudel
        </a>
        <div className="flex items-center gap-2 md:gap-8">
          <nav aria-label="Main" className="hidden gap-7 md:flex">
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
          </nav>
          <ThemeButton />
          <button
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
                <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="block py-3 font-display text-2xl">
                  {label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
