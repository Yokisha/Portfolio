import { Cherry, Images, LibraryBig, Type, Wallet, Waypoints, type LucideIcon } from 'lucide-react'
import medscan from '../assets/medscan.webp'
import ovaCalendar from '../assets/ova-calendar.webp'
import ovaChat from '../assets/ova-chat.webp'
import ovaInput from '../assets/ova-input.webp'
import pagefinder from '../assets/pagefinder.webp'
import tissue from '../assets/tissue.webp'
import traffic from '../assets/traffic.webp'
import type { ReactNode } from 'react'
import type { ProjectId } from '../data/content'

type Shot = { src: string; alt: string }

const screens: Partial<Record<ProjectId, Shot>> = {
  tissue: { src: tissue, alt: 'Six microscope images of tissue: three from the training source above three from new patients' },
  medscan: { src: medscan, alt: 'MedScan showing an uploaded scan and the fluid found by each network' },
  pagefinder: { src: pagefinder, alt: 'Page Finder answering a question with a quote and its page number' },
  traffic: { src: traffic, alt: 'Slit-scan of a simulated road with a box around each counted vehicle' },
}

const phones: Partial<Record<ProjectId, Shot[]>> = {
  ovarhythm: [
    { src: ovaInput, alt: 'OvaRhythm form for the last period date and five cycle lengths' },
    { src: ovaCalendar, alt: 'OvaRhythm home screen with a calendar and the chatbot button' },
    { src: ovaChat, alt: 'OvaRhythm chatbot screen' },
  ],
}

const schools = [
  { name: 'Gabriel Pereira', recall: 52 },
  { name: 'Mousinho da Silveira', recall: 80 },
]

function Recall() {
  return (
    <div className="flex size-full flex-col justify-center gap-5 p-[8%]">
      <p className="text-[15px] leading-snug font-medium">Failing students found at each school, in cross-validation</p>
      {schools.map(({ name, recall }) => (
        <div key={name}>
          <p className="flex justify-between gap-3 text-sm">
            <span>{name}</span>
            <span className="tabular-nums">{recall}%</span>
          </p>
          <div className="mt-1.5 h-2.5 bg-ink/10">
            <div className="h-full bg-fluid" style={{ width: `${recall}%` }} />
          </div>
        </div>
      ))}
    </div>
  )
}

const steps = [
  { name: 'Crisis check', text: 'Urgent messages get help details first' },
  { name: 'Find passages', text: 'Search the reference text' },
  { name: 'Reply', text: 'Answer from what was found' },
]

function Steps() {
  return (
    <ol className="flex size-full flex-col justify-center gap-[7%] p-[8%]">
      {steps.map(({ name, text }, index) => (
        <li key={name} className="relative flex items-center gap-4">
          {index < steps.length - 1 && <span aria-hidden className="absolute top-1/2 left-5 h-[170%] w-px bg-fluid/50" />}
          <span className="relative grid size-10 shrink-0 place-items-center rounded-full border border-fluid bg-panel font-medium text-fluid">{index + 1}</span>
          <span className="leading-snug">
            <span className="block font-medium">{name}</span>
            <span className="block text-sm text-soft max-[359px]:hidden">{text}</span>
          </span>
        </li>
      ))}
    </ol>
  )
}

function Emblem({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <div className="grid size-full place-items-center bg-dawn text-fluid">
      <Icon aria-hidden size={84} strokeWidth={1.1} />
    </div>
  )
}

const drawings: Partial<Record<ProjectId, ReactNode>> = {
  students: <Recall />,
  chatbot: <Steps />,
  gallery: <Emblem icon={Images} />,
  notes: <Emblem icon={Waypoints} />,
  text: <Emblem icon={Type} />,
  expenses: <Emblem icon={Wallet} />,
  library: <Emblem icon={LibraryBig} />,
  fruits: <Emblem icon={Cherry} />,
}

const zoom = 'transition-transform duration-700 group-hover:scale-[1.025]'

export function Picture({ id, className = '' }: { id: ProjectId; className?: string }) {
  const screen = screens[id]
  const devices = phones[id]
  const drawing = drawings[id]
  if (!screen && !devices && !drawing) return null

  return (
    <div className={`lift overflow-hidden rounded-xl border border-line bg-panel ${className}`}>
      {drawing}
      {screen && (
        <div className="grid size-full place-items-center p-3">
          <img src={screen.src} alt={screen.alt} loading="lazy" className={`shot max-h-full min-h-0 max-w-full rounded-md ${zoom}`} />
        </div>
      )}
      {devices && (
        <div className={`flex size-full items-center justify-center gap-[3%] ${zoom}`}>
          {devices.map(({ src, alt }) => (
            <img key={src} src={src} alt={alt} loading="lazy" className="shot h-auto max-h-[86%] w-auto max-w-[29%] rounded-lg border border-ink/15 sm:rounded-xl" />
          ))}
        </div>
      )}
    </div>
  )
}
