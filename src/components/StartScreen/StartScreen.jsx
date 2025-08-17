import React from 'react';
import styles from './StartScreen.module.css';

const StartScreen = React.memo(({ startGame }) => {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Secret Word</h1>
      <p className={styles.subtitle}>Clique no botão abaixo para começar a jogar</p>
      <button className={styles.button} onClick={startGame}>Começar Jogo</button>
    </div>
  )
});

export default StartScreen;