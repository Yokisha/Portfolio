import { useSyncExternalStore } from 'react'
import { helped, helpedOther, type Passage } from '../data/companion'
import { answer } from './companion'
import { risk } from './safety'

export type Message = { id: number; from: 'you' | 'bot'; kind: 'text' | 'crisis' | 'other' | 'breathe'; text: string; source?: Passage }
type State = { messages: Message[]; waiting: boolean; urgent: boolean }

const hello: Message = { id: 0, from: 'bot', kind: 'text', text: 'Hi, I am glad you are here. How are you feeling today? You can also ask me about stress, sleep, therapy or stigma.' }

let state: State = { messages: [hello], waiting: false, urgent: false }
let next = 1
let control: AbortController | null = null
const listeners = new Set<() => void>()

function set(change: Partial<State>) {
  state = { ...state, ...change }
  listeners.forEach((listener) => listener())
}

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => void listeners.delete(listener)
}

export const useConversation = () => useSyncExternalStore(subscribe, () => state)

function add(message: Omit<Message, 'id'>) {
  const id = next++
  set({ messages: [...state.messages, { ...message, id }] })
  return id
}

const help = (kind: 'crisis' | 'other') => {
  add({ from: 'bot', kind, text: kind === 'crisis' ? helped : helpedOther })
  set({ waiting: false, urgent: state.urgent || kind === 'crisis' })
}

const wait = (time: number, signal: AbortSignal) =>
  new Promise<void>((resolve, reject) => {
    const timer = setTimeout(resolve, time)
    signal.addEventListener('abort', () => (clearTimeout(timer), reject(signal.reason)))
  })

export async function send(words: string) {
  const text = words.trim()
  if (!text || control) return
  const turns = state.messages.filter((message) => message.text).map(({ from, text }) => ({ from, text }))
  add({ from: 'you', kind: 'text', text })
  const level = risk(text)
  if (level === 'crisis' || level === 'other') return help(level)

  const { signal } = (control = new AbortController())
  const mine = control
  set({ waiting: true })
  try {
    const reply = answer(text, turns)
    await wait(Math.min(1500, 500 + reply.text.length * 5), signal)
    if (reply.kind !== 'text') return help(reply.kind)
    add({ from: 'bot', kind: 'text', text: reply.text, source: reply.source })
  } catch {
    return
  } finally {
    if (control === mine) {
      control = null
      set({ waiting: false })
    }
  }
}

export const breathe = () => add({ from: 'bot', kind: 'breathe', text: '' })

export function clear() {
  control?.abort()
  control = null
  set({ messages: [{ ...hello, id: next++ }], waiting: false, urgent: false })
}
