function Tile({ letter = '', status = '', isCursor = false }) {
  const classNames = [
    'node-tile',
    status,
    letter ? 'filled' : '',
    isCursor ? 'active-cursor' : ''
  ]
    .filter(Boolean)
    .join(' ');

  return <div className={classNames}>{letter}</div>;
}

export default Tile;