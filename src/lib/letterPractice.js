import { letterPractice } from "../data/letterPracticeData.js";

export const practiceAlphabet = Object.keys(letterPractice);
const KEY = "smoothvocals-letter-practice";
export function normalizePracticeLetters(letters) {
  // Keep only supported letters, remove repeats, and show them in alphabetical order.
  const values = Array.isArray(letters) ? letters : [];
  const supportedLetters = values
    .filter((value) => typeof value === "string")
    .map((value) => value.trim().toUpperCase())
    .filter((value) => practiceAlphabet.includes(value));
  return [...new Set(supportedLetters)].sort();
}
export function generateLetterPractice(letters, position) {
  const selected = normalizePracticeLetters(letters);
  if (!selected.length)
    throw new Error("Choose at least one letter to create practice text.");
  if (!["beginning", "anywhere"].includes(position))
    throw new Error(
      "Choose beginning of each sentence or anywhere in sentences.",
    );
  // Each letter has four local examples: beginning paragraph/twister, then anywhere paragraph/twister.
  const offset = position === "beginning" ? 0 : 2;
  return {
    letters: selected,
    position,
    paragraph: selected
      .map((letter) => letterPractice[letter][offset])
      .join("\n\n"),
    twisters: selected
      .map((letter) => letterPractice[letter][offset + 1])
      .join("\n"),
  };
}
// Bad or unavailable browser storage should not prevent users from choosing letters.
export function loadLetterPreferences(storage) {
  try {
    const saved = JSON.parse((storage ?? globalThis.localStorage).getItem(KEY));
    return {
      letters: normalizePracticeLetters(saved?.letters),
      position: saved?.position === "anywhere" ? "anywhere" : "beginning",
    };
  } catch {
    return { letters: [], position: "beginning" };
  }
}
export function saveLetterPreferences(preferences, storage) {
  try {
    (storage ?? globalThis.localStorage).setItem(
      KEY,
      JSON.stringify(preferences),
    );
    return true;
  } catch {
    return false;
  }
}
