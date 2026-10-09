import { openDB } from 'idb'


let connection

/** Opens lazily; importing this module does not create a database. */
export function getDB() {
  if (!connection) {
    connection = openDB('speaksteady', 1, {
      upgrade(db) {
        db.createObjectStore('exercises', { keyPath: 'id' })
        db.createObjectStore('sessions', { keyPath: 'id' })
        db.createObjectStore('reflections', { keyPath: 'id' })
        db.createObjectStore('recordings', { keyPath: 'id' })
        db.createObjectStore('audio')
      },
      blocking() {
        const previous = connection
        connection = undefined
        void previous?.then((db) => db.close()).catch(() => {})
      },
      terminated() {
        connection = undefined
      },
    }).catch((error) => {
      connection = undefined
      throw error
    })
  }
  return connection
}
