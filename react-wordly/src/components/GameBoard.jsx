import Row from './Row';
import { evaluateGuess } from '../utils/wordleLogic';

export default function GameBoard({ pastGuesses, currentGuess, solutionWord }) {
  const totalRows = 6;

  return (
    <div className="game-board" role="grid" aria-label="Wordle game board">
      {Array.from({ length: totalRows }, (_, rowIndex) => {
        if (rowIndex < pastGuesses.length) {
          const guess = pastGuesses[rowIndex];
          const statuses = evaluateGuess(guess, solutionWord);
          return <Row key={rowIndex} guess={guess} statuses={statuses} />;
        }

        if (rowIndex === pastGuesses.length) {
          return <Row key={rowIndex} guess={currentGuess} />;
        }

        return <Row key={rowIndex} />;
      })}
    </div>
  );
}