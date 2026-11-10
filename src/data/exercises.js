// IDs connect exercises to filters and totals. Labels are the category names shown on screen.
export const exerciseCategories = [
  { id: "breathing", label: "Breathing" },
  { id: "mirror-speaking", label: "Mirror speaking" },
  { id: "reading-aloud", label: "Reading aloud" },
  { id: "tongue-twisters", label: "Tongue twisters" },
  { id: "letter-practice", label: "Letter practice" },
  { id: "communication", label: "Communication" },
];

// Practice suggestions, not treatment. Durations are starting points, not targets.
export const exercises = [
  {
    id: "breathing",
    title: "A comfortable breath",
    category: "breathing",
    purpose:
      "Practise gentle abdominal breathing to encourage relaxed breathing and reduce unnecessary tension in the chest and shoulders.",
    description:
      "Learn to breathe gently using your abdomen. Focus on a comfortable inhale, a smooth exhale, and a relaxed posture.",
    estimatedDurationSeconds: 120,
    instructions: [
      "Sit comfortably with your feet flat and shoulders relaxed, or lie down with your knees bent.",
      "Place one hand on your chest and the other on your stomach.",
      "Breathe gently through your nose for 3–4 seconds, allowing your stomach to expand.",
      "Slowly breathe out through your mouth, letting your stomach relax naturally.",
      "Keep your chest and shoulders relaxed while breathing.",
      "Repeat for 5–10 minutes at your own comfortable pace.",
      "Practise daily, especially in the morning or before speaking.",
    ],
  },
  {
    id: "letter-practice",
    title: "Practice letters you choose",
    category: "letter-practice",
    purpose:
      "Spend time with words starting with letters you choose. Read a paragraph or try tongue twisters at a comfortable pace, without a score or speech assessment.",
    description:
      "Choose one or more letters and create your own letter-focused paragraph or tongue twisters.",
    estimatedDurationSeconds: 120,
    untimed: true,
    suggestion: "Practice words at your own pace",
    instructions: [
      "Select the letters you want to practice. Your choices are self-reported.",
      "Choose a paragraph or tongue twisters, and where the target words should appear in sentences.",
      "Create the text and start speaking when you feel ready.",
    ],
  },

  {
    id: "mirror-speaking",
    title: "Mirror speaking",
    category: "mirror-speaking",
    purpose:
      "Build speaking confidence, improve eye contact and body language, and become more comfortable expressing your thoughts.",
    description:
      "Practise speaking in front of a mirror using simple topics, relaxed expressions, and natural body language.",
    estimatedDurationSeconds: 180,
    instructions: [
      "Stand or sit comfortably in front of a mirror in a quiet space.",
      "Take a gentle breath and relax your jaw, lips, and shoulders.",
      "Look at your reflection and choose a simple topic to talk about.",
      "You can talk about today's events, your daily routine, something you learned, your plans for tomorrow, or a recent experience.",
      "Try explaining what happened today, how you felt, and what you enjoyed or learned.",
      "Speak slowly and clearly, focusing on each word without rushing.",
      "Use natural hand gestures and facial expressions while speaking.",
      "Notice any tension, pause, breathe, and gently relax without judging yourself.",
      "Practise regularly and focus on becoming more comfortable and confident.",
    ],
  },

  {
    id: "tongue-twisters",
    title: "Tongue twisters",
    category: "tongue-twisters",
    purpose:
      "Improve pronunciation, speech clarity, and confidence through gentle practice with different sounds and word combinations.",
    description:
      "Start with simple words, then practise longer tongue twisters slowly and comfortably.",
    estimatedDurationSeconds: 120,
    untimed: true,
    suggestion: "Practice at your own pace",
    instructions: [
      "Choose a phrase below, or type your own tongue twister.",
      "Read the tongue twister slowly at first, focusing on each word and sound.",
      "Try saying the complete tongue twister three times out loud, at a comfortable pace.",
      "Take a gentle breath between repetitions. If a word or phrase feels difficult, pause, breathe naturally, and try a smaller part again.",
      "Gradually try the full tongue twister when you feel ready. There is no need to rush or speak perfectly.",
      "Take a break or stop whenever you wish. Comfortable practice matters more than speed.",
    ],
  },
  {
    id: "scrolling-reading",
    title: "Scrolling reading",
    category: "reading-aloud",
    purpose:
      "Improve reading fluency, pronunciation, and speaking confidence while developing a comfortable reading rhythm.",
    description:
      "Read scrolling text aloud at your own pace. Adjust the speed to stay comfortable and focused.",
    estimatedDurationSeconds: 120,
    instructions: [
      "Choose a passage or paste your own text.",
      "Set a comfortable scroll speed and practice duration.",
      "Start reading aloud, focusing on clear pronunciation and each word.",
      "Follow the text without rushing. Pause whenever you need to.",
      // "Adjust the scroll speed if it feels too fast or too slow.",
      "Focus on a natural rhythm and comfortable breathing rather than reading perfectly.",
      "Pause, reset, or finish whenever you wish.",
    ],
  },
  {
    id: "everyday-communication",
    title: "Everyday communication",
    category: "communication",
    description:
      "Practise everyday conversations and express your thoughts in a way that feels natural to you.",
    purpose:
      "Build confidence in expressing yourself, sharing ideas, and handling everyday conversations using your preferred communication style.",
    untimed: true,
    suggestion: "Explore everyday conversations",
    instructions: [
      "Choose one of the eight communication activities.",
      "Read the prompt and think about how you would respond.",
      "Practise your response through speech, writing, pictures, or your usual communication aid.",
      "Use your own words and communicate in a way that feels comfortable.",
      "Take your time. You can change or skip any activity.",
      "Pause or stop whenever you need. There is no right or wrong way to communicate.",
    ],
  },
];

export function filterExercises(category = "all", query = "") {
  const titleQuery = query.trim().toLocaleLowerCase();
  return exercises.filter(
    (exercise) =>
      (category === "all" || exercise.category === category) &&
      exercise.title.toLocaleLowerCase().includes(titleQuery),
  );
}
