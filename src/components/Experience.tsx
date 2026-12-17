import { motion, useScroll } from 'motion/react'
import { useRef } from 'react'
import { skills, timeline } from '../data/content'
import { Reveal } from './Reveal'

export function Experience() {
  const list = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: list, offset: ['start 75%', 'end 55%'] })
  return (
    <section id="experience" className="border-t border-line py-20 lg:py-28">
      <div className="shell">
        <h2 className="text-[clamp(2.1rem,4.4vw,3.4rem)] leading-[1.05] tracking-[-0.015em]">Experience and education</h2>
        <ol ref={list} className="relative mt-12 space-y-12 pl-8 md:pl-0">
          <span aria-hidden className="absolute top-2 bottom-0 left-0 w-0.5 bg-line md:left-[17rem]" />
          <motion.span
            aria-hidden
            style={{ scaleY: scrollYProgress }}
            className="absolute top-2 bottom-0 left-0 w-0.5 origin-top bg-fluid md:left-[17rem]"
          />
          {timeline.map((entry) => (
            <li key={entry.period}>
              <Reveal className="grid gap-x-12 gap-y-1 md:grid-cols-[15.5rem_minmax(0,1fr)] md:gap-x-[4.5rem]">
                <p className="text-soft md:pt-1">{entry.period}</p>
                <div>
                  <h3 className="text-[1.6rem] leading-tight">{entry.title}</h3>
                  <p className="mt-1 font-medium">{entry.place}</p>
                  <p className="mt-2 max-w-[60ch] text-soft">{entry.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
        <Reveal className="mt-16 lg:mt-24">
          <h3 className="text-[1.6rem] leading-tight">Skills</h3>
          <dl className="mt-5 border-b border-line">
            {skills.map(({ title, items }) => (
              <div key={title} className="grid gap-x-[4.5rem] border-t border-line py-4 md:grid-cols-[15.5rem_minmax(0,1fr)]">
                <dt className="font-semibold">{title}</dt>
                <dd className="text-soft">{items}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
