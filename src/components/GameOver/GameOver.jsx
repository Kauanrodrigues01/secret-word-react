import React from "react";
import "./GameOver.css";

function GameOver({ restartGame, score, pickedWord, gameWon }) {
  return (
    <div>
      <h1>Fim de Jogo!</h1>
      {gameWon ? (
        <p>
          Parabéns! Você adivinhou a palavra: <span>{pickedWord}</span>
        </p>
      ) : (
        <p>
          Você não conseguiu adivinhar a palavra: <span>{pickedWord}</span>
        </p>
      )}
      <h2>
        A sua pontuação foi: <span>{score}</span>
      </h2>
      <button onClick={restartGame}>Resetar jogo</button>
    </div>
  );
}

export default React.memo(GameOver);
