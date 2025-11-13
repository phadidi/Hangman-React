import React, { useState, useEffect, useCallback } from 'react';
import './App.css';

const WORDS = [
  'JAVASCRIPT', 'PYTHON', 'REACT', 'COMPUTER', 'PROGRAMMING', 'DEVELOPER',
  'ALGORITHM', 'FUNCTION', 'VARIABLE', 'ARRAY', 'OBJECT', 'STRING',
  'BOOLEAN', 'INTERNET', 'WEBSITE', 'DATABASE', 'FRAMEWORK', 'LIBRARY'
];

const MAX_WRONG_GUESSES = 7;

function App() {
  const [word, setWord] = useState('');
  const [guessedLetters, setGuessedLetters] = useState(new Set());
  const [wrongGuesses, setWrongGuesses] = useState(0);
  const [gameStatus, setGameStatus] = useState('playing');
  const [darkMode, setDarkMode] = useState(false);

  const guessLetter = useCallback((letter) => {
    if (guessedLetters.has(letter) || gameStatus !== 'playing') return;

    const newGuessedLetters = new Set(guessedLetters);
    newGuessedLetters.add(letter);
    setGuessedLetters(newGuessedLetters);

    if (!word.includes(letter)) {
      const newWrongGuesses = wrongGuesses + 1;
      setWrongGuesses(newWrongGuesses);
      if (newWrongGuesses >= MAX_WRONG_GUESSES) {
        setGameStatus('lost');
      }
    } else {
      const wordComplete = word.split('').every(char => newGuessedLetters.has(char));
      if (wordComplete) {
        setGameStatus('won');
      }
    }
  }, [guessedLetters, gameStatus, word, wrongGuesses]);

  const startNewGame = () => {
    const randomWord = WORDS[Math.floor(Math.random() * WORDS.length)];
    setWord(randomWord);
    setGuessedLetters(new Set());
    setWrongGuesses(0);
    setGameStatus('playing');
  };

  useEffect(() => {
    startNewGame();
  }, []);

  useEffect(() => {
    const handleKeyPress = (event) => {
      const letter = event.key.toUpperCase();
      if (letter >= 'A' && letter <= 'Z') {
        guessLetter(letter);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [guessLetter]);

  const displayWord = () => {
    return word.split('').map(letter => 
      guessedLetters.has(letter) ? letter : '_'
    ).join(' ');
  };

  const renderAlphabet = () => {
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    return alphabet.split('').map(letter => (
      <button
        key={letter}
        className={`letter-btn ${guessedLetters.has(letter) ? 'used' : ''}`}
        onClick={() => guessLetter(letter)}
        disabled={guessedLetters.has(letter) || gameStatus !== 'playing'}
      >
        {letter}
      </button>
    ));
  };

  const renderHangman = () => {
    const parts = [
      '  +---+',
      '  |   |',
      wrongGuesses > 0 ? '  O   |' : '      |',
      wrongGuesses > 1 ? '  |   |' : '      |',
      wrongGuesses > 3 ? ' /|\\  |' : wrongGuesses > 2 ? ' /|   |' : '      |',
      wrongGuesses > 5 ? ' / \\  |' : wrongGuesses > 4 ? ' /    |' : '      |',
      '      |',
      '========='
    ];
    return parts.join('\n');
  };

  return (
    <div className={`app ${darkMode ? 'dark' : 'light'}`}>
      <div className="container">
        <header className="header">
          <h1>Hangman Game</h1>
          <button 
            className="theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? '☀️' : '🌙'}
          </button>
        </header>

        <div className="game-area">
          <div className="hangman-display">
            <pre>{renderHangman()}</pre>
          </div>

          <div className="word-display">
            <h2>{displayWord()}</h2>
          </div>

          <div className="game-info">
            <p>Wrong guesses: {wrongGuesses}/{MAX_WRONG_GUESSES}</p>
            {gameStatus === 'won' && <p className="win-message">🎉 You won!</p>}
            {gameStatus === 'lost' && <p className="lose-message">💀 You lost! The word was: {word}</p>}
          </div>

          <div className="alphabet">
            {renderAlphabet()}
          </div>

          <button className="new-game-btn" onClick={startNewGame}>
            New Game
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;