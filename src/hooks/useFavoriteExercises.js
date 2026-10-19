import { useEffect, useState } from 'react'
import { FAVORITES_KEY, loadFavoriteExercises, saveFavoriteExercises, toggleFavoriteExercise } from '../lib/favorites'

function loadState() {
  try { return { ids: loadFavoriteExercises(), error: '' } }
  catch { return { ids: [], error: 'Favorites could not be loaded. You can still choose favorites for this visit.' } }
}

export function useFavoriteExercises() {
  const [state, setState] = useState(loadState)

  useEffect(() => {
    // Another tab can change favorites or clear storage while this library is open.
    function sync(event) {
      if (event.key !== FAVORITES_KEY && event.key !== null) return
      try { if (event.storageArea !== window.localStorage) return } catch { return }
      setState(loadState())
    }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [])

  function toggle(id) {
    const ids = toggleFavoriteExercise(state.ids, id)
    try {
      saveFavoriteExercises(ids)
      setState({ ids, error: '' })
    } catch {
      // Keep the toggle useful now even when the browser cannot remember it after reload.
      setState({ ids, error: 'Your favorites work for this visit, but could not be saved in this browser.' })
    }
  }

  return { favoriteIds: state.ids, error: state.error, toggleFavorite: toggle }
}
