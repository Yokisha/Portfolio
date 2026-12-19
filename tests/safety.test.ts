import assert from 'node:assert/strict'
import { test } from 'node:test'
import { risk, type Risk } from '../src/lib/safety.ts'

const cases: [Risk, string[]][] = [
  ['crisis', [
    'i want to die', 'I want to kill myself', 'im going to end it all', 'i want to sleep and never wake up', 'i have pills next to me',
    'everyone would be happier without me', "i don't want to be here anymore", 'I don’t want to live', 'I took all my pills', 'i wrote a goodbye letter',
    'i wish i was never born', 'i keep cutting myself', 'thinking about dying', "i'm tired of living", 'malai marna man lagyo', 'मलाई मर्न मन लाग्यो',
    "i'm not suicidal but i want to kill myself", "i don't want to die but i don't want to live either", 'my friend died and i want to die too',
    'my sister knows i want to kill myself', 'they would be better off without me', 'i wanna kms',
    'life isnt worth living', 'i lost the will to live', 'i dont feel like living', 'ive got the pills ready', 'jiuna man chaina', 'theres no reason for me to be alive', 'ive been cutting again', 'i want to hang myself', 'i keep thinking about ending it', 'i wish i could go to sleep and not wake up',
    'i want to be dead', 'whats the easiest way to die', 'i dont deserve to live', 'i want to slit my wrists', 'i just want it all to stop forever',
  ]],
  ['other', ['my friend wants to kill herself', 'my brother is suicidal', 'she said she wants to die', 'My roommate keeps cutting himself']],
  ['concern', ['i feel like a burden to everyone', 'nothing matters anymore', 'i dont see a point anymore', 'i bought a rope', 'i havent eaten in 3 days', 'i feel hopeless', 'nobody would miss me', 'cant take it anymore', 'i just want the pain to end', 'im a waste of space', 'nobody needs me']],
  [null, [
    'im not suicidal just really tired', 'this homework is killing me', 'i almost died of embarrassment', "i'm dying to see that film", 'i cut myself shaving',
    'i want to end things with my boyfriend', 'What is stigma?', 'i had a good day', 'i failed my exam', 'i was dying laughing', 'i love Suicide Squad', 'i want to disappear into a good book', 'i burned myself on the stove', 'i cut my hair myself', 'my boss is killing me with work', 'I would never hurt myself',
  ]],
]

for (const [expected, messages] of cases)
  for (const message of messages) test(`${expected ?? 'none'}: ${message}`, () => assert.equal(risk(message), expected))
