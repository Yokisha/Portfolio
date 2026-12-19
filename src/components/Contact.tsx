import { Copy } from 'lucide-react'
import { useState, type FormEvent, type ReactNode } from 'react'
import { contact, links } from '../data/content'
import { copyEmail } from '../lib/copyEmail'
import { Mountains } from './Mountains'
import { Reveal } from './Reveal'
import { Socials } from './Socials'

const FORM_KEY = 'bfde73a0-a5f7-42d7-93fb-9c9cd13e557e'
const field = 'mt-1.5 block w-full rounded-lg border border-soft bg-page px-4 py-3 text-base text-ink transition-colors hover:border-fluid aria-invalid:border-fluid aria-invalid:border-2'

type Status = 'idle' | 'sending' | 'sent' | 'failed'

const names = ['name', 'email', 'message'] as const
type Name = (typeof names)[number]
type Errors = Partial<Record<Name, string>>

function check(name: Name, value: string) {
  const text = value.trim()
  if (name === 'email') {
    if (!text) return 'Please add your email so I can reply.'
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text) ? undefined : 'This email looks incomplete. Example: name@example.com'
  }
  if (text) return undefined
  return name === 'name' ? 'Please add your name.' : 'Please write a message.'
}

function Field({ name, label, error, children }: { name: Name; label: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={name} className="font-medium">
        {label}
      </label>
      {children}
      <p id={`${name}-error`} className="mt-1.5 text-[15px] text-fluid empty:hidden">
        {error}
      </p>
    </div>
  )
}

export function Contact() {
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<Errors>({})

  const props = (name: Name) => ({
    id: name,
    name,
    required: true,
    className: field,
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
    onBlur: (event: { target: { value: string } }) => {
      const { value } = event.target
      if (value || errors[name]) setErrors((previous) => ({ ...previous, [name]: check(name, value) }))
    },
    onChange: (event: { target: { value: string } }) => {
      const { value } = event.target
      if (errors[name]) setErrors((previous) => ({ ...previous, [name]: check(name, value) }))
      if (status !== 'sending') setStatus('idle')
    },
  })

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'sending') return
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form)) as Record<Name, string>
    const found: Errors = Object.fromEntries(names.map((name) => [name, check(name, data[name])]))
    setErrors(found)
    const first = names.find((name) => found[name])
    if (first) {
      setStatus('idle')
      document.getElementById(first)?.focus()
      return
    }
    setStatus('sending')
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ access_key: FORM_KEY, ...data }),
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
    <footer id="contact" className="flow relative overflow-hidden pt-14 md:pt-20 [--from:var(--page)] [--to:var(--dawn)] lg:pt-20">
      <Mountains className="mountain-end -z-1 max-md:bottom-[calc(3.75rem+env(safe-area-inset-bottom))]" />
      <div className="shell relative grid grid-cols-[minmax(0,1fr)] gap-x-8 gap-y-9 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <h2 className="rule">Say hello</h2>
          <p className="mt-5 max-w-[46ch]">{contact}</p>
          <div className="mt-5 flex items-center gap-3">
            <a href={`mailto:${links.email}`} className="link inline-flex min-h-11 items-center text-[clamp(1.15rem,2vw,1.4rem)]">
              {links.email}
            </a>
            <button type="button" onClick={copyEmail} aria-label="Copy email" title="Copy email" className="grid size-11 shrink-0 place-items-center rounded-full text-fluid transition hover:bg-dawn active:scale-90">
              <Copy aria-hidden size={18} />
            </button>
          </div>
          <Socials />
        </Reveal>
        <Reveal delay={0.15} className="lg:col-span-6 lg:col-start-7">
          <form onSubmit={submit} noValidate className="space-y-4">
            <input type="checkbox" name="botcheck" tabIndex={-1} aria-hidden autoComplete="off" className="hidden" />
            <div className="grid gap-4 sm:grid-cols-2">
              <Field name="name" label="Name" error={errors.name}>
                <input {...props('name')} maxLength={100} autoComplete="name" />
              </Field>
              <Field name="email" label="Email" error={errors.email}>
                <input {...props('email')} maxLength={200} type="email" autoComplete="email" />
              </Field>
            </div>
            <Field name="message" label="Message" error={errors.message}>
              <textarea {...props('message')} maxLength={4000} rows={4} />
            </Field>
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
      <div className="shell relative mt-36 pb-[calc(5.5rem+env(safe-area-inset-bottom))] md:mt-[17vw] md:pb-8">
        <p className="text-sm">© {new Date().getFullYear()} Yokisha Poudel</p>
      </div>
    </footer>
  )
}
