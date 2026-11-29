import { useCallback, useEffect, useState } from 'react';
import GameBoard from './components/GameBoard.jsx';
import Keyboard from './components/Keyboard.jsx';
import ResultModal from './components/ResultModal.jsx';
import { getLetterStatuses, pickSecretCode } from './gameLogic.js';
import './App.css';

const MAX_TURNS = 6;
const CODE_LEN = 5;

function App() {
  const [playState, setPlayState] = useState(() => ({
    answer: pickSecretCode(),
    entries: [],
    typed: '',
    mode: 'ACTIVE', // 'ACTIVE' | 'WON' | 'LOST'
    hint: ''
  }));

  const pushLetter = useCallback((ch) => {
    setPlayState((prev) => {
      if (prev.mode !== 'ACTIVE' || prev.typed.length >= CODE_LEN) return prev;
      return {
        ...prev,
        typed: prev.typed + ch,
        hint: ''
      };
    });
  }, []);

  const popLetter = useCallback(() => {
    setPlayState((prev) => {
      if (prev.mode !== 'ACTIVE' || prev.typed.length === 0) return prev;
      return {
        ...prev,
        typed: prev.typed.slice(0, -1),
        hint: ''
      };
    });
  }, []);

  const checkEntry = useCallback(() => {
    setPlayState((prev) => {
      if (prev.mode !== 'ACTIVE') return prev;
      if (prev.typed.length !== CODE_LEN) {
        return { ...prev, hint: `ENTER ${CODE_LEN} CHARACTERS` };
      }

      const updatedEntries = [...prev.entries, prev.typed];
      const matched = prev.typed === prev.answer;
      const outOfTurns = updatedEntries.length >= MAX_TURNS;

      let nextMode = 'ACTIVE';
      if (matched) nextMode = 'WON';
      else if (outOfTurns) nextMode = 'LOST';

      return {
        ...prev,
        entries: updatedEntries,
        typed: '',
        mode: nextMode,
        hint: ''
      };
    });
  }, []);

  const startFreshRound = useCallback(() => {
    setPlayState((prev) => ({
      answer: pickSecretCode(prev.answer),
      entries: [],
      typed: '',
      mode: 'ACTIVE',
      hint: ''
    }));
  }, []);

  useEffect(() => {
    const handleKey = (ev) => {
      if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
      const k = ev.key.toUpperCase();

      if (k === 'ENTER') {
        ev.preventDefault();
        checkEntry();
      } else if (k === 'BACKSPACE') {
        popLetter();
      } else if (/^[A-Z]$/.test(k)) {
        pushLetter(k);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [pushLetter, popLetter, checkEntry]);

  const keyMarks = getLetterStatuses(playState.entries, playState.answer);

  return (
    <main className="app-viewport">
      <div className="cyber-console">
        <header className="console-top">
          <div className="title-cluster">
            <span className="status-led" />
            <h1>CIPHER // 05</h1>
          </div>
          <button type="button" className="reset-btn" onClick={startFreshRound}>
            RESET
          </button>
        </header>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${(playState.entries.length / MAX_TURNS) * 100}%` }}
          />
        </div>

        <div className="alert-strip">
          {playState.hint || `ATTEMPT ${Math.min(playState.entries.length + 1, MAX_TURNS)} OF ${MAX_TURNS}`}
        </div>

        <GameBoard
          pastGuesses={playState.entries}
          currentGuess={playState.typed}
          solutionWord={playState.answer}
          maxGuesses={MAX_TURNS}
        />

        <Keyboard
          letterStatuses={keyMarks}
          onCharPress={pushLetter}
          onBackspace={popLetter}
          onSubmit={checkEntry}
          disabled={playState.mode !== 'ACTIVE'}
        />

        <ResultModal
          status={playState.mode}
          attempts={playState.entries.length}
          solution={playState.answer}
          onPlayAgain={startFreshRound}
        />
      </div>
    </main>
  );
}

export default App;