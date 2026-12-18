import { lazy } from 'react'
import { chat, projects } from '../data/content'
import { ExternalLink } from './ExternalLink'
import { Reveal } from './Reveal'
import { WhenNear } from './WhenNear'

const Companion = lazy(() => import('./Companion'))

export function Chat() {
  return (
    <section id="chat" className="flow section [--from:var(--mint)] [--to:var(--page)]">
      <div className="shell grid grid-cols-[minmax(0,1fr)] gap-x-8 gap-y-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-5 lg:pr-6">
          <h2 className="rule">How are you, really?</h2>
          <p className="mt-6 max-w-[46ch] text-lg">{chat.intro}</p>
          <p className="mt-4 max-w-[52ch] text-[15px] text-soft">{chat.how}</p>
          <p className="mt-4 max-w-[52ch] text-[15px] text-soft">{chat.limits}</p>
          <div className="mt-3">
            <ExternalLink href={projects.chatbot.url}>See the full project</ExternalLink>
          </div>
        </Reveal>
        <WhenNear className="min-h-[34rem] lg:col-span-7">
          <Companion />
        </WhenNear>
      </div>
    </section>
  )
}
