import { motion, stagger } from 'motion/react'
import { links } from '../data/content'
import { ScanFigure } from './ScanFigure'

const group = { shown: { transition: { delayChildren: stagger(0.09) } } }
const item = {
  hidden: { opacity: 0, y: 16 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.2, 0.7, 0.2, 1] as const } },
}

export function Hero() {
  return (
    <section id="top" className="grid lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)]">
      <motion.div
        variants={group}
        initial="hidden"
        animate="shown"
        className="flex flex-col justify-center px-[clamp(1.25rem,4vw,3rem)] pt-10 pb-12 lg:py-16 lg:pl-[max(clamp(1.25rem,4vw,3rem),calc((100vw-78rem)/2+3rem))]"
      >
        <motion.h1 variants={item} className="text-[clamp(2.75rem,6vw,5rem)] leading-[0.98] tracking-[-0.02em]">
          Yokisha Poudel
        </motion.h1>
        <motion.p variants={item} className="mt-6 max-w-[24ch] text-balance font-display text-[clamp(1.5rem,2.5vw,2.1rem)] leading-tight">
          Computer engineer working on deep learning for medical images.
        </motion.p>
        <motion.p variants={item} className="mt-6 max-w-[52ch] text-soft">
          I co-authored a published study on finding fluid in retinal scans, and I build hospital software at Midas
          Health Services in Kathmandu.
        </motion.p>
        <motion.p variants={item} className="mt-6 max-w-[52ch] border-t border-line pt-6">
          Seeking graduate study in medical imaging AI with a research assistantship, starting <strong className="font-semibold">Fall 2027</strong>.
        </motion.p>
        <motion.div variants={item} className="mt-8 flex flex-wrap gap-3">
          <a href={links.paper} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center bg-ink px-6 font-medium text-page transition-colors hover:bg-fluid">
            Read the paper
          </a>
          <a href="#contact" className="inline-flex min-h-12 items-center border border-line px-6 font-medium transition-colors hover:border-ink">
            Get in touch
          </a>
        </motion.div>
      </motion.div>
      <figure className="flex flex-col">
        <div className="relative aspect-[5/4] lg:aspect-auto lg:flex-1">
          <ScanFigure />
        </div>
        <figcaption className="flex flex-wrap gap-x-6 gap-y-1 px-[clamp(1.25rem,4vw,3rem)] py-4 text-sm text-soft lg:px-6">
          <span>Drag to compare a retinal OCT scan with its annotation.</span>
          <span className="inline-flex items-center gap-2">
            <i className="size-3 bg-fluid" /> Fluid
          </span>
          <span className="inline-flex items-center gap-2">
            <i className="size-3 bg-tissue" /> Macular edema
          </span>
        </figcaption>
      </figure>
    </section>
  )
}
