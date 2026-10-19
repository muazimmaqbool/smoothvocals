/**
 * Shared data models used by the app. Timestamps use ISO 8601 strings;
 * durations use seconds. These JSDoc definitions provide editor documentation.
 *
 * @typedef {'breathing' | 'mirror-speaking' | 'reading-aloud' | 'tongue-twisters' | 'letter-practice' | 'communication'} ExerciseCategory
 * @typedef {1 | 2 | 3 | 4 | 5} PracticeRating
 */

/**
 * @typedef {Object} Exercise
 * @property {string} id
 * @property {string} title
 * @property {string} description
 * @property {string} purpose
 * @property {ExerciseCategory} category
 * @property {number} [estimatedDurationSeconds] Only timed exercises suggest a duration.
 * @property {boolean} [untimed] True for activities without a timer.
 * @property {string[]} instructions
 */

/**
 * @typedef {Object} PracticeSession
 * @property {string} id
 * @property {'exercise' | 'reading'} kind
 * @property {string} [exerciseId]
 * @property {number} [scrollSpeed] Scrolling reading speed in pixels per second.
 * @property {string} [practiceText] Plain text used for tongue twister or scrolling reading practice.
 * @property {'introduction' | 'story'} [mirrorActivity]
 * @property {string} [communicationActivity] Activity ID in older, timed communication sessions.
 * @property {string} [exerciseTitle]
 * @property {ExerciseCategory} [exerciseCategory]
 * @property {number} [plannedDurationSeconds]
 * @property {'timer' | 'early'} [completionReason]
 * @property {string} startedAt
 * @property {string} [completedAt]
 * @property {number} durationSeconds
 * @property {string} [passageId]
 * @property {string} [passageTitle]
 * @property {'built-in' | 'custom' | 'local-template'} [textSource]
 * @property {string[]} [focusLetters] Self-reported choices for the standalone letter exercise.
 * @property {'beginning' | 'anywhere'} [letterPosition]
 * @property {'paragraph' | 'twisters'} [practiceFormat]
 */

/**
 * @typedef {Object} SessionReflection
 * @property {string} id
 * @property {string} sessionId
 * @property {string} createdAt
 * @property {PracticeRating} [comfortRating]
 * @property {PracticeRating} [confidenceRating]
 * @property {string} notes
 */

/**
 * Audio bytes are stored separately as IndexedDB Blobs, never localStorage.
 * @typedef {Object} RecordingMetadata
 * @property {string} id
 * @property {string} [sessionId]
 * @property {string} title
 * @property {string} createdAt
 * @property {number} durationSeconds
 * @property {string} mimeType
 * @property {number} sizeBytes
 */

export {}
