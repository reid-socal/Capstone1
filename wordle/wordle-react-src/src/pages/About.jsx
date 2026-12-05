import { Link } from "react-router-dom";

export default function About() {
  return (
    <div className="page">
      <h2>How to Play</h2>
      <ul>
        <li>Type a valid five-letter word and press Enter or click Guess.</li>
        <li><span className="swatch correct" /> Green: right letter, right spot.</li>
        <li><span className="swatch present" /> Yellow: right letter, wrong spot.</li>
        <li><span className="swatch absent" /> Gray: the letter is not in the word.</li>
        <li>You have six attempts. The on-screen keyboard tracks the letters you have used.</li>
      </ul>

      <h2>About the Clues</h2>
      <p>
        Clues come from the{" "}
        <a href="https://dictionaryapi.dev/" target="_blank" rel="noreferrer">Free Dictionary API</a>.
        When a new game starts, the app requests the definition of the hidden word and shows it
        under the board.
      </p>

      <Link to="/play" className="btn-link">Back to the Game</Link>
    </div>
  );
}
