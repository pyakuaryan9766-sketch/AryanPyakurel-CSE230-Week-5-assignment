import Tile from './Tile.jsx';
import { evaluateGuess } from '../gameLogic.js';

function Row({ lineIndex, guess = '', solution, isCurrent = false, isSubmitted = false }) {
  const grades = isSubmitted ? evaluateGuess(guess, solution) : [];

  const cells = Array.from({ length: solution.length }, (_, pos) => {
    const ch = guess[pos] || '';
    const mark = isSubmitted ? grades[pos] : '';
    const showCaret = isCurrent && pos === guess.length;

    return (
      <Tile
        key={pos}
        letter={ch}
        status={mark}
        isCursor={showCaret}
      />
    );
  });

  return (
    <div className={`board-line ${isCurrent ? 'current-line' : ''}`}>
      <span className="row-tag">0{lineIndex}</span>
      <div className="tile-group">{cells}</div>
    </div>
  );
}

export default Row;