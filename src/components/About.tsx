import photo from '../assets/photo.webp'
import { links } from '../data/content'
import { ExternalLink } from './ExternalLink'
import { Reveal } from './Reveal'

export function About() {
  return (
    <section id="about" className="border-t border-line bg-panel py-20 lg:py-28">
      <Reveal className="shell grid items-center gap-10 md:grid-cols-[minmax(0,19rem)_minmax(0,1fr)] lg:gap-20">
        <img src={photo} alt="Yokisha Poudel" width={720} height={720} loading="lazy" className="w-full max-w-76 object-cover" />
        <div>
          <p className="max-w-[34ch] font-display text-[clamp(1.6rem,3vw,2.35rem)] leading-[1.22] text-pretty">
            I became interested in medical imaging after learning of a patient whose small retinal lesion was missed and
            later became serious.
          </p>
          <p className="mt-6 max-w-[62ch] text-soft">
            How to find disease earlier became the question behind my final-year project and first paper. I want to extend
            that work from retinal scans to CT, radiology and pathology.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-7">
            <ExternalLink href={links.scholar}>Google Scholar</ExternalLink>
            <ExternalLink href={links.github}>GitHub</ExternalLink>
            <ExternalLink href={links.linkedin}>LinkedIn</ExternalLink>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
