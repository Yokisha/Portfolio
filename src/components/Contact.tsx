import { useState, type FormEvent } from 'react'
import { links } from '../data/content'
import { ExternalLink } from './ExternalLink'

const FORM_KEY = 'bfde73a0-a5f7-42d7-93fb-9c9cd13e557e'
const field = 'mt-1.5 block w-full border border-line bg-page px-4 py-3 text-base transition-colors hover:border-soft'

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
    <footer id="contact" className="bg-panel pt-20 lg:pt-28">
      <div className="shell grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="text-[clamp(2.1rem,4.4vw,3.4rem)] leading-[1.05] tracking-[-0.015em]">Get in touch</h2>
          <p className="mt-6 max-w-[46ch]">
            I would be glad to hear from research groups working on medical imaging, and from anyone with a question about
            my work.
          </p>
          <a href={`mailto:${links.email}`} className="link mt-6 inline-block font-display text-[clamp(1.35rem,2.6vw,1.9rem)] break-all">
            {links.email}
          </a>
          <div className="mt-5 flex flex-wrap gap-x-7">
            <ExternalLink href={links.linkedin}>LinkedIn</ExternalLink>
            <ExternalLink href={links.github}>GitHub</ExternalLink>
            <ExternalLink href={links.scholar}>Google Scholar</ExternalLink>
          </div>
        </div>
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
            <button
              type="submit"
              disabled={status === 'sending'}
              className="min-h-12 bg-ink px-6 font-medium text-page transition-colors hover:bg-fluid disabled:opacity-60"
            >
              {status === 'sending' ? 'Sending' : 'Send message'}
            </button>
            <p role="status" className="text-[15px]">
              {status === 'sent' && 'Message sent. Thank you, I will reply by email.'}
              {status === 'failed' && 'The message was not sent. Please email me instead.'}
            </p>
          </div>
        </form>
      </div>
      <div className="shell mt-20 pb-8">
        <p className="border-t border-line pt-6 text-sm text-soft">© {new Date().getFullYear()} Yokisha Poudel, Kathmandu, Nepal</p>
      </div>
    </footer>
  )
}
