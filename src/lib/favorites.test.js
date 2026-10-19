import assert from 'node:assert/strict'
import { test } from 'node:test'
import { FAVORITES_KEY, loadFavoriteExercises, normalizeFavoriteExercises, saveFavoriteExercises, toggleFavoriteExercise } from './favorites.js'

function memoryStorage() {
  const values = new Map()
  return { getItem: key => values.get(key) ?? null, setItem: (key, value) => values.set(key, value) }
}

test('favorites persist independently from practice and recording data', () => {
  const storage = memoryStorage()
  storage.setItem('speaksteady-reading-draft', 'Keep my draft')
  assert.deepEqual(loadFavoriteExercises(storage), [])
  saveFavoriteExercises(['breathing', 'everyday-communication'], storage)
  assert.deepEqual(loadFavoriteExercises(storage), ['breathing', 'everyday-communication'])
  assert.equal(storage.getItem('speaksteady-reading-draft'), 'Keep my draft')
})

test('invalid, duplicate, and removed exercise IDs do not become favorites', () => {
  assert.deepEqual(normalizeFavoriteExercises(['breathing', 'missing', 'breathing', null, {}, 'mirror-speaking']), ['breathing', 'mirror-speaking'])
  for (const value of [null, 'breathing', {}, 5]) assert.deepEqual(normalizeFavoriteExercises(value), [])
})

test('damaged stored preferences do not break loading', () => {
  const storage = memoryStorage()
  for (const value of ['{broken', '{}', 'null', '5']) {
    storage.setItem(FAVORITES_KEY, value)
    assert.deepEqual(loadFavoriteExercises(storage), [])
  }
})

test('toggling adds and removes favorites without changing the original array', () => {
  const current = ['breathing']
  const added = toggleFavoriteExercise(current, 'mirror-speaking')
  assert.deepEqual(current, ['breathing'])
  assert.deepEqual(added, ['breathing', 'mirror-speaking'])
  assert.deepEqual(toggleFavoriteExercise(added, 'breathing'), ['mirror-speaking'])
  assert.deepEqual(toggleFavoriteExercise(current, 'unknown'), current)
})

test('storage failures are passed to the interface so it can explain visit-only favorites', () => {
  const unavailable = { getItem() { throw new Error('Blocked') }, setItem() { throw new Error('Full') } }
  assert.throws(() => loadFavoriteExercises(unavailable), /Blocked/)
  assert.throws(() => saveFavoriteExercises(['breathing'], unavailable), /Full/)
})
