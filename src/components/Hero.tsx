import { BookOpen } from 'lucide-react'
import { motion, useScroll, useTransform } from 'motion/react'
import { hero, links } from '../data/content'
import { Mountains } from './Mountains'
import { Portrait } from './Portrait'
import { Word } from './Word'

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
    <section id="top" className="flow relative overflow-hidden pb-28 [--from:var(--dawn)] [--to:var(--page)] md:pb-[19vw]">
      <motion.div style={{ y: drift }} className="absolute inset-0 -z-1">
        <motion.div
          initial={{ opacity: 0, y: 90 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.6, ease, delay: 0.2 }}
          className="absolute inset-0"
        >
          <Mountains className="mountain" />
        </motion.div>
      </motion.div>
      <div className="absolute inset-x-0 bottom-0 -z-1 h-[38%] bg-linear-to-b from-transparent to-page md:h-[26%]" />
      <div className="shell relative grid grid-cols-[minmax(0,1fr)] items-center gap-6 pt-5 md:grid-cols-12 md:gap-8 md:pt-14">
        <div className="max-md:contents md:col-span-7">
          <h1 aria-label="Yokisha Poudel" className="text-[clamp(3.6rem,9vw,7.75rem)] leading-[0.98] max-md:text-[clamp(3.1rem,17vw,4.6rem)]">
            {['Yokisha', 'Poudel'].map((word, index) => (
              <span key={word} aria-hidden className="-mt-[0.12em] -mb-[0.2em] block overflow-hidden pt-[0.12em] pb-[0.2em]">
                <motion.span
                  className="inline-block"
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.1, ease, delay: 0.1 + index * 0.12 }}
                >
                  <Word text={word} />
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p {...rise(0.45)} className="order-2 max-w-[34ch] text-[clamp(1.25rem,1.9vw,1.55rem)] leading-normal md:mt-8">
            {hero}
          </motion.p>
          <motion.div {...rise(0.6)} className="order-3 flex flex-wrap items-center gap-x-3 gap-y-3 md:mt-9 md:gap-x-7">
            <a href="#projects" className="button max-md:px-5 max-md:text-[15px]">
              View my projects
            </a>
            <a href={links.paper} target="_blank" rel="noreferrer" className="button-outline gap-2 max-md:px-4 max-md:text-[15px]">
              <BookOpen aria-hidden size={18} />
              Read my paper
            </a>
          </motion.div>
        </div>
        <motion.div
          initial={{ y: 24 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.9, ease }}
          className="order-1 w-full max-w-[26rem] md:order-none md:col-span-5 md:justify-self-end"
        >
          <Portrait />
        </motion.div>
      </div>
    </section>
  )
}
