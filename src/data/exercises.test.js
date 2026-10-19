import assert from 'node:assert/strict'
import { test } from 'node:test'
import { communicationActivities } from './communicationActivities.js'
import { mirrorActivities } from './mirrorActivities.js'
import { exercises, exerciseCategories, filterExercises } from './exercises.js'

test('catalog has unique IDs and complete exercises for all six categories', () => {
  assert.equal(new Set(exercises.map(e => e.id)).size, exercises.length)
  assert.equal(exerciseCategories.length, 6)
  for (const category of exerciseCategories) {
    // Every category needs a visible name on cards, filters, and progress.
    assert.ok(typeof category.label === 'string' && category.label.trim())
    assert.ok(exercises.some(e => e.category === category.id))
  }
  for (const exercise of exercises) {
    assert.ok(exercise.title && exercise.description && exercise.instructions.length)
    assert.ok(exercise.instructions.every(instruction => typeof instruction === 'string' && instruction.trim()))
    if (exercise.untimed) assert.equal(exercise.estimatedDurationSeconds, undefined)
    else assert.ok(Number.isInteger(exercise.estimatedDurationSeconds) && exercise.estimatedDurationSeconds > 0)
  }
})

test('category filtering combines with case-insensitive, trimmed title search', () => {
  assert.equal(filterExercises().length, exercises.length)
  assert.equal(filterExercises('mirror-speaking').length, 1)
  assert.equal(filterExercises('letter-practice').length, 1)
  assert.equal(filterExercises('tongue-twisters').length, 1)
  assert.equal(filterExercises('breathing').length, 2)
  assert.equal(filterExercises('breathing', ' ONE BREATH ').length, 1)
  assert.equal(filterExercises('mirror-speaking', 'breath').length, 0)
  assert.equal(filterExercises('all', 'not a real exercise').length, 0)
  assert.equal(filterExercises('reading-aloud', '  ').length, 1)
})

test('merged mirror choices have unique IDs and complete activity guides', () => {
  assert.equal(mirrorActivities.length, 2)
  assert.equal(new Set(mirrorActivities.map(item => item.id)).size, 2)
  for (const activity of mirrorActivities) {
    assert.ok(activity.title && activity.description && activity.purpose)
    assert.equal(activity.instructions.length, 4)
    assert.ok(activity.instructions.every(item => typeof item === 'string' && item.trim()))
  }
})

// All eight choices share one untimed exercise.
test('everyday communication contains eight complete selectable activities under one exercise', () => {
  assert.equal(filterExercises('communication').length, 1)
  assert.equal(filterExercises('communication')[0].id, 'everyday-communication')
  assert.equal(filterExercises('communication')[0].untimed, true)
  assert.deepEqual(communicationActivities.map(item => item.id), [
    'express-needs', 'clarification', 'everyday-situations', 'interests',
    'prepare-conversation', 'describe-day', 'communication-preferences', 'boundaries',
  ])
  for (const activity of communicationActivities) {
    assert.ok(activity.title && activity.description && activity.purpose && activity.example)
    assert.ok(activity.prompts.length >= 2)
    assert.equal(activity.instructions.length, 4)
    assert.ok(activity.instructions.every(item => typeof item === 'string' && item.trim()))
  }
})
