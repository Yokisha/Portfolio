import { ArrowUp, RotateCcw, Wind } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { chapter, type Passage } from '../data/companion'
import { answer } from '../lib/companion'

type Message = { id: number; from: 'you' | 'bot'; kind?: 'text' | 'crisis' | 'breathe'; text: string; source?: Passage }

const hello: Message = { id: 0, from: 'bot', kind: 'text', text: 'Hi, I am glad you are here. How are you feeling today? You can also ask me about mental health or stigma.' }
const starters = ['I feel overwhelmed', 'I had a good day', 'What is stigma?', 'Is anxiety normal?']
const steps = ['Breathe in', 'Breathe out']

function Help() {
  return (
    <>
      <p>I am really glad you told me, and I am concerned about you. You deserve a real person with you right now, and I am only a small program.</p>
      <ul className="mt-3 list-disc space-y-1.5 pl-5">
        <li>In immediate danger, call your local emergency number.</li>
        <li>
          In Nepal, call <a href="tel:1166" className="font-semibold underline underline-offset-4">1166</a>, the National Suicide Prevention Helpline.
        </li>
        <li>
          In the US, call or text <a href="tel:988" className="font-semibold underline underline-offset-4">988</a>.
        </li>
        <li>
          Anywhere else,{' '}
          <a href="https://findahelpline.com" target="_blank" rel="noreferrer" className="font-semibold underline underline-offset-4">findahelpline.com</a> lists helplines by country.
        </li>
      </ul>
      <p className="mt-3">If you can, ask someone you trust to stay with you.</p>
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
  const [messages, setMessages] = useState<Message[]>([hello])
  const [text, setText] = useState('')
  const [typing, setTyping] = useState(false)
  const [urgent, setUrgent] = useState(false)
  const log = useRef<HTMLDivElement>(null)
  const timer = useRef<number>(undefined)
  const count = useRef(1)

  useEffect(() => () => clearTimeout(timer.current), [])
  useEffect(() => {
    const box = log.current
    if (!box || messages.length < 2) return
    const newest = box.lastElementChild as HTMLElement
    box.scrollTo({ top: Math.min(newest.offsetTop - 12, box.scrollHeight), behavior: 'smooth' })
  }, [messages, typing])

  const add = (message: Omit<Message, 'id'>) => setMessages((all) => [...all, { ...message, id: count.current++ }])

  function send(words: string) {
    const said = words.trim()
    if (!said || typing) return
    const reply = answer(said, messages.length >> 1)
    add({ from: 'you', text: said })
    setText('')
    if (reply.kind === 'crisis' || urgent) {
      setUrgent(true)
      add({ from: 'bot', kind: 'crisis', text: '' })
      return
    }
    setTyping(true)
    timer.current = window.setTimeout(() => {
      setTyping(false)
      add({ from: 'bot', kind: 'text', text: reply.text, source: reply.source })
    }, 700)
  }

  function submit(event: FormEvent) {
    event.preventDefault()
    send(text)
  }

  function clear() {
    clearTimeout(timer.current)
    setTyping(false)
    setUrgent(false)
    setMessages([hello])
  }

  return (
    <div className="overflow-hidden rounded-xl border border-line bg-page">
      <div ref={log} role="log" aria-label="Conversation" tabIndex={0} className="relative h-[25rem] space-y-3 overflow-y-auto p-4 sm:p-6">
        {messages.map(({ id, from, kind, text: words, source }) => (
          <motion.div
            key={id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`w-fit max-w-[88%] rounded-2xl px-4 py-2.5 text-base break-words ${from === 'you' ? 'ml-auto rounded-br-md bg-button text-on-button' : 'rounded-bl-md bg-panel'} ${kind === 'crisis' ? 'border-2 border-fluid' : ''}`}
          >
            <span className="sr-only">{from === 'you' ? 'You: ' : 'Chatbot: '}</span>
            {kind === 'crisis' ? <Help /> : kind === 'breathe' ? <Breathe /> : <p>{words}</p>}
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
        {typing && (
          <div className="flex w-fit gap-1.5 rounded-2xl rounded-bl-md bg-panel px-4 py-4">
            <span className="sr-only">Chatbot is replying</span>
            {[0, 1, 2].map((dot) => (
              <motion.span key={dot} aria-hidden animate={{ y: [0, -4, 0] }} transition={{ duration: 0.7, repeat: Infinity, delay: dot * 0.12 }} className="size-1.5 rounded-full bg-fluid" />
            ))}
          </div>
        )}
      </div>
      <div className="border-t border-line p-4 sm:px-6">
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
              disabled={typing}
              onClick={() => add({ from: 'bot', kind: 'breathe', text: '' })}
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
            maxLength={500}
            className="min-h-12 w-full min-w-0 rounded-full border border-soft bg-page px-5 text-base text-ink placeholder:text-soft hover:border-fluid"
          />
          <button type="submit" aria-label="Send to the chatbot" className="grid size-12 shrink-0 place-items-center rounded-full bg-button text-on-button transition-transform active:scale-90">
            <ArrowUp aria-hidden size={21} />
          </button>
          <button type="button" onClick={clear} aria-label="Clear the conversation" title="Clear the conversation" className="grid size-12 shrink-0 place-items-center rounded-full text-soft hover:text-ink">
            <RotateCcw aria-hidden size={19} />
          </button>
        </form>
      </div>
    </div>
  )
}
