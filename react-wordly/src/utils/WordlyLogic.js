export function evaluateGuess(guess, solution) {
  const result = Array(5).fill('absent');
  const solutionLetters = solution.split('');
  const guessLetters = guess.split('');
  const letterCounts = {};

  for (const char of solutionLetters) {
    letterCounts[char] = (letterCounts[char] || 0) + 1;
  }

  // Pass 1: Exact position matches (Green)
  for (let i = 0; i < 5; i++) {
    if (guessLetters[i] === solutionLetters[i]) {
      result[i] = 'correct';
      letterCounts[guessLetters[i]] -= 1;
    }
  }

  // Pass 2: Misplaced letters (Yellow)
  for (let i = 0; i < 5; i++) {
    if (result[i] !== 'correct' && letterCounts[guessLetters[i]] > 0) {
      result[i] = 'present';
      letterCounts[guessLetters[i]] -= 1;
    }
  }

  return result;
}

export function getKeyboardStatuses(pastGuesses, solution) {
  const priority = { correct: 3, present: 2, absent: 1 };
  const keyStatuses = {};

  pastGuesses.forEach((guess) => {
    const statuses = evaluateGuess(guess, solution);
    guess.split('').forEach((letter, idx) => {
      const currentStatus = statuses[idx];
      const existingStatus = keyStatuses[letter];

      if (!existingStatus || priority[currentStatus] > priority[existingStatus]) {
        keyStatuses[letter] = currentStatus;
      }
    });
  });

  return keyStatuses;
}