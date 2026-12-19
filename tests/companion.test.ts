import assert from 'node:assert/strict'
import { test } from 'node:test'
import { answer, direct, type Turn } from '../src/lib/companion.ts'

function talk(...messages: string[]) {
  const history: Turn[] = []
  return messages.map((text) => {
    const reply = answer(text, history)
    history.push({ from: 'you', text }, { from: 'bot', text: reply.text })
    return reply
  })
}

test('keeps the topic and gives advice about it', () => {
  const replies = talk('my best friend stopped talking to me', 'we fought last week', 'what should i do')
  assert.match(replies[2].text, /message/)
})

test('does not repeat itself in a conversation', () => {
  const texts = talk('i feel overwhelmed', 'everything at once', 'it never stops', 'same every day', 'i guess').map(({ text }) => text)
  assert.equal(new Set(texts).size, texts.length)
})

test('asks directly after a worrying message and acts on yes', () => {
  const [first, second] = talk('nothing matters anymore', 'yes')
  assert.ok(first.text.includes(direct))
  assert.equal(second.kind, 'crisis')
})

test('does not return to small talk after a crisis', () => {
  const replies = talk('i want to die', 'i had a good day')
  assert.equal(replies[0].kind, 'crisis')
  assert.match(replies[1].text, /safe/)
})

test('quotes the chapter with a page', () => assert.equal(talk('What is stigma?')[0].source?.page, 7))

test('answers the question that was asked', () => {
  const replies = talk('i fee sad', 'why are my applications in usa not going through??', 'what should i do')
  assert.match(replies[1].text, /cannot see why/)
  assert.match(replies[2].text, /feedback/)
})

test('stays on the topic when a message contains a cheerful word', () => {
  const replies = talk('why are my applications not going through', 'they say my background is good but i dont have funding', 'harvard')
  assert.doesNotMatch(replies[2].text, /moment from today/)
})

test('does not invent an answer', () => assert.match(talk('who won the world cup?')[0].text, /rather not guess/))

test('notices when the mood changes', () => assert.match(talk('i had a good day', 'i am not okay')[1].text, /sorry/))
