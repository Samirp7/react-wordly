import Tile from './Tile';

export default function Row({ guess = '', statuses = [] }) {
  const tiles = Array.from({ length: 5 }, (_, index) => {
    const letter = guess[index] || '';
    const status = statuses[index] || '';
    return <Tile key={index} letter={letter} status={status} />;
  });

  return <div className="row">{tiles}</div>;
}