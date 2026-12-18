import { motion } from 'motion/react'
import { lazy, useState } from 'react'
import flowers from '../assets/flowers.webp'
import lake from '../assets/lake.webp'
import sun from '../assets/sun.webp'
import view from '../assets/view.webp'
import { about, chapters, type Chapter } from '../data/content'
import { Reveal, Unveil } from './Reveal'
import { WhenNear } from './WhenNear'

const AskPortfolio = lazy(() => import('./AskPortfolio').then((module) => ({ default: module.AskPortfolio })))

const photos: Record<Chapter['photo'], { src: string; alt: string; position?: string }> = {
  view: { src: view, alt: 'Yokisha looking out at snow mountains at golden hour' },
  flowers: { src: flowers, alt: 'Yokisha smiling with a bouquet of roses', position: 'object-[42%_50%]' },
  sun: { src: sun, alt: 'Yokisha with eyes closed in warm sunlight' },
  lake: { src: lake, alt: 'Yokisha sitting on a wooden dock beside a green lake' },
}

export function About() {
  const [current, setCurrent] = useState(0)
  return (
    <section id="about" className="flow section [--from:var(--page)] [--to:var(--mint)]">
      <div className="shell">
        <Reveal>
          <h2 className="squiggle">About me</h2>
          <p className="mt-6 max-w-[34ch] text-[clamp(1.35rem,2.4vw,1.9rem)] leading-snug text-soft">
            {about}
          </p>
        </Reveal>
        <div className="mt-14 grid grid-cols-[minmax(0,1fr)] gap-8 md:mt-20 md:grid-cols-12">
          <div className="hidden md:col-span-5 md:block">
            <Unveil className="sticky top-28 rounded-[2rem]">
              <div className="relative aspect-[4/5] max-h-[calc(100svh-9rem)] w-full">
                {chapters.map(({ photo }, index) => {
                  const { src, alt, position = '' } = photos[photo]
                  const active = index === current
                  return (
                    <motion.img
                      key={photo}
                      src={src}
                      alt={active ? alt : ''}
                      loading="lazy"
                      initial={false}
                      animate={{ opacity: active ? 1 : 0, scale: active ? 1 : 1.06 }}
                      transition={{ duration: 0.9, ease: 'easeInOut' }}
                      className={`absolute inset-0 size-full object-cover ${position}`}
                    />
                  )
                })}
              </div>
            </Unveil>
          </div>
          <div className="space-y-16 md:col-span-6 md:col-start-7 md:space-y-32 md:py-12">
            {chapters.map(({ title, text, photo }, index) => {
              const { src, alt, position = '' } = photos[photo]
              return (
                <motion.article
                  key={title}
                  onViewportEnter={() => setCurrent((previous) => Math.max(previous, index))}
                  onViewportLeave={() => setCurrent((previous) => Math.max(0, Math.min(previous, index - 1)))}
                  viewport={{ margin: '99999px 0px -50% 0px' }}
                >
                  <Unveil className="mb-7 rounded-[2rem] md:hidden">
                    <img src={src} alt={alt} loading="lazy" className={`aspect-[5/4] w-full object-cover ${position}`} />
                  </Unveil>
                  <Reveal>
                    <h3 className="title">{title}</h3>
                    <div className="mt-4 space-y-4 text-lg">
                      {text.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  </Reveal>
                </motion.article>
              )
            })}
          </div>
        </div>
        <WhenNear className="mt-16 min-h-[22rem] md:mt-20 md:min-h-72">
          <AskPortfolio />
        </WhenNear>
      </div>
    </section>
  )
}
