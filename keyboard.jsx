const KEY_BANDS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['Z', 'X', 'C', 'V', 'B', 'N', 'M']
];

function Keyboard({ letterStatuses, onCharPress, onBackspace, onSubmit, disabled }) {
  return (
    <div className="keypad-panel">
      {KEY_BANDS.map((band, bandIdx) => (
        <div key={bandIdx} className="keypad-row">
          {band.map((sym) => (
            <button
              key={sym}
              type="button"
              disabled={disabled}
              onClick={() => onCharPress(sym)}
              className={`pad-btn ${letterStatuses[sym] || ''}`}
            >
              {sym}
            </button>
          ))}
          {bandIdx === 2 && (
            <button
              type="button"
              disabled={disabled}
              onClick={onBackspace}
              className="pad-btn erase-btn"
              aria-label="Backspace"
            >
              ⌫
            </button>
          )}
        </div>
      ))}

      <div className="keypad-row">
        <button
          type="button"
          disabled={disabled}
          onClick={onSubmit}
          className="pad-btn submit-btn"
        >
          VERIFY SEQUENCE
        </button>
      </div>
    </div>
  );
}

export default Keyboard;