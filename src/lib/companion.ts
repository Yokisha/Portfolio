import { beside, facts, helped, helpedOther, open, passages, small, topics, type Passage, type Topic } from '../data/companion.ts'
import { plain, risk } from './safety.ts'

export type Turn = { from: 'you' | 'bot'; text: string }
export type Reply = { kind: 'crisis' | 'other' | 'text'; text: string; source?: Passage }

const common = new Set(
  'the and are for from has have how into its not that their them then there these they this was were what when where which who why will with would you your can could does did about any some than too very just like get got more most much tell know really only also been being but had her his him she our out own say says should'.split(' '),
)

const synonyms: Record<string, string> = {
  common: 'prevalence', many: 'prevalence', often: 'prevalence', statistics: 'prevalence',
  teenager: 'adolescents', teenagers: 'adolescents', teen: 'adolescents', teens: 'adolescents', youth: 'adolescents young', students: 'school', student: 'school',
  kid: 'children', kids: 'children', child: 'children',
  difference: 'separate distinguish', different: 'separate distinguish',
  mean: 'definition', meaning: 'definition', define: 'definition',
  cause: 'causes', reduce: 'interventions', stop: 'interventions', fix: 'interventions', end: 'interventions',
  discrimination: 'stigma', prejudice: 'stigma', stigmatize: 'stigma', stigmatise: 'stigma', judged: 'stigma', judge: 'stigma', shame: 'stigma',
  television: 'media', news: 'media', films: 'media', movies: 'media', culture: 'culture', anxious: 'anxiety', sadness: 'depression',
}

function stem(word: string) {
  for (const end of ['ization', 'isation', 'ations', 'ation', 'izing', 'ising', 'ized', 'ised', 'ize', 'ise', 'ments', 'ment', 'ness', 'ings', 'ing', 'ies', 'ed', 'es', 's'])
    if (word.endsWith(end) && word.length - end.length >= 4) return word.slice(0, -end.length) + (end === 'ies' ? 'y' : '')
  return word
}

