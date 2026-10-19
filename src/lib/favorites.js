import { exercises } from '../data/exercises.js'

export const FAVORITES_KEY = 'smoothvocals-favorite-exercises'

// Only keep current exercise IDs, without duplicates or unknown saved values.
export function normalizeFavoriteExercises(value) {
  if (!Array.isArray(value)) return []
  const validIds = new Set(exercises.map(exercise => exercise.id))
  return [...new Set(value.filter(id => validIds.has(id)))]
}

export function loadFavoriteExercises(storage) {
  const saved = (storage ?? globalThis.localStorage).getItem(FAVORITES_KEY)
  // A damaged preference must not stop the exercise library from opening.
  try { return normalizeFavoriteExercises(JSON.parse(saved)) } catch { return [] }
}

export function saveFavoriteExercises(ids, storage) {
  // Favorites are small preferences, not practice sessions or audio.
  const target = storage ?? globalThis.localStorage
  target.setItem(FAVORITES_KEY, JSON.stringify(normalizeFavoriteExercises(ids)))
}

export function toggleFavoriteExercise(ids, id) {
  const current = normalizeFavoriteExercises(ids)
  if (!exercises.some(exercise => exercise.id === id)) return current
  return current.includes(id) ? current.filter(value => value !== id) : [...current, id]
}
