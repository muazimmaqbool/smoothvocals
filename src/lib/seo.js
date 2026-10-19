import { exercises } from '../data/exercises.js'

export const SITE_URL = 'https://smoothvocals.com'
export const DEFAULT_DESCRIPTION = 'Practice speaking at your own pace with gentle speech exercises, reading aloud, private voice recordings, and self-reported reflections. No account needed.'
const pages = {
  '/': { title: 'SmoothVocals | Speech Practice at Your Own Pace', description: DEFAULT_DESCRIPTION },
  '/dashboard': { title: 'Your Practice Dashboard | SmoothVocals', description: 'See your saved practice minutes for today and choose a suggested activity. Your personal practice data stays in this browser.', noindex: true },
  '/exercises': { title: 'Speech Exercise Library | SmoothVocals', description: 'Explore gentle breathing, mirror speaking, reading aloud, tongue twisters, letter-focused practice, and everyday communication. Choose a comfortable activity and practice at your own pace.' },
  '/reading': { title: 'Reading Aloud Practice | SmoothVocals', description: 'Practice reading aloud with short, medium, and long passages or your own text. Adjust text size, pause freely, and save your active reading time.' },
  '/recordings': { title: 'Your Voice Recordings | SmoothVocals', description: 'Record and listen back to your voice, with recordings saved only in this browser. Rename or delete your audio whenever you choose.', noindex: true },
  '/progress': { title: 'Your Practice Progress | SmoothVocals', description: 'Review your saved practice minutes, activity history, and self-reported reflections. Your personal progress stays in this browser.', noindex: true },
}
// Only public pages go in the sitemap; personal dashboard and history pages stay out.
export const publicPaths = ['/', '/exercises', '/reading', ...exercises.map(exercise => `/practice/${exercise.id}`)]
export const builtPaths = [...publicPaths, '/dashboard', '/recordings', '/progress']

export function getPageSeo(pathname) {
  // Ignore query strings and trailing slashes when choosing page metadata.
  const path = pathname.split(/[?#]/)[0].replace(/\/+$/, '') || '/'
  const exercise = exercises.find(item => path === `/practice/${item.id}`)
  // Untimed activities must not advertise timer or reflection controls in search previews.
  const page = pages[path] ?? (exercise ? { title: `${exercise.title} — Guided Speech Practice | SmoothVocals`, description: `${exercise.description} ${exercise.untimed ? 'Explore activity prompts and gentle instructions at your own pace, without a timer.' : 'Follow gentle instructions and a pause-friendly timer, then optionally save a self-reported reflection.'}` } : { title: 'Page Not Found | SmoothVocals', description: 'This page is unavailable. Return to the SmoothVocals dashboard or choose an exercise from the library.', noindex: true })
  return { ...page, canonical: page.noindex ? null : `${SITE_URL}${path === '/' ? '/' : path}`, robots: page.noindex ? 'noindex, follow' : 'index, follow' }
}

export function getStructuredData() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, name: 'SmoothVocals', url: `${SITE_URL}/`, description: DEFAULT_DESCRIPTION, inLanguage: 'en' },
      { '@type': 'WebApplication', '@id': `${SITE_URL}/#app`, name: 'SmoothVocals', url: `${SITE_URL}/`, description: DEFAULT_DESCRIPTION, applicationCategory: 'LifestyleApplication', operatingSystem: 'Web', browserRequirements: 'Requires JavaScript. Microphone recording requires HTTPS and permission.', inLanguage: 'en' },
    ],
  }
}

const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])

/** Shared by the production HTML generator and client-side navigation. */
export function renderSeoTags(pathname) {
  const page = getPageSeo(pathname)
  const tags = [
    `<title>${escapeHtml(page.title)}</title>`,
    `<meta name="description" content="${escapeHtml(page.description)}" />`,
    `<meta name="robots" content="${page.robots}" />`,
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="SmoothVocals" />',
    '<meta property="og:locale" content="en_US" />',
    `<meta property="og:title" content="${escapeHtml(page.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(page.description)}" />`,
    `<meta property="og:image" content="${SITE_URL}/og-image.png" />`,
    '<meta property="og:image:type" content="image/png" />',
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta property="og:image:alt" content="SmoothVocals — speech practice at your own pace" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${escapeHtml(page.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(page.description)}" />`,
    `<meta name="twitter:image" content="${SITE_URL}/og-image.png" />`,
    '<meta name="twitter:image:alt" content="SmoothVocals — speech practice at your own pace" />',
  ]
  if (page.canonical) {
    tags.push(`<link rel="canonical" href="${page.canonical}" />`, `<meta property="og:url" content="${page.canonical}" />`)
    tags.push(`<script id="seo-structured-data" type="application/ld+json">${JSON.stringify(getStructuredData()).replace(/</g, '\\u003c')}</script>`)
  }
  return tags.join('\n    ')
}

/** Update existing head elements without accumulating duplicates between pages. */
export function applyPageSeo(pathname) {
  const page = getPageSeo(pathname)
  document.title = page.title
  const template = document.createElement('template')
  template.innerHTML = renderSeoTags(pathname)
  document.head.querySelectorAll('meta[name="description"], meta[name="robots"], meta[property^="og:"], meta[name^="twitter:"], link[rel="canonical"], #seo-structured-data').forEach(element => element.remove())
  for (const element of Array.from(template.content.children)) {
    if (element.tagName !== 'TITLE') document.head.appendChild(element)
  }
}
