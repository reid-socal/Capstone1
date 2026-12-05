const KEY_ROWS = ["qwertyuiop", "asdfghjkl", "zxcvbnm"];

// Higher number wins, so a green key never turns back to yellow or gray
const STATUS_RANK = { absent: 1, present: 2, correct: 3 };

// Work out the best known status for every letter guessed so far
function getKeyStatuses(guesses) {
  const statuses = {};
  guesses.forEach(({ word, result }) => {
    word.split("").forEach((letter, i) => {
      const current = statuses[letter];
      if (!current || STATUS_RANK[result[i]] > STATUS_RANK[current]) {
        statuses[letter] = result[i];
      }
    });
  });
  return statuses;
}

export default function Keyboard({ guesses }) {
  const statuses = getKeyStatuses(guesses);

  return (
    <div className="keyboard">
      {KEY_ROWS.map((letters) => (
        <div className="key-row" key={letters}>
          {letters.split("").map((letter) => (
            <div key={letter} className={`key ${statuses[letter] || ""}`}>
              {letter.toUpperCase()}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
