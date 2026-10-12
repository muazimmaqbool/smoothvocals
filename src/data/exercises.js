export const exerciseCategories = [
  { id: 'breathing', label: 'Breathing' },
  { id: 'mirror-speaking', label: 'Mirror speaking' },
  { id: 'reading-aloud', label: 'Reading aloud' },
  { id: 'tongue-twisters', label: 'Tongue twisters' },
]

// Practice suggestions, not treatment. Durations are starting points, not targets.
export const exercises = [
  { id: 'breathing', title: 'A comfortable breath', category: 'breathing', description: 'Settle into a few natural breaths before speaking.', estimatedDurationSeconds: 120, instructions: ['Find a comfortable sitting or standing position and let your shoulders rest.', 'Notice your breathing without trying to make it deeper or slower.', 'Take an easy breath, then let it out gently. Leave room for a pause if you want one.', 'Repeat at your own pace. There is no need to hold your breath or match a count.'] },
  { id: 'breath-and-phrase', title: 'One breath, one phrase', category: 'breathing', description: 'Explore a comfortable pause between short, everyday phrases.', estimatedDurationSeconds: 120, instructions: ['Choose a short phrase, such as "Good morning" or "It is nice to see you."', 'Take a comfortable breath and say the phrase in your usual voice.', 'Pause, let your breathing settle, and try another phrase.', 'Keep each phrase short enough to feel easy. Stop or rest whenever you like.'] },
  { id: 'mirror-speaking', title: 'A friendly introduction', category: 'mirror-speaking', description: 'Practice a relaxed introduction in front of a mirror.', estimatedDurationSeconds: 180, instructions: ['Stand or sit comfortably in front of a mirror. Looking directly at yourself is optional.', 'Introduce yourself as if greeting someone you feel comfortable with.', 'Say one or two things about your day, leaving time between thoughts.', 'Notice how it feels without judging how you look or sound. Try again if you wish.'] },
  { id: 'mirror-story', title: 'Tell a small story', category: 'mirror-speaking', description: 'Share an ordinary moment with yourself, one thought at a time.', estimatedDurationSeconds: 180, instructions: ['Think of a small event, such as a meal you enjoyed or a walk you took.', 'With a mirror nearby, describe where you were and what happened.', 'Pause between thoughts and use any gestures that feel natural.', 'There is no script to get right. You can stop, restart, or choose a simpler story.'] },
  { id: 'scrolling-reading', title: 'Scrolling reading', category: 'reading-aloud', description: 'Read moving text at a scroll speed and practice duration you choose.', estimatedDurationSeconds: 120, instructions: ['Choose a passage or paste your own text, then set a comfortable scroll speed and timer.', 'Start practice to move the text upward. Read aloud or silently as you prefer.', 'Pause stops both the text and timer. You can finish early or reset whenever you wish.', 'When the text ends, it stays in view until the timer ends. There is no target to meet or speed score.'] },
  { id: 'tongue-twisters', title: 'Tongue twisters', category: 'tongue-twisters', description: 'Choose a familiar phrase or bring your own words. No need for speed.', estimatedDurationSeconds: 120, instructions: ['Choose a phrase below, or type your own tongue twister.', 'Try a few words at a time, leaving room for comfortable pauses.', 'If you wish, try the whole phrase slowly at your own pace.', 'Mixing up sounds is fine. Shorten the phrase or take a break whenever you like.'] },
]

export function filterExercises(category = 'all', query = '') {
  const titleQuery = query.trim().toLocaleLowerCase()
  return exercises.filter((exercise) => (category === 'all' || exercise.category === category) && exercise.title.toLocaleLowerCase().includes(titleQuery))
}
