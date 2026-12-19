import { Briefcase, FolderHeart, Mail, MessageCircleHeart, Microscope, UserRound } from 'lucide-react'
import { motion } from 'motion/react'
import { useRef } from 'react'
import { sections } from '../data/sections'
import { useBlend } from '../hooks/useBlend'

const icons: Record<string, typeof Mail> = {
  about: UserRound,
  experience: Briefcase,
  research: Microscope,
  projects: FolderHeart,
  chat: MessageCircleHeart,
  contact: Mail,
}

export function TabBar({ active }: { active: string }) {
  const bar = useRef<HTMLElement>(null)
  useBlend(bar, 'bottom')
  return (
    <nav ref={bar} aria-label="Sections" className="tabs fixed inset-x-0 bottom-0 z-30 border-t border-fluid/15 bg-dawn pb-[env(safe-area-inset-bottom)] md:hidden print:hidden">
      <ul className="grid grid-cols-6 px-1">
        {sections.map(({ id, label }) => {
          const Icon = icons[id]
          const on = active === id
          return (
            <li key={id}>
              <motion.a
                href={`#${id}`}
                aria-current={on ? 'true' : undefined}
                whileTap={{ scale: 0.88 }}
                className={`flex h-15 flex-col items-center justify-center gap-0.5 text-[11px] font-medium max-[359px]:text-[10px] ${on ? 'text-ink' : 'text-soft'}`}
              >
                <span className={`relative grid h-7 w-12 place-items-center transition-colors ${on ? 'text-on-button' : id === 'chat' ? 'text-fluid' : ''}`}>
                  {on && (
                    <motion.span layoutId="tab" transition={{ type: 'spring', stiffness: 420, damping: 32 }} className="absolute inset-0 rounded-full bg-button" />
                  )}
                  <Icon aria-hidden size={20} className="relative" />
                </span>
                {label}
              </motion.a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
