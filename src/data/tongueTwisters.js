export const tongueTwisters = [
  {
    id: "red-leather",
    title: "Red leather, yellow leather",
    text: "Red leather, yellow leather.",
  },
  {
    id: "little-lambs",
    title: "Little lambs and lemon leaves",
    text: "Little lambs like lemon leaves.",
  },
  {
    id: "she-sells",
    title: "She sells seashells",
    text: "She sells seashells.",
  },
  {
    id: "big-black",
    title: "Big black bugs",
    text: "Big black bugs.",
  },
  {
    id: "blue-balloons",
    title: "Blue balloons bounce",
    text: "Blue balloons bounce.",
  },
  {
    id: "fresh-fried",
    title: "Fresh fried fish",
    text: "Fresh fried fish.",
  },
  {
    id: "six-slim",
    title: "Six slim snakes",
    text: "Six slim snakes.",
  },
  {
    id: "tiny-turtles",
    title: "Tiny turtles talk",
    text: "Tiny turtles talk.",
  },
  {
    id: "clever-cats",
    title: "Clever cats climb",
    text: "Clever cats climb.",
  },
  {
    id: "green-grapes",
    title: "Green grapes grow",
    text: "Green grapes grow.",
  },
  {
    id: "seven-silver",
    title: "Seven silver stars",
    text: "Seven silver stars.",
  },
  {
    id: "busy-bees",
    title: "Busy bees buzz",
    text: "Busy bees buzz.",
  },
  {
    id: "purple-pandas",
    title: "Purple pandas play",
    text: "Purple pandas play.",
  },
  {
    id: "quick-quiet",
    title: "Quick quiet queens",
    text: "Quick quiet queens.",
  },
  {
    id: "crisp-crackers",
    title: "Crisp crackers crack",
    text: "Crisp crackers crack.",
  },
  {
    id: "shy-sheep",
    title: "Shy sheep shake",
    text: "Shy sheep shake.",
  },
  {
    id: "dancing-dragons",
    title: "Dancing dragons dream",
    text: "Dancing dragons dream.",
  },
  {
    id: "rolling-rocks",
    title: "Rolling rocks rumble",
    text: "Rolling rocks rumble.",
  },
  {
    id: "black-birds",
    title: "Black birds bring berries",
    text: "Black birds bring berries.",
  },
  {
    id: "peter-piper",
    title: "Peter Piper picked peppers",
    text: "Peter Piper picked a peck of pickled peppers.",
  },
  {
    id: "woodchuck",
    title: "How much wood",
    text: "How much wood would a woodchuck chuck if a woodchuck could chuck wood?",
  },
  {
    id: "fuzzy-wuzzy",
    title: "Fuzzy Wuzzy",
    text: "Fuzzy Wuzzy was a bear. Fuzzy Wuzzy had no hair.",
  },
];

// Only the plain-text draft goes in localStorage; saved sessions use IndexedDB.
const DRAFT_KEY = "smoothvocals-tongue-twister-draft";

export function loadTongueTwisterDraft() {
  try {
    return localStorage.getItem(DRAFT_KEY) ?? "";
  } catch {
    return "";
  }
}

export function saveTongueTwisterDraft(text) {
  try {
    localStorage.setItem(DRAFT_KEY, text);
    return true;
  } catch {
    return false;
  }
}