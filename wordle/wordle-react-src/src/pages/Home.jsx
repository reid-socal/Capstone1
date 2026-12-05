import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="page">
      <h2>Welcome to Wordly</h2>
      <p>
        A Wordle-style word game. You get six tries to find the hidden five-letter word,
        and every new word comes with a dictionary clue to help you out.
      </p>
      <Link to="/play" className="btn-link">Start Playing</Link>
    </div>
  );
}
