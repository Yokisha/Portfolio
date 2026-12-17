import { ArrowUpRight } from 'lucide-react'
import type { ReactNode } from 'react'

export function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="group link inline-flex min-h-11 items-center gap-1 font-medium">
      {children}
      <ArrowUpRight
        aria-hidden
        size={17}
        className="text-soft transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fluid"
      />
    </a>
  )
}
