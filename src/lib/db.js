import { openDB } from 'idb'


let connection

// Open the database only when needed, and reuse the same connection.
export function getDB() {
  if (!connection) {
    // Keep the original database name so saved sessions and recordings stay available.
    connection = openDB('speaksteady', 1, {
      upgrade(db) {
        db.createObjectStore('exercises', { keyPath: 'id' })
        db.createObjectStore('sessions', { keyPath: 'id' })
        db.createObjectStore('reflections', { keyPath: 'id' })
        db.createObjectStore('recordings', { keyPath: 'id' })
        // Audio Blobs belong in IndexedDB, separate from the recording names and dates.
        db.createObjectStore('audio')
      },
      // Close this connection if another tab needs to upgrade the database.
      blocking() {
        const previous = connection
        connection = undefined
        void previous?.then((db) => db.close()).catch(() => {})
      },
      terminated() {
        connection = undefined
      },
    }).catch((error) => {
      // Allow another attempt if opening the database fails.
      connection = undefined
      throw error
    })
  }
  return connection
}
