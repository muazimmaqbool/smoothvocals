import { openDB, type DBSchema, type IDBPDatabase } from 'idb'
import type { Exercise, PracticeSession, RecordingMetadata, SessionReflection } from '../types'

interface SpeakSteadyDB extends DBSchema {
  exercises: { key: string; value: Exercise }
  sessions: { key: string; value: PracticeSession }
  reflections: { key: string; value: SessionReflection }
  recordings: { key: string; value: RecordingMetadata }
  audio: { key: RecordingMetadata['id']; value: Blob }
}

let connection: Promise<IDBPDatabase<SpeakSteadyDB>> | undefined

/** Opens lazily; importing this module does not create a database. */
export function getDB(): Promise<IDBPDatabase<SpeakSteadyDB>> {
  if (!connection) {
    connection = openDB<SpeakSteadyDB>('speaksteady', 1, {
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
    }).catch((error: unknown) => {
      connection = undefined
      throw error
    })
  }
  return connection
}
