import { WORDS } from "../data/answers";
import { VALID_GUESSES } from "../data/guesses";

export const MAX_ATTEMPTS = 6;
export const WORD_LENGTH = 5;

// Every word the player is allowed to type (allowed guesses + possible answers)
const VALID_SET = new Set([...VALID_GUESSES, ...WORDS]);

/**
 * Get a random answer word. Pass the current word as `exclude`
 * so "New Game" never gives the same word twice in a row.
 */
export function getRandomWord(exclude) {
  let word;
  do {
    word = WORDS[Math.floor(Math.random() * WORDS.length)];
  } while (word === exclude && WORDS.length > 1);
  return word;
}

/**
 * Validate the user's guess
 */
export function validateGuess(guess) {
  if (guess === "trump") {
    return { valid: false, message: "Don't say his name!" };
  }
  if (guess.length !== WORD_LENGTH) {
    return { valid: false, message: "Word must be 5 letters!" };
  }
  if (!/^[a-zA-Z]+$/.test(guess)) {
    return { valid: false, message: "Word must contain only letters!" };
  }
  if (!VALID_SET.has(guess.toLowerCase())) {
    return { valid: false, message: "Not a valid word" };
  }
  return { valid: true, message: "" };
}

/**
 * Check the guess against the target word.
 * Returns an array of "correct" | "present" | "absent", one per letter.
 */
export function checkGuess(guess, target) {
  const result = [];
  const targetLetters = target.split("");
  const guessLetters = guess.toLowerCase().split("");

  // First pass: exact matches (green)
  for (let i = 0; i < WORD_LENGTH; i++) {
    if (guessLetters[i] === targetLetters[i]) {
      result[i] = "correct";
      targetLetters[i] = null; // mark as used
    } else {
      result[i] = "absent";
    }
  }

  // Second pass: right letter, wrong spot (yellow)
  for (let i = 0; i < WORD_LENGTH; i++) {
    if (result[i] === "correct") continue;

    const index = targetLetters.indexOf(guessLetters[i]);
    if (index !== -1) {
      result[i] = "present";
      targetLetters[index] = null; // mark as used
    }
  }

  return result;
}
