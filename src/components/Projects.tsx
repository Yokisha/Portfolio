import { ArrowUpRight } from 'lucide-react'
import medscan from '../assets/medscan.webp'
import { projectGroups, repositories, type Project } from '../data/content'
import { ExternalLink } from './ExternalLink'
import { Reveal } from './Reveal'

function ProjectRow({ project }: { project: Project }) {
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noreferrer"
      className="group grid gap-x-8 gap-y-1 border-t border-line py-5 md:grid-cols-[13rem_minmax(0,1fr)_1.5rem]"
    >
      <h4 className="font-semibold transition-colors group-hover:text-fluid">{project.name}</h4>
      <div>
        <p className="max-w-[62ch]">{project.summary}</p>
        <p className="mt-1 text-sm text-soft">
          {project.tools}
          {project.assisted && '. Built with an AI coding assistant.'}
        </p>
      </div>
      <ArrowUpRight
        aria-hidden
        size={20}
        className="hidden text-soft transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fluid md:block"
      />
    </a>
  )
}

export function Projects() {
  return (
    <section id="projects" className="shell py-20 lg:py-28">
      <Reveal className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-16">
        <div>
          <h2 className="text-[clamp(2.1rem,4.4vw,3.4rem)] leading-[1.05] tracking-[-0.015em]">
            From model to working software
          </h2>
          <p className="mt-6 max-w-[52ch]">
            MedScan is the web interface for the retinal study. It runs all three networks on an uploaded scan and shows
            their results side by side. It is a research prototype, not a clinical tool.
          </p>
          <p className="mt-3 text-sm text-soft">React, TypeScript, Python, FastAPI</p>
          <div className="mt-2">
            <ExternalLink href={repositories.medscan}>MedScan code</ExternalLink>
          </div>
        </div>
        <img
          src={medscan}
          width={1600}
          height={919}
          loading="lazy"
          alt="MedScan interface showing an uploaded retinal scan and the fluid region found by each network"
          className="h-auto w-full border border-line"
        />
      </Reveal>
      <div className="mt-16 space-y-12 lg:mt-24">
        {projectGroups.map(({ title, projects }) => (
          <Reveal key={title} className="grid gap-x-12 gap-y-4 lg:grid-cols-[12rem_minmax(0,1fr)]">
            <h3 className="text-[1.6rem] leading-tight lg:pt-4">{title}</h3>
            <div className="border-b border-line">
              {projects.map((project) => (
                <ProjectRow key={project.name} project={project} />
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
