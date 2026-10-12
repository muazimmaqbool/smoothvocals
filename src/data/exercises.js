export const exerciseCategories = [
  { id: 'breathing', label: 'Breathing' },
  { id: 'mirror-speaking', label: 'Mirror speaking' },
  { id: 'reading-aloud', label: 'Reading aloud' },
  { id: 'tongue-twisters', label: 'Tongue twisters' },
  { id: 'mouth-jaw', label: 'Mouth & Jaw' },
]

export const movementSafetyNote = 'Optional movement practice, not treatment or a fluency exercise. Stop if there is pain or discomfort. For existing jaw problems, seek professional guidance before trying these activities. Suggested times are flexible, not a clinically validated routine.'
const visual = (name, label, alt, description) => ({ src: `/illustrations/${name}.svg`, label, alt, description })
const resting = label => visual('jaw-rest', label, 'Face with relaxed lips and a resting jaw.', 'Let your lips and jaw rest naturally. Do not clench your teeth.')
const mouthJawExercises = [
  {
    id: 'relaxed-jaw-release', title: 'Relaxed jaw release', category: 'mouth-jaw',
    description: 'Notice your jaw at rest and explore letting it soften, without pulling or stretching.', estimatedDurationSeconds: 60,
    instructions: ['Sit or stand comfortably and let your shoulders settle. Notice your jaw without changing it.', 'If comfortable, let your jaw soften a little. Your lips may part slightly; there is no need to make a visible movement.', 'Let your jaw return to its natural resting position. Do not use your hands to pull or press it.', 'Rest whenever you wish. The pictures are examples; you do not need to match them.'],
    safetyNote: movementSafetyNote,
    visuals: [resting('Start · Natural rest'), visual('jaw-release', 'Explore · Soften gently', 'Face with lips parted just slightly as the jaw rests loosely.', 'A small change, or simply noticing your jaw, is enough.'), resting('End · Return to rest')],
  },
  {
    id: 'gentle-mouth-opening', title: 'Gentle mouth opening and closing', category: 'mouth-jaw',
    description: 'Explore a small, comfortable opening, then return to rest.', estimatedDurationSeconds: 60,
    instructions: ['Begin with your jaw and lips at a natural rest.', 'If comfortable, open your mouth a little within an easy range. Keep the movement small and unforced.', 'Gently close back to rest without pressing your teeth together.', 'Move at your own pace with room to rest. You do not need to reach a certain opening or complete a set number.'],
    safetyNote: movementSafetyNote,
    visuals: [resting('Start · Natural rest'), visual('mouth-open', 'Explore · Small opening', 'Face with a modest oval opening between the lips.', 'Open only as far as feels easy. A smaller opening is welcome.'), resting('End · Close gently')],
  },
  {
    id: 'gentle-lip-rounding', title: 'Gentle lip rounding and relaxing', category: 'mouth-jaw',
    description: 'Try a soft rounded lip shape, then let your lips relax.', estimatedDurationSeconds: 60,
    instructions: ['Let your lips and jaw rest in a comfortable position.', 'If comfortable, gently round your lips as if making a quiet "oo" shape. Making a sound is optional.', 'Let your lips relax back to their natural shape, without stretching or pressing them.', 'Take your time and rest whenever you want. There is no shape to perfect or number of turns to complete.'],
    safetyNote: movementSafetyNote,
    visuals: [resting('Start · Relaxed lips'), visual('lips-rounded', 'Explore · Soft rounding', 'Face with a small, softly rounded opening at the lips.', 'Think of an easy “oo” shape. Keep the jaw comfortable.'), resting('End · Relax again')],
  },
  {
    id: 'slow-vowel-shapes', title: 'Slow vowel mouth shapes', category: 'mouth-jaw',
    description: 'Explore A, E, I, O, and U with gentle, optional mouth shapes.', estimatedDurationSeconds: 90,
    instructions: ['Start with your lips and jaw at rest. The letter labels below show example shapes, not pronunciation targets.', 'Explore A ("ah"), E ("eh"), I ("ee"), O ("oh"), and U ("oo") slowly, or use vowel sounds natural to your language. Voice is optional.', 'Let your mouth return to rest between shapes. Stay within a small comfortable range; you can skip any shape.', 'There is no required order, speed, or repetition count. Your accent and natural movements may differ from the illustrations.'],
    safetyNote: movementSafetyNote,
    visuals: [resting('Start · Natural rest'), visual('vowel-a', 'A · “ah” example', 'Face with a gently open, vertical oval mouth shape for an example ah sound.', 'A small open shape; do not try to open widely.'), visual('vowel-e', 'E · “eh” example', 'Face with a softly open, wider oval mouth shape for an example eh sound.', 'Allow a small opening without stretching.'), visual('vowel-i', 'I · “ee” example', 'Face with a narrow, gently spread lip shape for an example ee sound.', 'A slight change in lip shape is enough.'), visual('vowel-o', 'O · “oh” example', 'Face with a relaxed rounded oval mouth shape for an example oh sound.', 'Round softly, keeping your jaw comfortable.'), visual('vowel-u', 'U · “oo” example', 'Face with a smaller rounded lip opening for an example oo sound.', 'Use a soft rounding without pushing your lips.'), resting('End · Relax again')],
  },
]
// Practice suggestions, not treatment. Durations are starting points, not targets.
export const exercises = [
  { id: 'breathing', title: 'A comfortable breath', category: 'breathing', description: 'Settle into a few natural breaths before speaking.', estimatedDurationSeconds: 120, instructions: ['Find a comfortable sitting or standing position and let your shoulders rest.', 'Notice your breathing without trying to make it deeper or slower.', 'Take an easy breath, then let it out gently. Leave room for a pause if you want one.', 'Repeat at your own pace. There is no need to hold your breath or match a count.'] },
  { id: 'breath-and-phrase', title: 'One breath, one phrase', category: 'breathing', description: 'Explore a comfortable pause between short, everyday phrases.', estimatedDurationSeconds: 120, instructions: ['Choose a short phrase, such as "Good morning" or "It is nice to see you."', 'Take a comfortable breath and say the phrase in your usual voice.', 'Pause, let your breathing settle, and try another phrase.', 'Keep each phrase short enough to feel easy. Stop or rest whenever you like.'] },
  { id: 'mirror-speaking', title: 'A friendly introduction', category: 'mirror-speaking', description: 'Practice a relaxed introduction in front of a mirror.', estimatedDurationSeconds: 180, instructions: ['Stand or sit comfortably in front of a mirror. Looking directly at yourself is optional.', 'Introduce yourself as if greeting someone you feel comfortable with.', 'Say one or two things about your day, leaving time between thoughts.', 'Notice how it feels without judging how you look or sound. Try again if you wish.'] },
  { id: 'mirror-story', title: 'Tell a small story', category: 'mirror-speaking', description: 'Share an ordinary moment with yourself, one thought at a time.', estimatedDurationSeconds: 180, instructions: ['Think of a small event, such as a meal you enjoyed or a walk you took.', 'With a mirror nearby, describe where you were and what happened.', 'Pause between thoughts and use any gestures that feel natural.', 'There is no script to get right. You can stop, restart, or choose a simpler story.'] },
  { id: 'reading-aloud', title: 'A quiet morning', category: 'reading-aloud', description: 'Read a short paragraph aloud with comfortable pauses.', estimatedDurationSeconds: 240, instructions: ['Read the paragraph below aloud at your own pace. Pauses and restarts are welcome.', 'The morning light rested on the table. A cup of tea stood beside an open book. Outside, leaves moved gently in the breeze. I took a moment to listen, then turned the page.', 'If you want, read it again and notice where a pause feels comfortable.', 'Use a natural voice. You do not need to finish a certain number of words.'] },
  { id: 'reading-conversation', title: 'Two friendly voices', category: 'reading-aloud', description: 'Read a small conversation, giving each line room to breathe.', estimatedDurationSeconds: 180, instructions: ['Read each line slowly enough to feel comfortable.', '"Would you like to take a walk?"\n"That sounds nice. Where shall we go?"\n"We could follow the path beside the garden."\n"Let us take our time and see what we notice."', 'Pause between the lines. You can keep the same voice for both people.', 'Try the conversation again if you wish, or simply rest for a moment.'] },
  { id: 'tongue-twisters', title: 'Red leather, yellow leather', category: 'tongue-twisters', description: 'Explore a short sound pattern with no need for speed.', estimatedDurationSeconds: 120, instructions: ['Say "red leather" and pause, then say "yellow leather" and pause.', 'When you feel ready, try "red leather, yellow leather" as one phrase.', 'Repeat slowly, leaving comfortable pauses between attempts.', 'Mixing up sounds is fine. Shorten the phrase or take a break whenever you like.'] },
  { id: 'little-lambs', title: 'Little lambs and lemon leaves', category: 'tongue-twisters', description: 'Try a gentle alliteration a few words at a time.', estimatedDurationSeconds: 120, instructions: ['Read the words "little lambs" and "lemon leaves" separately.', 'Try the phrase "little lambs like lemon leaves" slowly.', 'Repeat at a comfortable pace, or choose just one part of the phrase.', 'Clear, comfortable attempts matter more than speed. There is no score.'] },
  ...mouthJawExercises,
]

export function filterExercises(category = 'all', query = '') {
  const titleQuery = query.trim().toLocaleLowerCase()
  return exercises.filter((exercise) => (category === 'all' || exercise.category === category) && exercise.title.toLocaleLowerCase().includes(titleQuery))
}
