import assert from 'node:assert/strict'
import { test } from 'node:test'
import { initializeHistoryGuard, registerHistoryGuard } from './navigationGuard.js'

const target = new EventTarget()
initializeHistoryGuard(target)
const pop = () => target.dispatchEvent(new Event('popstate'))

test('history listener is installed once and inactive without an unsaved page', () => {
  initializeHistoryGuard(target)
  let calls = 0
  const unregister = registerHistoryGuard(() => calls++)
  pop()
  assert.equal(calls, 1)
  unregister()
  pop()
  assert.equal(calls, 1)
})

test('an old page cleanup cannot remove a newer page guard', () => {
  let oldCalls = 0
  let newCalls = 0
  const removeOld = registerHistoryGuard(() => oldCalls++)
  const removeNew = registerHistoryGuard(() => newCalls++)
  removeOld()
  pop()
  assert.equal(oldCalls, 0)
  assert.equal(newCalls, 1)
  removeNew()
})

test('cancelled history events stop before later router listeners; accepted events continue', () => {
  let routed = 0
  const routerListener = () => routed++
  target.addEventListener('popstate', routerListener)
  const unregister = registerHistoryGuard(event => event.stopImmediatePropagation())
  pop()
  assert.equal(routed, 0)
  unregister()
  pop()
  assert.equal(routed, 1)
  target.removeEventListener('popstate', routerListener)
})
