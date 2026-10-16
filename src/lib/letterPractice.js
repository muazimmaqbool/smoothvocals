import { letterPractice } from '../data/letterPractice.js'

export const practiceAlphabet = Object.keys(letterPractice)
const KEY = 'smoothvocals-letter-practice'
export function normalizePracticeLetters(letters) {
  return [...new Set((Array.isArray(letters) ? letters : []).filter(value => typeof value === 'string').map(value => value.trim().toUpperCase()).filter(value => practiceAlphabet.includes(value)))].sort()
}
export function generateLetterPractice(letters, position) {
  const selected = normalizePracticeLetters(letters)
  if (!selected.length) throw new Error('Choose at least one letter to create practice text.')
  if (!['beginning', 'anywhere'].includes(position)) throw new Error('Choose beginning of each sentence or anywhere in words.')
  const offset = position === 'beginning' ? 0 : 2
  return {
    letters: selected, position,
    paragraph: position === 'beginning' ? selected.map(letter => letterPractice[letter][0]).join('\n\n') : ['It is a calm afternoon, with small things to notice along the way.', ...selected.map(letter => letterPractice[letter][offset]), 'I take my time with each sentence and leave room for a comfortable pause.'].join(' '),
    twisters: selected.map(letter => letterPractice[letter][offset + 1]).join('\n'),
  }
}
export function loadLetterPreferences(storage) {
  try {
    const saved = JSON.parse((storage ?? globalThis.localStorage).getItem(KEY))
    return { letters: normalizePracticeLetters(saved?.letters), position: saved?.position === 'anywhere' ? 'anywhere' : 'beginning' }
  } catch { return { letters: [], position: 'beginning' } }
}
export function saveLetterPreferences(preferences, storage) {
  try { (storage ?? globalThis.localStorage).setItem(KEY, JSON.stringify(preferences)); return true } catch { return false }
}
