import { feelings, passages, small, type Passage } from '../data/companion'

export type Reply = { kind: 'crisis' | 'text'; text: string; source?: Passage }

const crisis = new RegExp(
  [
    'kill(ed|ing)? my ?self\\b', '\\bkill me\\b', '\\bend(ing)? (my life|it all|my own life)\\b', '\\bsuicid', '\\b(want|wanna|going|ready|wish) (to |i could )?die\\b',
    "\\b(don'?t|do not|didn'?t) (want to|wanna) (live|be here|exist|be alive|wake up)\\b", '\\bbetter off (dead|without me)\\b',
    '\\b(hurt|harm|cut)(ting|ing)? my ?self\\b', '\\bself[- ]?harm', '\\bno (reason|point) (to live|(in )?living)\\b', '\\btak(e|ing) my (own )?life\\b',
    '\\bwish i (was|were) (dead|never born)\\b', '\\boverdos', '\\bunalive\\b', '\\bkms\\b', '\\bwants? to die\\b', '\\b(feel(ing)?|am|be) (so )?suicidal\\b',
    "\\b(can'?t|cannot) go on( anymore| any more)?\\b", "\\b(can'?t|cannot) do this any ?more\\b", "\\b(want|wanna|wish)( to| i could)? (just )?disappear\\b", '\\bend(ing)? things\\b',
    '\\b(hate|done with|tired of) (my life|living|being alive)\\b', '\\b(think|thinking|thoughts?|dream|dreaming) (about|of) (my )?(own )?(death|dying)\\b', '\\bjump(ing)? (off|from|in front)\\b',
    '\\bbetter (off )?(if|when) i (was|were|am|wasn.?t|weren.?t) (gone|dead|here|not here)\\b', '\\b(should|could|might) (just )?die\\b', '\\bnot be (here|alive) any ?more\\b', '\\baa?tma ?hatya', '\\bmarna man', '\\bmarn[ae] mann',
  ].join('|'),
  'i',
)

export const isCrisis = (text: string) => crisis.test(text.replace(/[’‘]/g, "'"))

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

export function answer(message: string, turn: number): Reply {
  const text = message.replace(/[’‘]/g, "'").trim()
  if (isCrisis(text)) return { kind: 'crisis', text: '' }

  const line = (options: string[]) => options[turn % options.length]
  const quick = small.find(({ match }) => match.test(text))
  if (quick) return { kind: 'text', text: line(quick.replies) }

  const own = personal.test(text) || !asks.test(text)
  const feeling = own && feelings.find(({ match }) => match.test(text))
  if (feeling) return { kind: 'text', text: line(feeling.replies) }

  const source = asks.test(text) || !personal.test(text) ? retrieve(text) : null
  if (source) return { kind: 'text', text: 'Here is what my reference chapter says:', source }

  if (asks.test(text) && !personal.test(text))
    return { kind: 'text', text: 'My reference chapter does not cover that, so I would rather not guess. You can ask me about mental health, stigma or young people, or just tell me how you are.' }
  return {
    kind: 'text',
    text: line([
      'Thank you for telling me. What part of it is on your mind the most?',
      'I hear you. How has that been sitting with you today?',
      'That sounds worth talking about. Is there someone you trust who knows about it too?',
    ]),
  }
}
