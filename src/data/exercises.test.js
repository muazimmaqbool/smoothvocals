import assert from 'node:assert/strict'
import { test } from 'node:test'
import { exercises, exerciseCategories, filterExercises } from './exercises.js'

test('catalog has unique IDs and complete exercises for all four categories', () => {
  assert.equal(new Set(exercises.map(e => e.id)).size, exercises.length)
  assert.equal(exerciseCategories.length, 4)
  for (const category of exerciseCategories) assert.ok(exercises.some(e => e.category === category.id))
  for (const exercise of exercises) {
    assert.ok(exercise.title && exercise.description && exercise.instructions.length)
    assert.ok(exercise.instructions.every(instruction => typeof instruction === 'string' && instruction.trim()))
    assert.ok(Number.isInteger(exercise.estimatedDurationSeconds) && exercise.estimatedDurationSeconds > 0)
  }
})

test('category filtering combines with case-insensitive, trimmed title search', () => {
  assert.equal(filterExercises().length, exercises.length)
  assert.equal(filterExercises('tongue-twisters').length, 1)
  assert.equal(filterExercises('breathing').length, 2)
  assert.equal(filterExercises('breathing', ' ONE BREATH ').length, 1)
  assert.equal(filterExercises('mirror-speaking', 'breath').length, 0)
  assert.equal(filterExercises('all', 'not a real exercise').length, 0)
  assert.equal(filterExercises('reading-aloud', '  ').length, 1)
})