function prepare(text: string, expand = false) {
  let words = (text.toLowerCase().match(/[a-z]+/g) ?? []).filter((word) => word.length > 2 && !common.has(word))
  if (expand && words.some((word) => seen.has(stem(word))) && /^\s*(what('s| is| does| do)|define|meaning)\b/i.test(text)) words.push('definition')
  if (expand) words = words.flatMap((word) => [word, ...(synonyms[word]?.split(' ') ?? [])])
  return words.map(stem)
}

const documents = passages.map(({ text, topic }) => prepare(`${text} ${topic}`))
const seen = new Map<string, number>()
documents.forEach((words) => new Set(words).forEach((word) => seen.set(word, (seen.get(word) ?? 0) + 1)))

function vector(words: string[]) {
  const counts = new Map<string, number>()
  words.forEach((word) => seen.has(word) && counts.set(word, (counts.get(word) ?? 0) + 1))
  const weights = new Map([...counts].map(([word, count]) => [word, (1 + Math.log(count)) * (Math.log((1 + documents.length) / (1 + seen.get(word)!)) + 1)]))
  const length = Math.hypot(...weights.values()) || 1
  return new Map([...weights].map(([word, weight]) => [word, weight / length]))
}

const index = documents.map(vector)

export function retrieve(question: string): Passage | null {
  const query = vector(prepare(question, true))
  let best: Passage | null = null
  let top = 0.24
  index.forEach((document, place) => {
    let score = 0
    query.forEach((weight, word) => (score += weight * (document.get(word) ?? 0)))
    if (score > top) {
      top = score
      best = passages[place]
    }
  })
  return best
}

const asks = /\?\s*$|^(what|why|how|who|when|where|is|are|do|does|can|could|should|tell me|explain|define)\b/i
const personal = /\b(i|i'm|im|i've|ive|me|my|myself|feel|feeling)\b/i
const advice = /\b(what (should|can|do) i( do)?|how (do|can|should) i|help me|any (advice|tips|ideas)|what now|should i|how to)\b/i
const yes = /^(yes|yeah|yea|yep|ya|sometimes|maybe|kind of|a little|i think so|i do|i am|i have|ho|huncha)\b/i
const no = /^(no|nope|nah|not really|never|hoina)\b/i
const unsure = /^(i don'?t know|idk|not sure|ok|okay|hmm+|maybe)[\s.!]*$/i

export const direct = 'I want to ask you something directly, because it matters: are you having thoughts of ending your life or hurting yourself?'

const bright = ({ name }: Topic) => ['win', 'fine'].includes(name)
const vague = ({ name }: Topic) => ['fine', 'sad', 'nepali'].includes(name)
const topicOf = (text: string) => topics.find(({ match }) => match.test(text))

export function answer(message: string, history: Turn[] = []): Reply {
  const text = plain(message)
  const level = risk(text)
  if (level === 'crisis') return { kind: level, text: helped }
  if (level === 'other') return { kind: level, text: helpedOther }

  const said = history.filter(({ from }) => from === 'bot').map((turn) => turn.text)
  const last = said.at(-1) ?? ''
  const fresh = (lines: string[]) => lines.find((line) => !said.some((old) => old.includes(line)))
  const reply = (line: string): Reply => ({ kind: 'text', text: line })
  const follow = (topic: Topic) => fresh(topic.more) ?? fresh(topic.tips) ?? fresh(open) ?? 'I am still here. What else is on your mind?'

  if (last.includes(direct)) {
    if (yes.test(text) || unsure.test(text)) return { kind: 'crisis', text: helped }
    if (no.test(text)) return reply('Thank you for telling me. If that ever changes, please reach a person straight away. 1166 in Nepal is for exactly that. What has been making things feel so heavy?')
  }
  if (level === 'concern' && !said.some((old) => old.includes(direct))) return reply(`That sounds very heavy, and I am glad you told me. ${direct}`)

  if (said.includes(helped)) return reply(fresh(beside) ?? beside[3])

  const quick = small.find(({ match }) => match.test(text))
  if (quick) return reply(fresh(quick.replies) ?? quick.replies[0])

  const current = history.filter(({ from }) => from === 'you').map((turn) => topicOf(plain(turn.text))).filter((topic) => topic !== undefined).reduce<Topic | undefined>((kept, topic) => (kept && vague(topic) && !bright(kept) ? kept : topic), undefined)
  const named = topicOf(text)
  const about = named && (!current || !vague(named) || bright(current)) ? named : (current ?? named)

  if (advice.test(text) && about) return reply(fresh(about.tips) ?? follow(about))

  const question = asks.test(text)
  if (question && !/\b(i|i'm|im|my)\b/i.test(text)) {
    const fact = facts.find(({ match }) => match.test(text))
    if (fact) return reply(fact.replies[0])
    const source = retrieve(text)
    if (source) return { kind: 'text', text: 'Here is what my reference chapter says:', source }
    if (!personal.test(text) && !about)
      return reply('I do not have a reliable answer to that, so I would rather not guess. You can ask me about therapy, panic, sleep or stigma, or just tell me how you are.')
  }

  if (question && !about && /^(why|how|when|what|which|will|did|does)\b/i.test(text))
    return reply(fresh(['I do not know the answer to that, and I would rather say so than guess. What do you already know about it, and what worries you most?']) ?? follow(topics.find(({ name }) => name === 'worry')!))

  if (about && about !== current) return reply(fresh(about.open) ?? follow(about))
  if (about) return reply(follow(about))
  if (unsure.test(text) || no.test(text)) return reply(fresh(['That is all right. You do not need the right words. Is it more of a heavy feeling, a restless one, or a tired one?']) ?? fresh(open) ?? open[0])
  return reply(fresh(open) ?? 'I am still here. What else is on your mind?')
}
