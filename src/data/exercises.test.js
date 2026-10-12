import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readFileSync } from 'node:fs'
import { exercises, exerciseCategories, filterExercises } from './exercises.js'

test('catalog has unique IDs and complete exercises for all five categories', () => {
  assert.equal(new Set(exercises.map(e => e.id)).size, exercises.length)
  assert.equal(exerciseCategories.length, 5)
  for (const category of exerciseCategories) assert.ok(exercises.some(e => e.category === category.id))
  for (const exercise of exercises) {
    assert.ok(exercise.title && exercise.description && exercise.instructions.length)
    assert.ok(exercise.instructions.every(instruction => typeof instruction === 'string' && instruction.trim()))
    assert.ok(Number.isInteger(exercise.estimatedDurationSeconds) && exercise.estimatedDurationSeconds > 0)
  }
})

test('category filtering combines with case-insensitive, trimmed title search', () => {
  assert.equal(filterExercises().length, exercises.length)
  assert.equal(filterExercises('breathing').length, 2)
  assert.equal(filterExercises('breathing', ' ONE BREATH ').length, 1)
  assert.equal(filterExercises('mirror-speaking', 'breath').length, 0)
  assert.equal(filterExercises('all', 'not a real exercise').length, 0)
  assert.equal(filterExercises('reading-aloud', '  ').length, 2)
})

test('mouth/jaw activities have local accessible SVG guides and gentle safety guidance', () => {
  const activities = filterExercises('mouth-jaw')
  assert.equal(activities.length, 4)
  for (const exercise of activities) {
    assert.match(exercise.safetyNote, /Stop if there is pain or discomfort/)
    assert.match(exercise.safetyNote, /professional guidance/)
    assert.ok(exercise.visuals.length >= 3)
    assert.match(exercise.visuals[0].label, /^Start/)
    assert.match(exercise.visuals.at(-1).label, /^End/)
    for (const visual of exercise.visuals) {
      assert.ok(visual.alt && visual.label && visual.description)
      assert.match(visual.src, /^\/illustrations\/[a-z-]+\.svg$/)
      const svg = readFileSync(new URL(`../../public${visual.src}`, import.meta.url), 'utf8')
      assert.match(svg, /<svg/)
      assert.ok(!svg.includes('http', svg.indexOf('viewBox')))
    }
  }
  assert.equal(filterExercises('mouth-jaw', 'rounding').length, 1)
  assert.equal(activities.find(exercise => exercise.id === 'slow-vowel-shapes').visuals.length, 7)
})
