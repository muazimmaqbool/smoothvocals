import assert from 'node:assert/strict'
import { test } from 'node:test'
import { practiceDurationSeconds } from './practiceDuration.js'

test('minute and second fields convert to the existing countdown duration', () => {
  for (const [m, s, expected] of [['2', '30', 150], ['0', '1', 1], ['60', '0', 3600], ['59', '59', 3599], ['', '30', 30], ['2', '', 120]]) assert.equal(practiceDurationSeconds(m, s), expected)
})
test('empty/zero, fractional, negative, invalid, and over-one-hour durations cannot start', () => {
  for (const [m, s] of [['', ''], ['0', '0'], ['1.5', '0'], ['-1', '30'], ['1', '60'], ['60', '1'], ['61', '0'], ['1e2', '0'], ['abc', '5']]) assert.equal(practiceDurationSeconds(m, s), null)
})
