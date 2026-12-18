import { GraduationCap } from 'lucide-react'
import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { links } from '../data/content'

function Brand({ children }: { children: ReactNode }) {
  return (
    <svg aria-hidden width={19} height={19} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  )
}

const socials = [
  {
    label: 'Instagram',
    href: links.instagram,
    icon: (
      <Brand>
        <rect x={2} y={2} width={20} height={20} rx={5} />
        <circle cx={12} cy={12} r={4} />
        <path d="M17.5 6.5h.01" />
      </Brand>
    ),
  },
  {
    label: 'Facebook',
    href: links.facebook,
    icon: (
      <Brand>
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </Brand>
    ),
  },
  {
    label: 'LinkedIn',
    href: links.linkedin,
    icon: (
      <Brand>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x={2} y={9} width={4} height={12} />
        <circle cx={4} cy={4} r={2} />
      </Brand>
    ),
  },
  {
    label: 'GitHub',
    href: links.github,
    icon: (
      <Brand>
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
      </Brand>
    ),
  },
  { label: 'Google Scholar', href: links.scholar, icon: <GraduationCap aria-hidden size={20} /> },
]

export function Socials() {
  return (
    <ul className="mt-7 flex gap-3">
      {socials.map(({ label, href, icon }) => (
        <li key={label} className="group relative">
          <motion.a
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={label}
            whileHover="hover"
            whileTap={{ scale: 0.92 }}
            variants={{ hover: { y: -4 } }}
            transition={{ type: 'spring', stiffness: 420, damping: 14 }}
            className="grid size-12 place-items-center rounded-full border border-fluid bg-page text-fluid transition-colors duration-200 hover:border-button hover:bg-button hover:text-on-button"
          >
            <motion.span variants={{ hover: { rotate: [0, -16, 12, 0] } }} transition={{ duration: 0.45 }}>
              {icon}
            </motion.span>
          </motion.a>
          <span
            aria-hidden
            className="pointer-events-none absolute top-full left-1/2 mt-2 -translate-x-1/2 text-sm whitespace-nowrap opacity-0 transition-opacity duration-200 group-focus-within:opacity-100 group-hover:opacity-100"
          >
            {label}
          </span>
        </li>
      ))}
    </ul>
  )
}
