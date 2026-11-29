function ResultModal({ status, attempts, solution, onPlayAgain }) {
  if (status === 'ACTIVE') return null;

  const wonRound = status === 'WON';

  return (
    <div className={`dock-banner ${wonRound ? 'win-theme' : 'loss-theme'}`}>
      <div className="banner-info">
        <span className="banner-tag">{wonRound ? 'ACCESS GRANTED' : 'SYSTEM LOCKED'}</span>
        <p>
          {wonRound
            ? `Solved in ${attempts} ${attempts === 1 ? 'cycle' : 'cycles'} — Code: ${solution}`
            : `Out of attempts — Target code was ${solution}`}
        </p>
      </div>
      <button type="button" className="replay-btn" onClick={onPlayAgain}>
        NEW CODE
      </button>
    </div>
  );
}

export default ResultModal;