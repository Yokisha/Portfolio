import { motion, useReducedMotion, useScroll } from 'motion/react'
import { useRef, useState } from 'react'
import { skills, timeline } from '../data/content'
import { Reveal } from './Reveal'

export function Experience() {
  const still = useReducedMotion()
  const [loose] = useState(() => matchMedia('(hover: hover) and (pointer: fine)').matches)
  const list = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: list, offset: ['start 75%', 'end 60%'] })
  return (
    <section id="experience" className="flow section [--from:var(--mint)] [--to:var(--page)]">
      <div className="shell">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-x-8 gap-y-12 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <h2 className="squiggle md:sticky md:top-28">Experience and education</h2>
          </Reveal>
          <ol ref={list} className="relative space-y-12 pl-8 md:col-span-6 md:col-start-7 md:pl-10">
            <li aria-hidden className="absolute inset-y-2 left-0 w-px bg-ink/15">
              <motion.span style={{ scaleY: scrollYProgress }} className="block size-full origin-top bg-fluid" />
            </li>
            {timeline.map(({ when, title, place, text }) => (
              <Reveal as="li" key={title} className="relative">
                <span aria-hidden className="absolute top-2 -left-8 size-2.5 -translate-x-1/2 rounded-full bg-fluid md:-left-10" />
                <p className="text-[15px] text-soft">{when}</p>
                <h3 className="title mt-1">{title}</h3>
                <p className="mt-1.5 font-medium">{place}</p>
                <p className="mt-2 max-w-[56ch] text-soft">{text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
        <Reveal className="mt-24 md:mt-32">
          <h2 id="skills" className="squiggle">Skills</h2>
        </Reveal>
        <div className="mt-10 grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map(({ title, items }, index) => (
            <Reveal key={title} delay={index * 0.08}>
              <h3 className="text-lg">{title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {items.map((item) => (
                  <motion.li
                    key={item}
                    drag={loose && !still}
                    dragSnapToOrigin
                    dragElastic={0.6}
                    dragMomentum={false}
                    whileHover={{ y: -3, rotate: -2 }}
                    whileTap={{ scale: 0.9, rotate: 5 }}
                    whileDrag={{ scale: 1.15, rotate: -6, zIndex: 10 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 11 }}
                    style={{ backgroundColor: `var(--pill-${index + 1})` }}
                    dragTransition={{ bounceStiffness: 260, bounceDamping: 11 }}
                    className={`relative rounded-full px-4 py-1.5 text-[15px] font-medium ${loose && !still ? 'cursor-grab select-none active:cursor-grabbing' : ''}`}
                  >
                    {item}
                  </motion.li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
