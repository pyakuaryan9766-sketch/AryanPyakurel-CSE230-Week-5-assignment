import Row from './Row.jsx';

function GameBoard({ pastGuesses, currentGuess, solutionWord, maxGuesses }) {
  const gridLines = [];

  for (let idx = 0; idx < maxGuesses; idx += 1) {
    if (idx < pastGuesses.length) {
      gridLines.push(
        <Row
          key={`line-${idx}`}
          lineIndex={idx + 1}
          guess={pastGuesses[idx]}
          solution={solutionWord}
          isSubmitted
        />
      );
    } else if (idx === pastGuesses.length) {
      gridLines.push(
        <Row
          key={`line-${idx}`}
          lineIndex={idx + 1}
          guess={currentGuess}
          solution={solutionWord}
          isCurrent
        />
      );
    } else {
      gridLines.push(
        <Row
          key={`line-${idx}`}
          lineIndex={idx + 1}
          solution={solutionWord}
        />
      );
    }
  }

  return <section className="matrix-board">{gridLines}</section>;
}

export default GameBoard;