import { ArrowUp, RotateCcw, Wind } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { chapter } from '../data/companion'
import { breathe, clear, send, useConversation } from '../lib/conversation'

const starters = ['I feel overwhelmed', 'I had a good day', 'What is stigma?', 'Is anxiety normal?']
const steps = ['Breathe in', 'Breathe out']

const phone = (number: string) => (
  <a href={`tel:${number}`} className="font-semibold underline underline-offset-4">
    {number}
  </a>
)

function Help({ other }: { other: boolean }) {
  return (
    <>
      <p>
        {other
          ? 'I am glad you are looking out for them. Take it seriously, and ask them directly if they are thinking of ending their life. Asking does not put the idea in their head. If you can, stay with them.'
          : 'I am really glad you told me, and I am concerned about you. You deserve a real person with you right now, and I am only a program.'}
      </p>
      <ul className="mt-3 list-disc space-y-1.5 pl-5">
        <li>In immediate danger, call your local emergency number. In Nepal, the police are on {phone('100')}.</li>
        <li>In Nepal, call {phone('1166')}, the National Suicide Prevention Helpline. If nobody answers, as can happen at night, go to the nearest hospital emergency department.</li>
        <li>In the US, call or text {phone('988')}.</li>
        <li>
          Anywhere else,{' '}
          <a href="https://findahelpline.com" target="_blank" rel="noreferrer" className="font-semibold underline underline-offset-4">findahelpline.com</a> lists helplines by country.
        </li>
      </ul>
      <p className="mt-3">{other ? 'You do not have to carry this alone either. Bring in someone you both trust.' : 'If you can, ask someone you trust to stay with you. I am still here too. Are you safe right now?'}</p>
    </>
  )
}

function Breathe() {
  const still = useReducedMotion()
  const [beat, setBeat] = useState(0)
  const done = beat >= 8
  useEffect(() => {
    if (done) return
    const timer = setTimeout(() => setBeat(beat + 1), beat % 2 ? 6000 : 4000)
    return () => clearTimeout(timer)
  }, [beat, done])
  return (
    <div className="flex items-center gap-5 py-2">
      <span aria-hidden className="grid size-20 shrink-0 place-items-center">
        <motion.span
          className="block size-20 rounded-full bg-fluid/35"
          initial={{ scale: 0.45 }}
          animate={{ scale: still ? 0.8 : done || beat % 2 ? 0.45 : 1 }}
          transition={{ duration: beat % 2 ? 6 : 4, ease: 'easeInOut' }}
        />
      </span>
      <p>{done ? 'Well done. How do you feel now?' : `${steps[beat % 2]}, slowly`}</p>
    </div>
  )
}

export default function Companion() {
  const { messages, waiting, urgent } = useConversation()
  const [text, setText] = useState('')
  const log = useRef<HTMLDivElement>(null)
  const end = messages.at(-1)

  useEffect(() => {
    const box = log.current
    if (!box || messages.length < 2) return
    const newest = box.lastElementChild as HTMLElement
    box.scrollTo({ top: Math.min(newest.offsetTop - 12, box.scrollHeight), behavior: 'smooth' })
  }, [messages.length, waiting])

  function submit(event: FormEvent) {
    event.preventDefault()
    if (waiting || !text.trim()) return
    send(text)
    setText('')
  }

  return (
    <div className="flex flex-col overflow-hidden bg-page min-h-0 flex-1">
      {urgent && (
        <p className="border-b border-line bg-panel px-4 py-2.5 text-[15px]">
          Talk to a person now: {phone('1166')} in Nepal, {phone('988')} in the US, or your local emergency number.
        </p>
      )}
      <div ref={log} role="log" aria-label="Conversation" tabIndex={0} className="relative space-y-3 overflow-y-auto overscroll-contain p-4 min-h-0 flex-1">
        {messages.map(({ id, from, kind, text: words, source }) => (
          <motion.div
            key={id}
            initial={{ opacity: 0, y: 14, x: from === 'you' ? 18 : -18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, x: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className={`w-fit max-w-[88%] rounded-2xl px-4 py-2.5 text-base break-words whitespace-pre-line ${from === 'you' ? 'ml-auto origin-bottom-right rounded-br-md bg-button text-on-button' : 'origin-bottom-left rounded-bl-md bg-panel'} ${kind === 'crisis' || kind === 'other' ? 'border-2 border-fluid' : ''}`}
          >
            <span className="sr-only">{from === 'you' ? 'You: ' : 'Chatbot: '}</span>
            {kind === 'crisis' || kind === 'other' ? <Help other={kind === 'other'} /> : kind === 'breathe' ? <Breathe /> : <p>{words}</p>}
            {source && (
              <figure className="mt-2 border-l-2 border-fluid pl-3">
                <blockquote>“{source.text}”</blockquote>
                <figcaption className="mt-1 text-sm text-soft">
                  {chapter}, PDF page {source.page}
                </figcaption>
              </figure>
            )}
          </motion.div>
        ))}
        {waiting && (
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="flex w-fit origin-bottom-left gap-1.5 rounded-2xl rounded-bl-md bg-panel px-4 py-4">
            <span className="sr-only">Chatbot is replying</span>
            {[0, 1, 2].map((dot) => (
              <motion.span key={dot} aria-hidden animate={{ y: [0, -4, 0] }} transition={{ duration: 0.7, repeat: Infinity, delay: dot * 0.12 }} className="size-1.5 rounded-full bg-fluid" />
            ))}
          </motion.div>
        )}
      </div>
      <div className="border-t border-line p-4">
        {!urgent && (
          <div className="mb-3 flex flex-wrap gap-2">
            {messages.length === 1 &&
              starters.map((starter) => (
                <button key={starter} type="button" onClick={() => send(starter)} className="min-h-10 rounded-full bg-panel px-4 text-[15px] font-medium transition-transform hover:-translate-y-0.5 active:scale-95">
                  {starter}
                </button>
              ))}
            <button
              type="button"
              disabled={waiting || end?.kind === 'breathe'}
              onClick={breathe}
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-fluid px-4 text-[15px] font-medium text-fluid transition-transform hover:-translate-y-0.5 active:scale-95"
            >
              <Wind aria-hidden size={17} />
              Breathe with me
            </button>
          </div>
        )}
        <form onSubmit={submit} className="flex items-center gap-2">
          <input
            value={text}
            onChange={(event) => setText(event.target.value)}
            aria-label="Your message"
            placeholder="Say anything"
            autoComplete="off"
            maxLength={1000}
            className="min-h-12 w-full min-w-0 rounded-full border border-soft bg-page px-5 text-base text-ink placeholder:text-soft hover:border-fluid"
          />
          <button type="submit" aria-label="Send to the chatbot" className="grid size-12 shrink-0 place-items-center rounded-full bg-button text-on-button transition-transform active:scale-90">
            <ArrowUp aria-hidden size={21} />
          </button>
          <button type="button" onClick={clear} aria-label="Clear the conversation" title="Clear the conversation" className="grid size-12 shrink-0 place-items-center rounded-full text-soft hover:text-ink">
            <RotateCcw aria-hidden size={19} />
          </button>
        </form>
        <p className="mt-3 text-sm leading-snug text-soft">This is a demo, not a therapist. Replies are prepared in advance, and what you type stays in your browser.</p>
      </div>
    </div>
  )
}
