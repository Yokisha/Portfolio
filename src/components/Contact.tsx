import { useState, type FormEvent } from 'react'
import { links } from '../data/content'
import { Mountains } from './Mountains'
import { Reveal } from './Reveal'
import { Socials } from './Socials'

const FORM_KEY = 'bfde73a0-a5f7-42d7-93fb-9c9cd13e557e'
const field = 'mt-1.5 block w-full rounded-sm border border-ink/45 bg-page px-4 py-3 text-base text-ink transition-colors hover:border-soft'

type Status = 'idle' | 'sending' | 'sent' | 'failed'

export function Contact() {
  const [status, setStatus] = useState<Status>('idle')

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    setStatus('sending')
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ access_key: FORM_KEY, ...Object.fromEntries(new FormData(form)) }),
      })
      const result = await response.json()
      if (!result.success) throw new Error(result.message)
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('failed')
    }
  }

  return (
    <footer id="contact" className="flow relative overflow-hidden pt-20 [--from:var(--page)] [--to:var(--dawn)] lg:pt-28">
      <Mountains className="mountain-end" />
      <div className="shell relative grid grid-cols-[minmax(0,1fr)] gap-x-8 gap-y-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <h2>Say hello</h2>
          <p className="mt-6 max-w-[46ch]">Have a project, a question or just want to talk about research? Write to me, or find me here.</p>
          <a href={`mailto:${links.email}`} className="link mt-6 inline-block text-[clamp(1.2rem,2vw,1.5rem)] break-all">
            {links.email}
          </a>
          <Socials />
          <a href={links.resume} target="_blank" rel="noreferrer" className="link mt-9 inline-flex min-h-11 items-center font-semibold">
            View my résumé
          </a>
        </Reveal>
        <Reveal delay={0.15} className="lg:col-span-6 lg:col-start-7">
          <form onSubmit={submit} className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="font-medium">
                Name
                <input id="name" name="name" autoComplete="name" required className={field} />
              </label>
              <label className="font-medium">
                Email
                <input id="email" name="email" type="email" autoComplete="email" required className={field} />
              </label>
            </div>
            <label className="block font-medium">
              Message
              <textarea id="message" name="message" rows={5} required className={field} />
            </label>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <button type="submit" disabled={status === 'sending'} className="button disabled:opacity-60">
                {status === 'sending' ? 'Sending' : 'Send message'}
              </button>
              <p role="status" className="text-[15px]">
                {status === 'sent' && 'Message sent. Thank you, I will reply by email.'}
                {status === 'failed' && 'The message was not sent. Please email me instead.'}
              </p>
            </div>
          </form>
        </Reveal>
      </div>
      <div className="shell relative mt-44 pb-8 md:mt-[22vw]">
        <p className="text-sm">© {new Date().getFullYear()} Yokisha Poudel</p>
      </div>
    </footer>
  )
}
