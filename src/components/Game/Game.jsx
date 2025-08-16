import styles from './Game.module.css';

const Game = ({ verifyLatter }) => {
  return (
    <div className={styles.container}>
      <p className={styles.points}>
        <span>Pontuação: 000</span>
      </p>
      <h1>Adivinhe a palavra:</h1>
      <h3 className={styles.tip}>
        Dica sobre a palavra: <span>Dica...</span>
      </h3>
      <div className={styles.wordContainer}>
        <span className={styles.letter}>A</span>
        <span className={styles.blankLetter}>B</span>
        <span className={styles.letter}>A</span>
        <span className={styles.blankLetter}>B</span>
        <span className={styles.letter}>A</span>
        <span className={styles.blankLetter}>B</span>
      </div>
      <div className={styles.letterContainer}>
        <p>Tente advinhar uma letra da palavra:</p>
        <form>
          <input type="text" className={styles.letterInput} maxLength={1} minLength={1} required />
          <button type="submit" className={styles.sendLetterButton}>Advinhar!</button>
        </form>
      </div>
      <div className={styles.wrongLettersContainer}>
        <p>Letras já utilizadas:</p>
        <span className={styles.wrongLetter}>a, </span>
        <span className={styles.wrongLetter}>b, </span>
      </div>
    </div>
  );
};

export default Game;
