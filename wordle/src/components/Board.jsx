import { MAX_ATTEMPTS, WORD_LENGTH } from "../utils/gameLogic";

// guesses: [{ word, result }]   winRow: index of the winning row, or -1
export default function Board({ guesses, winRow }) {
  const rows = [];

  for (let i = 0; i < MAX_ATTEMPTS; i++) {
    const guess = guesses[i];
    const isWinRow = i === winRow;

    const cells = [];
    for (let j = 0; j < WORD_LENGTH; j++) {
      const letter = guess ? guess.word[j].toUpperCase() : "";
      const status = guess ? guess.result[j] : "";
      cells.push(
        <div
          key={j}
          className={`cell ${status} ${isWinRow ? "win-bounce" : ""}`}
          style={isWinRow ? { animationDelay: `${j * 100}ms` } : undefined}
        >
          {letter}
        </div>
      );
    }

    rows.push(
      <div className="row" key={i}>
        {cells}
      </div>
    );
  }

  return <div className="game-board">{rows}</div>;
}
