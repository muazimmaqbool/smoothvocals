/** Timestamps are ISO 8601 strings; durations are measured in seconds. */
export type ExerciseCategory = 'breathing' | 'pacing' | 'articulation' | 'reading'
export type PracticeRating = 1 | 2 | 3 | 4 | 5

export interface Exercise {
  id: string
  title: string
  description: string
  category: ExerciseCategory
  estimatedDurationSeconds: number
  instructions: string[]
}

export interface PracticeSession {
  id: string
  kind: 'exercise' | 'reading'
  exerciseId?: Exercise['id']
  startedAt: string
  completedAt?: string
  durationSeconds: number
}

export interface SessionReflection {
  id: string
  sessionId: PracticeSession['id']
  createdAt: string
  comfortRating?: PracticeRating
  confidenceRating?: PracticeRating
  notes: string
}

/** Audio bytes are stored separately as IndexedDB Blobs, never localStorage. */
export interface RecordingMetadata {
  id: string
  sessionId: PracticeSession['id']
  title: string
  createdAt: string
  durationSeconds: number
  mimeType: string
  sizeBytes: number
}
