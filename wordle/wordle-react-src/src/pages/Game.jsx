import { useState, useEffect, useRef } from "react";
import Board from "../components/Board";
import Keyboard from "../components/Keyboard";
import WinCelebration from "../components/WinCelebration";
import { getRandomWord, validateGuess, checkGuess, MAX_ATTEMPTS } from "../utils/gameLogic";

export default function Game({ wins, onWin }) {
  const [targetWord, setTargetWord] = useState(() => getRandomWord());
  const [guesses, setGuesses] = useState([]); // [{ word, result }]
  const [input, setInput] = useState("");
  const [message, setMessage] = useState({ text: "", type: "" });
  const [status, setStatus] = useState("playing"); // "playing" | "won" | "lost"
  const [definition, setDefinition] = useState("Loading clue...");
  const inputRef = useRef(null);

  // External API: Free Dictionary API (https://dictionaryapi.dev/)
  // Fetches the definition of the chosen word and shows it as a clue.
  useEffect(() => {
    let ignore = false; // becomes true if the word changes before the response arrives

    async function loadDefinition() {
      try {
        const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${targetWord}`);
        if (!res.ok) throw new Error(`Dictionary API returned ${res.status}`);

        const data = await res.json();
        if (ignore) return;

        const meaning = data[0].meanings[0];
        // Hide the answer if the definition happens to contain it
        const text = meaning.definitions[0].definition.replace(new RegExp(targetWord, "gi"), "_____");
        setDefinition(`Clue (${meaning.partOfSpeech}): ${text}`);
      } catch (err) {
        console.error("Definition lookup failed:", err);
        if (!ignore) setDefinition("No clue available for this word.");
      }
    }

    loadDefinition();
    return () => {
      ignore = true;
    };
  }, [targetWord]);

  function handleGuess() {
    if (status !== "playing") return;

    const guess = input.toLowerCase().trim();

    // Validate
    const validation = validateGuess(guess);
    if (!validation.valid) {
      setMessage({ text: validation.message, type: "" });
      return;
    }

    // Check guess
    const result = checkGuess(guess, targetWord);
    const newGuesses = [...guesses, { word: guess, result }];
    setGuesses(newGuesses);
    setInput("");

    // Win / lose / keep going
    if (guess === targetWord) {
      setStatus("won");
      setMessage({ text: "You did it! I LOVE YOU😘", type: "win" });
      onWin();
    } else if (newGuesses.length >= MAX_ATTEMPTS) {
      setStatus("lost");
      setMessage({ text: `Try Again, the word was "${targetWord.toUpperCase()}"`, type: "lose" });
    } else {
      setMessage({ text: `Attempt ${newGuesses.length}/${MAX_ATTEMPTS}`, type: "" });
    }

    inputRef.current?.focus();
  }

  function newGame() {
    setTargetWord(getRandomWord(targetWord));
    setGuesses([]);
    setInput("");
    setMessage({ text: "", type: "" });
    setStatus("playing");
    setDefinition("Loading clue...");
  }

  const gameOver = status !== "playing";

  return (
    <div className="game">
      <Board guesses={guesses} winRow={status === "won" ? guesses.length - 1 : -1} />

      <div className="input-area">
        <input
          ref={inputRef}
          type="text"
          id="guess-input"
          maxLength={5}
          placeholder="Enter 5-letter word"
          autoComplete="off"
          value={input}
          disabled={gameOver}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleGuess();
          }}
        />
        <button id="guess-btn" onClick={handleGuess} disabled={gameOver}>
          Guess
        </button>
      </div>

      <Keyboard guesses={guesses} />

      <div className={`message ${message.type}`}>{message.text}</div>
      <div className="definition">{definition}</div>

      <div className="stats">
        <p>Attempts: <span>{guesses.length}</span>/{MAX_ATTEMPTS}</p>
        <p>Games Won: <span>{wins}</span></p>
      </div>

      <button className="new-game" onClick={newGame}>New Game</button>

      {status === "won" && <WinCelebration />}
    </div>
  );
}
