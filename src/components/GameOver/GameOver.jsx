const GameOver = ({ restartGame }) => {
  return (
    <div>
      <h1>Game Over</h1>
      <button onClick={restartGame}>Iniciar Novo Jogo</button>
    </div>
  );
};

export default GameOver;
