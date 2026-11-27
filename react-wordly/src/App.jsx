import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import GameBoard from './components/GameBoard';
import Keyboard from './components/Keyboard';
import GameModal from './components/GameModal';
import { getRandomWord } from './data/words';
import { getKeyboardStatuses } from './utils/wordleLogic';
import './App.css';

export default function App() {
  const [solutionWord, setSolutionWord] = useState(() => getRandomWord());
  const [currentGuess, setCurrentGuess] = useState('');
  const [pastGuesses, setPastGuesses] = useState([]);
  const [gameStatus, setGameStatus] = useState('IN_PROGRESS');
  const [toastMessage, setToastMessage] = useState('');
  const toastTimerRef = useRef(null);

  const showToast = useCallback((msg) => {
    setToastMessage(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMessage(''), 1800);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const handleInput = useCallback(
    (rawKey) => {
      if (gameStatus !== 'IN_PROGRESS') return;

      const key = rawKey.toUpperCase();

      if (key === 'ENTER') {
        if (currentGuess.length < 5) {
          showToast('Not enough letters');
          return;
        }

        const updatedGuesses = [...pastGuesses, currentGuess];
        setPastGuesses(updatedGuesses);
        setCurrentGuess('');

        if (currentGuess === solutionWord) {
          setGameStatus('WON');
        } else if (updatedGuesses.length >= 6) {
          setGameStatus('LOST');
        }
        return;
      }

      if (key === 'BACKSPACE') {
        setCurrentGuess((prev) => prev.slice(0, -1));
        return;
      }

      if (/^[A-Z]$/.test(key) && currentGuess.length < 5) {
        setCurrentGuess((prev) => prev + key);
      }
    },
    [currentGuess, pastGuesses, solutionWord, gameStatus, showToast]
  );

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      handleInput(event.key);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleInput]);

  const keyStatuses = useMemo(
    () => getKeyboardStatuses(pastGuesses, solutionWord),
    [pastGuesses, solutionWord]
  );

  const handleReset = () => {
    setSolutionWord(getRandomWord());
    setCurrentGuess('');
    setPastGuesses([]);
    setGameStatus('IN_PROGRESS');
    setToastMessage('');
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>WORDLE</h1>
      </header>

      {toastMessage && <div className="toast">{toastMessage}</div>}

      <main className="game-main">
        <GameBoard
          pastGuesses={pastGuesses}
          currentGuess={currentGuess}
          solutionWord={solutionWord}
        />

        <Keyboard
          onKeyPress={handleInput}
          keyStatuses={keyStatuses}
          disabled={gameStatus !== 'IN_PROGRESS'}
        />
      </main>

      <GameModal
        gameStatus={gameStatus}
        solutionWord={solutionWord}
        attempts={pastGuesses.length}
        onReset={handleReset}
      />
    </div>
  );
}