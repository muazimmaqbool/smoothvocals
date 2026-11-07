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
    id: "woodchuck",
    title: "How much wood",
    text: "How much wood would a woodchuck chuck if a woodchuck could chuck wood?",
  },
  {
    id: "fuzzy-wuzzy",
    title: "Fuzzy Wuzzy",
    text: "Fuzzy Wuzzy was a bear. Fuzzy Wuzzy had no hair.",
  },
  {
  id: "peter-piper",
  title: "Peter Piper",
  text: "Peter Piper picked a peck of pickled peppers. A peck of pickled peppers Peter Piper picked. If Peter Piper picked a peck of pickled peppers, where's the peck of pickled peppers Peter Piper picked?",
},
{
  id: "she-sells-seashells",
  title: "She Sells Seashells",
  text: "She sells seashells by the seashore. The shells she sells are surely seashells. So if she sells shells on the seashore, I'm sure she sells seashore shells.",
},
{
  id: "betty-botter",
  title: "Betty Botter",
  text: "Betty Botter bought some butter, but she said the butter's bitter. If I put it in my batter, it will make my batter bitter. But a bit of better butter will make my batter better.",
},
{
  id: "doctor-doctoring",
  title: "Doctor Doctor",
  text: "If a doctor doctors another doctor, does the doctor who doctors the doctor doctor the doctor the way the doctor he is doctoring wants to be doctored?",
},
{
  id: "sixth-sheik",
  title: "The Sixth Sick Sheik",
  text: "The sixth sick sheik's sixth sheep's sick.",
},
{
  id: "irish-wristwatch",
  title: "Irish Wristwatch",
  text: "I wish to wash my Irish wristwatch. If I wash my Irish wristwatch, will my Irish wristwatch wash?",
},
{
  id: "can-you-can",
  title: "Can You Can a Can?",
  text: "Can you can a can as a canner can can a can?",
},
{
  id: "which-witch",
  title: "Which Witch?",
  text: "Which witch wished which wicked wish? The wicked witch wished a wicked wish.",
},
{
  id: "brisk-brisk",
  title: "Brisk Brave Brigadiers",
  text: "Brisk brave brigadiers brandished broad bright blades.",
},
{
  id: "tom-threw",
  title: "Tom Threw Three",
  text: "Tom threw Tim three thumbtacks. Tim threw Tom three thumbtacks.",
},
{
  id: "nine-nice",
  title: "Nine Nice Night Nurses",
  text: "Nine nice night nurses nursing nicely.",
},
{
  id: "round-the-rugged",
  title: "Round the Rugged Rock",
  text: "Round and round the rugged rocks the ragged rascal ran.",
},
{
  id: "three-free",
  title: "Three Free Throws",
  text: "Three free throws. Three free throws. Three free throws.",
},
{
  id: "willys-wooden",
  title: "Willy's Wooden Whistle",
  text: "Willy's wooden whistle wouldn't whistle. Willy wouldn't whistle, so Willy's wooden whistle wouldn't whistle.",
},
{
  id: "susan-shines",
  title: "Susan Shines Shoes",
  text: "Susan shines shoes and socks. She shines shoes and shines socks.",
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