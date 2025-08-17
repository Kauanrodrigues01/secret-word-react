import { useCallback, useEffect, useMemo, useState } from "react";
import "./App.css";
import Game from "./components/Game/Game";
import GameOver from "./components/GameOver/GameOver";
import StartScreen from "./components/StartScreen/StartScreen";
import getJsonData from "./utils/getJsonData";

const stages = [
  { id: 1, name: "start" },
  { id: 2, name: "game" },
  { id: 3, name: "end" },
];

const GUESSES_QTY = 10;

function App() {
  const [gameStage, setGameStage] = useState(stages[0].name);
  const [words, setWords] = useState(null); // start as null, not a Promise

  const [pickedWord, setPickedWord] = useState("");
  const [pickedCategory, setPickedCategory] = useState("");
  // If you prefer deriving letters instead of state, use the memo below:
  const letters = useMemo(
    () => (pickedWord ? pickedWord.split("").map((c) => c.toLowerCase()) : []),
    [pickedWord]
  );

  const [guessedLetters, setGuessedLetters] = useState([]);
  const [wrongLetters, setWrongLetters] = useState([]);
  const [guesses, setGuesses] = useState(GUESSES_QTY);
  const [score, setScore] = useState(0);
  const [gameWon, setGameWon] = useState(false);

  useEffect(() => {
    let mounted = true;
    getJsonData("/data/words.json").then((data) => {
      if (mounted) setWords(data || {});
    });
    return () => {
      mounted = false;
    };
  }, []);

  // Unique letters for O(1) win check
  const uniqueLetters = useMemo(() => new Set(letters), [letters]);

  const pickWordAndCategory = useCallback(() => {
    if (!words || Object.keys(words).length === 0) return null;

    const categories = Object.keys(words);
    const randomCategoryIndex = Math.floor(Math.random() * categories.length);
    const category = categories[randomCategoryIndex];

    const categoryWords = words[category];
    const randomWordIndex = Math.floor(Math.random() * categoryWords.length);
    const word = categoryWords[randomWordIndex];

    return [category, word];
  }, [words]);

  const clearLetterStates = useCallback(() => {
    setGuessedLetters([]);
    setWrongLetters([]);
    setGuesses(GUESSES_QTY);
  }, []);

  const startGame = useCallback(() => {
    if (!words) return;
    clearLetterStates();
    setGameWon(false); // resetar estado de vitória
    const picked = pickWordAndCategory();
    if (!picked) return;

    const [category, word] = picked;
    setPickedCategory(category);
    setPickedWord(word);
    setGameStage(stages[1].name);
  }, [words, pickWordAndCategory, clearLetterStates]);

  const verifyLetter = useCallback(
    (rawLetter) => {
      const normalized = rawLetter.toLowerCase();

      // avoid duplicates
      if (
        guessedLetters.includes(normalized) ||
        wrongLetters.includes(normalized)
      ) {
        return;
      }

      if (letters.includes(normalized)) {
        setGuessedLetters((prev) => {
          const next = [...prev, normalized]; // unique by construction

          // +10 per correct unique letter
          setScore((s) => s + 10);

          // win check em O(1): acertos únicos === letras únicas
          if (next.length === uniqueLetters.size) {
            setScore((s) => s + 50); // bônus
            setGameWon(true); // ganhou
            setGameStage(stages[2].name);
          }

          return next;
        });
      } else {
        setWrongLetters((prev) => [...prev, normalized]);
        setGuesses((g) => g - 1);
      }
    },
    [letters, guessedLetters, wrongLetters, uniqueLetters.size]
  );

  useEffect(() => {
    if (guesses <= 0) {
      clearLetterStates();
      setGameWon(false); // perdeu
      setGameStage(stages[2].name);
    }
  }, [guesses, clearLetterStates]);

  const restartGame = useCallback(() => {
    setScore(0);
    setPickedWord("");
    setPickedCategory("");
    setGameWon(false);
    clearLetterStates();
    setGameStage(stages[0].name);
  }, [clearLetterStates]);

  return (
    <div className="App">
      {gameStage === "start" && <StartScreen startGame={startGame} />}

      {gameStage === "game" && (
        <Game
          verifyLetter={verifyLetter}
          pickedCategory={pickedCategory}
          letters={letters}
          guessedLetters={guessedLetters}
          wrongLetters={wrongLetters}
          guesses={guesses}
          score={score}
        />
      )}

      {gameStage === "end" && (
        <GameOver
          restartGame={restartGame}
          score={score}
          guesses={guesses}
          pickedWord={pickedWord}
          gameWon={gameWon}
        />
      )}
    </div>
  );
}

export default App;
