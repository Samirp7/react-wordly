export default function Tile({ letter, status }) {
  const tileClass = `tile ${status ? status : letter ? 'filled' : ''}`;

  return (
    <div className={tileClass} aria-label={letter || 'empty tile'}>
      {letter}
    </div>
  );
}