import { about, chapters, chat, contact, groups, hero, projects, research, skills, timeline } from '../data/content'

type Entry = { sentence: string; place: string; href: string; words: string[]; list?: boolean }
export type Match = { sentence: string; place: string; href: string; terms: Set<string> }

const K = 1.4
const B = 0.6
const ENOUGH = 0.55

const ignored = new Set(
  'a an and are as at be been but by can could did do does for from had has have her how i in into is it its me my of on or our she so some tell that the their them then there these they this to was we were what when where which who whose why will with would yokisha you your about any'.split(' '),
)

const stem = (word: string) =>
  word.length < 4 ? word : word.replace(/(?:ing|ions?|ed|es|s|e)$/, '').replace(/(.)\1$/, '$1')

export const tokens = (text: string) =>
  (text.toLowerCase().replace(/[’']/g, '').match(/[a-z0-9]+(?:[-.][a-z0-9]+)*\+*/g) ?? [])
    .flatMap((word) => (word.includes('-') ? [word.replaceAll('-', ''), ...word.split('-')] : [word]))
    .filter((word) => !ignored.has(word))
    .map(stem)

const entries: Entry[] = []

function add(text: string, place: string, href: string, heading = '') {
  text.split(/(?<=[.?!])\s+(?=[A-Z])/).forEach((sentence) => {
    entries.push({ sentence, place, href, words: [...tokens(sentence), ...tokens(heading)] })
  })
}

add(hero, 'Introduction', '#top')
add(about, 'About', '#about')
chapters.forEach(({ title, text }) => text.forEach((paragraph) => add(paragraph, 'About', '#about', title)))
timeline.forEach(({ when, title, place, text }) => {
  entries.push({ sentence: `${title}, ${place}, ${when}`, place: 'Experience', href: '#experience', words: tokens(`${title} ${place} ${when}`) })
  add(text, 'Experience', '#experience', `${title} ${place}`)
})
skills.forEach(({ title, items }) =>
  entries.push({ sentence: `${title}: ${items.join(', ')}`, place: 'Skills', href: '#skills', words: tokens(`${title} ${items.join(' ')} skill`), list: true }),
)
add(research.title, 'Research', '#research', 'paper publication')
research.points.forEach(({ heading, text }) => add(text, 'Research', '#research', heading))
research.networks.forEach(({ name, text }) => add(text, 'Research', '#research', name))
groups.forEach(({ leads, cards, rows }) =>
  [...leads, ...cards, ...rows].forEach((id) => {
    const { name, summary, problem, features, tools, note } = projects[id]
    const texts = [summary, problem, ...features, ...(note ? [note] : [])]
    texts.forEach((text) => add(text, `Projects, ${name}`, `#card-${id}`, name))
    entries.push({ sentence: `Built with ${tools}`, place: `Projects, ${name}`, href: `#card-${id}`, words: tokens(`built ${tools} ${name}`), list: true })
  }),
)
add(chat.intro, 'Chat', '#chat', 'chat talk mental health chatbot')
add(contact, 'Contact', '#contact', 'contact email message reach')

const average = entries.reduce((sum, { words }) => sum + words.length, 0) / entries.length
const frequency = new Map<string, number>()
entries.forEach(({ words }) => new Set(words).forEach((word) => frequency.set(word, (frequency.get(word) ?? 0) + 1)))

const weight = (word: string) => {
  const found = frequency.get(word) ?? 0
  return Math.log(1 + (entries.length - found + 0.5) / (found + 0.5))
}

export function search(question: string): Match | null {
  const terms = [...new Set(tokens(question))]
  const possible = terms.reduce((sum, term) => sum + weight(term), 0)
  if (!possible) return null

  let best: Entry | null = null
  let top = 0
  for (const entry of entries) {
    let score = 0
    let covered = 0
    for (const term of terms) {
      const count = entry.words.filter((word) => word === term).length
      if (!count) continue
      covered += weight(term)
      score += (weight(term) * count * (K + 1)) / (count + K * (1 - B + (B * entry.words.length) / average))
    }
    if (entry.list) score *= 0.6
    if (covered / possible >= ENOUGH && score > top) {
      top = score
      best = entry
    }
  }
  return best && { sentence: best.sentence, place: best.place, href: best.href, terms: new Set(terms) }
}
