export const tongueTwisters = [
  { id: 'red-leather', title: 'Red leather, yellow leather', text: 'Red leather, yellow leather.' },
  { id: 'little-lambs', title: 'Little lambs and lemon leaves', text: 'Little lambs like lemon leaves.' },
]

// Only the plain-text draft goes in localStorage; saved sessions use IndexedDB.
const DRAFT_KEY = 'smoothvocals-tongue-twister-draft'
export function loadTongueTwisterDraft() {
  try { return localStorage.getItem(DRAFT_KEY) ?? '' } catch { return '' }
}
export function saveTongueTwisterDraft(text) {
  try { localStorage.setItem(DRAFT_KEY, text); return true } catch { return false }
}
