export default function GameModal({ gameStatus, solutionWord, attempts, onReset }) {
  if (gameStatus === 'IN_PROGRESS') return null;

  const isWin = gameStatus === 'WON';

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true">
      <div className="modal-content">
        <h2>{isWin ? 'You Won!' : 'Game Over'}</h2>
        {isWin ? (
          <p>
            You guessed <strong>{solutionWord}</strong> in {attempts}{' '}
            {attempts === 1 ? 'try' : 'tries'}.
          </p>
        ) : (
          <p>
            You ran out of guesses. The hidden word was{' '}
            <strong className="solution-reveal">{solutionWord}</strong>.
          </p>
        )}
        <button type="button" className="reset-btn" onClick={onReset}>
          Play Again
        </button>
      </div>
    </div>
  );
}