import { motion, useScroll, useTransform } from 'motion/react'
import { links } from '../data/content'
import { Mountains } from './Mountains'
import { Portrait } from './Portrait'

const ease = [0.22, 0.7, 0.2, 1] as const
const rise = (delay: number) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, ease, delay },
})

export function Hero() {
  const { scrollY } = useScroll()
  const drift = useTransform(scrollY, [0, 900], [0, 110])

  return (
    <section id="top" className="flow relative overflow-hidden pb-40 [--from:var(--dawn)] [--to:var(--page)] md:pb-[19vw]">
      <motion.div style={{ y: drift }} className="absolute inset-0">
        <motion.div
          initial={{ opacity: 0, y: 90 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.6, ease, delay: 0.2 }}
          className="absolute inset-0"
        >
          <Mountains className="mountain" />
        </motion.div>
      </motion.div>
      <div className="absolute inset-x-0 bottom-0 h-[38%] bg-linear-to-b from-transparent to-page md:h-[26%]" />
      <div className="shell relative grid grid-cols-[minmax(0,1fr)] items-center gap-12 pt-10 md:grid-cols-12 md:gap-8 md:pt-14">
        <div className="md:col-span-7">
          <h1 aria-label="Yokisha Poudel" className="text-[clamp(3.6rem,9vw,7.75rem)] leading-[0.98]">
            {['Yokisha', 'Poudel'].map((word, index) => (
              <span key={word} aria-hidden className="-mt-[0.12em] -mb-[0.2em] block overflow-hidden pt-[0.12em] pb-[0.2em]">
                <motion.span
                  className="inline-block"
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.1, ease, delay: 0.1 + index * 0.12 }}
                >
                  {[...word].map((letter, position) => (
                    <motion.span
                      key={position}
                      className="inline-block"
                      whileHover={{ y: '-9%', rotate: position % 2 ? 5 : -5 }}
                      transition={{ type: 'spring', stiffness: 380, damping: 10 }}
                    >
                      {letter}
                    </motion.span>
                  ))}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p {...rise(0.45)} className="mt-8 max-w-[34ch] text-[clamp(1.25rem,1.9vw,1.55rem)] leading-normal">
            Computer engineer from Nepal. I build software for hospitals and research deep learning for medical images.
          </motion.p>
          <motion.div {...rise(0.6)} className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3">
            <a href="#projects" className="button">
              View my projects
            </a>
            <a href={links.resume} target="_blank" rel="noreferrer" className="link inline-flex min-h-11 items-center font-semibold">
              Résumé
            </a>
          </motion.div>
        </div>
        <motion.div
          initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
          animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          transition={{ duration: 1.3, ease, delay: 0.25 }}
          className="w-full max-w-[26rem] overflow-hidden rounded-sm md:col-span-5 md:justify-self-end"
        >
          <Portrait />
        </motion.div>
      </div>
    </section>
  )
}
