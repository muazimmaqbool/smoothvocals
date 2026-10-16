import assert from 'node:assert/strict'
import { test } from 'node:test'
import { generateLetterPractice, loadLetterPreferences, normalizePracticeLetters, practiceAlphabet, saveLetterPreferences } from './letterPractice.js'
import { letterPractice } from '../data/letterPractice.js'

const words = text => text.toLowerCase().match(/[a-z]+/g) ?? []
test('every English letter has both paragraph and tongue twister text for each word position', () => {
  assert.equal(practiceAlphabet.length, 26)
  for (const letter of practiceAlphabet) {
    const data = letterPractice[letter]
    for (const position of ['beginning', 'anywhere']) {
      const result = generateLetterPractice([letter], position)
      const offset = position === 'beginning' ? 0 : 2
      const matches = word => word.startsWith(letter.toLowerCase())
      assert.ok(words(data[offset]).some(matches), letter + ' paragraph ' + position)
      assert.ok(words(data[offset + 1]).some(matches), letter + ' twister ' + position)
      assert.ok(result.paragraph.includes(data[offset]))
      assert.equal(result.twisters, data[offset + 1])
    }
  }
})
test('multiple selected letters all contribute and text is deterministic, normalized, and deduplicated', () => {
  const result = generateLetterPractice(['s', ' R ', 's', 'T'], 'beginning')
  assert.deepEqual(result.letters, ['R', 'S', 'T'])
  for (const letter of result.letters) assert.ok(result.paragraph.includes(letterPractice[letter][0]) && result.twisters.includes(letterPractice[letter][1]))
  assert.deepEqual(result, generateLetterPractice(['T', 'S', 'R'], 'beginning'))
  assert.deepEqual(generateLetterPractice(practiceAlphabet, 'anywhere').letters, practiceAlphabet)
})
test('empty and invalid choices cannot create text; no user markup enters generated content', () => {
  assert.deepEqual(normalizePracticeLetters(['<b>', 42, null, 'RR', '!', 'r']), ['R'])
  assert.throws(() => generateLetterPractice([], 'beginning'), /at least one/)
  assert.throws(() => generateLetterPractice(['R'], 'unknown'), /beginning/)
  assert.deepEqual(normalizePracticeLetters(null), [])
})
test('preferences persist, sanitize malformed values, and tolerate denied storage', () => {
  let value
  const storage = { getItem: () => value, setItem: (_key, next) => { value = next } }
  assert.equal(saveLetterPreferences({ letters: ['R', 'S'], position: 'anywhere' }, storage), true)
  assert.deepEqual(loadLetterPreferences(storage), { letters: ['R', 'S'], position: 'anywhere' })
  value = '{bad json'; assert.deepEqual(loadLetterPreferences(storage), { letters: [], position: 'beginning' })
  value = JSON.stringify({ letters: ['r', '<b>'], position: 'invalid' }); assert.deepEqual(loadLetterPreferences(storage), { letters: ['R'], position: 'beginning' })
  const denied = { getItem() { throw new Error('denied') }, setItem() { throw new Error('denied') } }
  assert.deepEqual(loadLetterPreferences(denied), { letters: [], position: 'beginning' })
  assert.equal(saveLetterPreferences({}, denied), false)
})

const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean)
test('beginning mode starts every sentence with a selected letter for all A-Z choices', () => {
  for (const letter of practiceAlphabet) {
    const result = generateLetterPractice([letter], 'beginning')
    assert.equal(sentences(result.paragraph).length, 4)
    assert.ok(sentences(result.paragraph).every(sentence => sentence.startsWith(letter)), letter)
    assert.ok(sentences(result.twisters).every(sentence => sentence.startsWith(letter)), letter)
  }
})
test('multiple letters keep every sentence on target and include each chosen letter', () => {
  const result = generateLetterPractice(['A', 'R', 'S'], 'beginning')
  const lines = sentences(result.paragraph)
  assert.equal(lines.length, 12)
  assert.ok(lines.every(line => result.letters.includes(line[0])))
  for (const letter of result.letters) assert.equal(lines.filter(line => line.startsWith(letter)).length, 4)
  assert.ok(result.paragraph.startsWith('Adam ate an amazing apple.'))
  assert.ok(result.paragraph.includes('At last, everyone admired the amazing apple arrangement!'))
})

test('anywhere mode frequently uses target-initial words after the start of sentences for A-Z', () => {
  for (const letter of practiceAlphabet) {
    const result = generateLetterPractice([letter], 'anywhere')
    for (const sentence of sentences(result.paragraph)) {
      const targets = words(sentence).slice(1).filter(word => word.startsWith(letter.toLowerCase()))
      assert.ok(targets.length >= 3, letter + ': ' + sentence)
    }
    assert.ok(words(result.twisters).slice(1).filter(word => word.startsWith(letter.toLowerCase())).length >= 3, letter)
  }
})
test('O anywhere text includes orange, old, and open rather than just internal O letters', () => {
  const result = generateLetterPractice(['O'], 'anywhere')
  for (const word of ['orange', 'old', 'open']) assert.ok(words(result.paragraph).includes(word))
  const multiple = generateLetterPractice(['O', 'B'], 'anywhere')
  for (const letter of ['O', 'B']) assert.ok(multiple.paragraph.includes(letterPractice[letter][2]))
})
