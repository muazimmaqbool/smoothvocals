import { getDB } from './db'

function cleanTitle(title) {
  const trimmed = title.trim()
  if (!trimmed || trimmed.length > 120) throw new Error('Choose a name with 1-120 characters.')
  return trimmed
}

export async function listRecordings() {
  const db = await getDB()
  const recordings = await db.getAll('recordings')
  return recordings.sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))
}

export async function getRecordingAudio(id) {
  const db = await getDB()
  const blob = await db.get('audio', id)
  if (!(blob instanceof Blob) || blob.size === 0) throw new Error('The saved audio is missing or empty.')
  return blob
}

// Recording writes never touch practice sessions or reflections.
export async function saveRecording(preview, title) {
  const name = cleanTitle(title)
  if (!(preview.blob instanceof Blob) || !preview.blob.size || !Number.isFinite(preview.durationSeconds) || preview.durationSeconds <= 0) throw new Error('Record some audio before saving.')
  const metadata = { id: preview.id, title: name, createdAt: preview.createdAt, durationSeconds: preview.durationSeconds, mimeType: preview.blob.type, sizeBytes: preview.blob.size }
  const db = await getDB()
  // Save the audio and its details together so a partial save cannot leave a broken item.
  const tx = db.transaction(['recordings', 'audio'], 'readwrite')
  await Promise.all([tx.objectStore('recordings').put(metadata), tx.objectStore('audio').put(preview.blob, preview.id), tx.done])
  return metadata
}

export async function renameRecording(id, title) {
  const name = cleanTitle(title)
  const db = await getDB()
  const tx = db.transaction('recordings', 'readwrite')
  const current = await tx.store.get(id)
  if (!current) { await tx.done; throw new Error('This recording no longer exists. Reload the list.') }
  await tx.store.put({ ...current, title: name })
  await tx.done
}

// Delete both the list entry and its audio Blob.
export async function deleteRecording(id) {
  const db = await getDB()
  const tx = db.transaction(['recordings', 'audio'], 'readwrite')
  await Promise.all([tx.objectStore('recordings').delete(id), tx.objectStore('audio').delete(id), tx.done])
}
