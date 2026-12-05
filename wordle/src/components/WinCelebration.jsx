import { useEffect, useState } from "react";

const COLORS = ["#6aaa64", "#c9b458", "#e74c3c", "#3498db", "#9b59b6"];
const SONG_START = 15; // seconds into the song
const WAVES = 10;

function makePieces(count, wave) {
  return Array.from({ length: count }, (_, i) => ({
    id: `${wave}-${i}`,
    left: Math.random() * 100,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    duration: 2 + Math.random() * 2,
    delay: Math.random() * 0.5,
  }));
}

// Mounted only while the player has won: plays the song, shows the image, drops confetti.
// When it unmounts (New Game), the cleanup stops the song and cancels pending confetti.
export default function WinCelebration() {
  const [pieces, setPieces] = useState([]);

  useEffect(() => {
    const audio = new Audio("/song.m4a");
    audio.volume = 0.7;
    audio.currentTime = SONG_START;
    // play() returns a promise; the browser may block autoplay, so catch that quietly
    audio.play().catch((err) => console.warn("Audio blocked:", err));

    const timers = [];
    for (let i = 0; i < WAVES; i++) {
      timers.push(
        setTimeout(() => setPieces((prev) => [...prev, ...makePieces(80, i)]), i * 600)
      );
    }

    return () => {
      audio.pause();
      timers.forEach(clearTimeout);
    };
  }, []);

  function removePiece(id) {
    setPieces((prev) => prev.filter((p) => p.id !== id));
  }

  return (
    <>
      <div className="win-image-wrap show">
        <img src="/IMG_5185.jpeg" alt="Celebration" />
      </div>

      {pieces.map((p) => (
        <div
          key={p.id}
          className="confetti"
          style={{
            left: `${p.left}vw`,
            background: p.color,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
          onAnimationEnd={() => removePiece(p.id)}
        />
      ))}
    </>
  );
}
