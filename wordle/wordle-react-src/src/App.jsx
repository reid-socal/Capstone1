import { useState } from "react";
import { Routes, Route, NavLink } from "react-router-dom";
import Home from "./pages/Home";
import Game from "./pages/Game";
import About from "./pages/About";
import NotFound from "./pages/NotFound";

export default function App() {
  // Wins live here (not in Game) so the count survives switching between pages
  const [wins, setWins] = useState(0);

  return (
    <div className="app">
      <nav className="nav">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/play">Play</NavLink>
        <NavLink to="/about">About</NavLink>
      </nav>

      <header>
        <h1>Wordly</h1>
        <p>Guess the 5-letter word in 6 tries!</p>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/play" element={<Game wins={wins} onWin={() => setWins((w) => w + 1)} />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <footer>
        <p>&copy; 2026 Covina Software Inc.</p>
      </footer>
    </div>
  );
}
