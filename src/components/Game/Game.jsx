import { useRef } from 'react';
import styles from './Game.module.css';
import React from 'react';

const Game = React.memo(({ verifyLetter, pickedCategory, letters, guessedLetters, wrongLetters, guesses, score }) => {
  const letterInputRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    const normalizedLetter = letterInputRef.current.value.toLowerCase();
    if (guessedLetters.includes(normalizedLetter) || wrongLetters.includes(normalizedLetter)) {
      alert('Essa letra já foi utilizada');
      return;
    }
    verifyLetter(normalizedLetter);
    letterInputRef.current.value = '';
    letterInputRef.current.focus();
  }

  return (
    <div className={styles.container}>
      <p className={styles.points}>
        <span>Pontuação: {score}</span>
      </p>
      <h1>Adivinhe a palavra:</h1>
      <h3 className={styles.tip}>
        Dica sobre a palavra: <span>{pickedCategory}</span>
      </h3>
      <p>Você ainda tem {guesses} tentativas.</p>
      <div className={styles.wordContainer}>
        {letters.map((letter, index) => {
          return (
            <span key={index} className={styles.letter}>
              {guessedLetters.includes(letter) ? letter : '' }
            </span>
          )
        })}
      </div>
      <div className={styles.letterContainer}>
        <p>Tente advinhar uma letra da palavra:</p>
        <form onSubmit={handleSubmit}>
          <input
            ref={letterInputRef}
            type="text"
            className={styles.letterInput}
            maxLength={1}
            minLength={1}
            required />
          <button type="submit" className={styles.sendLetterButton}>Advinhar!</button>
        </form>
      </div>
      <div className={styles.wrongLettersContainer}>
        <p>Letras já utilizadas:</p>
        {wrongLetters.map((letter, index) => {
          return <span key={index} className={styles.wrongLetter}>{letter}, </span>
        })}
      </div>
    </div>
  );
});

export default Game;
