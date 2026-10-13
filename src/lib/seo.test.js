import assert from 'node:assert/strict'
import { test } from 'node:test'
import { exercises } from '../data/exercises.js'
import { builtPaths, publicPaths, getPageSeo, getStructuredData, renderSeoTags, SITE_URL } from './seo.js'

test('every public page has a distinct title, description, and clean absolute canonical', () => {
  assert.equal(new Set(publicPaths.map(path => getPageSeo(path).title)).size, publicPaths.length)
  for (const path of publicPaths) {
    const page = getPageSeo(path)
    assert.ok(page.title.includes('SmoothVocals'))
    assert.ok(page.description.length > 50)
    assert.equal(page.robots, 'index, follow')
    assert.equal(page.canonical, SITE_URL + path)
  }
  assert.equal(getPageSeo('/reading/?source=share#text').canonical, `${SITE_URL}/reading`)
})

test('private pages, invalid exercise IDs and unknown routes are not indexable', () => {
  for (const path of ['/dashboard', '/recordings', '/progress', '/practice/invalid', '/unknown', '/__error__']) {
    assert.equal(getPageSeo(path).robots, 'noindex, follow')
    assert.equal(getPageSeo(path).canonical, null)
    assert.ok(!publicPaths.includes(path))
    assert.ok(!renderSeoTags(path).includes('application/ld+json'))
  }
  assert.ok(builtPaths.includes('/recordings'))
})

test('HTML provides share metadata without inventing ratings', () => {
  const html = renderSeoTags('/practice/tongue-twisters')
  assert.ok(html.includes('property="og:title"'))
  assert.ok(html.includes('name="twitter:card" content="summary_large_image"'))
  assert.ok(html.includes(`${SITE_URL}/og-image.png`))
  assert.ok(html.includes('application/ld+json'))
  assert.equal((html.match(/rel="canonical"/g) ?? []).length, 1)
  const data = getStructuredData()
  assert.equal(data['@graph'][1]['@type'], 'WebApplication')
  assert.ok(!JSON.stringify(data).includes('aggregateRating'))
})

test('HTML escapes exercise text before inserting it into title and meta attributes', () => {
  const exercise = exercises[0]
  const original = { title: exercise.title, description: exercise.description }
  try {
    exercise.title = 'A <quiet> & "comfortable" breath'
    exercise.description = 'Try <b>gentle</b> practice & "comfortable" pauses.'
    const html = renderSeoTags(`/practice/${exercise.id}`)
    assert.ok(html.includes('A &lt;quiet&gt; &amp; &quot;comfortable&quot; breath'))
    assert.ok(html.includes('Try &lt;b&gt;gentle&lt;/b&gt; practice &amp; &quot;comfortable&quot; pauses.'))
    assert.ok(!html.includes('<b>gentle</b>'))
  } finally {
    Object.assign(exercise, original)
  }
})
