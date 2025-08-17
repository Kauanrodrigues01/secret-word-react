import { useEffect, useState } from "react";
import "./App.css";
import Game from "./components/Game/Game";
import GameOver from "./components/GameOver/GameOver";
import StartScreen from "./components/StartScreen/StartScreen";
import getJsonData from "./utils/getJsonData";

const wordsList = getJsonData('/data/words.json').then(
  (data) => {
    return data;
  }
);

export const stages = [
  { id: 1, name: "start" },
  { id: 2, name: "game" },
  { id: 3, name: "end" },
];

const guessesQuantity = 10;

function App() {
  const [gameStage, setGameStage] = useState(stages[2].name);
  const [words, setWords] = useState(wordsList);

  const [pickedWord, setPickedWord] = useState("");
  const [pickedCategory, setPickedCategory] = useState("");
  const [letters, setLetters] = useState([]);

  const [guessedLetters, setGuessedLetters] = useState([]);
  const [wrongLetters, setWrongLetters] = useState([]);
  const [guesses, setGuesses] = useState(guessesQuantity);
  const [score, setScore] = useState(0);

  useEffect(() => {
    getJsonData("/data/words.json").then((data) => {
      setWords(data || {});
    });
  }, []);


  const pickWordAndCategory = () => {
    if (!words || Object.keys(words).length === 0) {
      console.log("⏳ Dados ainda não carregaram");
      return;
    }

    const categories = Object.keys(words);
    const randomCategoryIndex = Math.floor(Math.random() * categories.length);
    const pickedCategory = categories[randomCategoryIndex];

    const categoryWords = words[pickedCategory];
    const ramdomWordIndex = Math.floor(Math.random() * categoryWords.length);
    const pickedWord = categoryWords[ramdomWordIndex];

    return [pickedCategory, pickedWord];
  }

  const startGame = () => {
    const [category, word] = pickWordAndCategory();
    const letters = word.split("").map((letra) => letra.toLowerCase())
    
    setPickedCategory(category);
    setPickedWord(word);
    setLetters(letters);

    setGameStage(stages[1].name);
  };

  const verifyLetter = (letter) => {
    const normalizedLetter = letter.toLowerCase();

    if (guessedLetters.includes(normalizedLetter) || wrongLetters.includes(normalizedLetter)) {
      return;
    }

    if (letters.includes(normalizedLetter)) {
      setGuessedLetters((prev) => {
        const updatedGuessed = [...prev, normalizedLetter];
        
        // pontua 10 pontos por letra correta
        setScore((prevScore) => prevScore + 10);

        // verifica se venceu
        const allLettersGuessed = letters.every((ltr) => updatedGuessed.includes(ltr));
        if (allLettersGuessed) {
          console.log("Ganhou!");
          setScore((prevScore) => prevScore + 50); // bônus por completar a palavra
          setGameStage(stages[2].name); // vai para tela de game over/vitória
        }

        return updatedGuessed;
      });
    } else {
      setWrongLetters((prev) => [...prev, normalizedLetter]);
      setGuesses((prev) => prev - 1);
    }
  };


  const clearLetterStates = () => {
    setGuessedLetters([])
    setWrongLetters([])
    setGuesses(guessesQuantity)
  }

  useEffect(() => { 
    if (guesses <= 0) {
      // reset game
      clearLetterStates()

      setGameStage(stages[2].name)
    }
   }, [guesses])


  const restartGame = () => {
    setScore(0)
    setGameStage(stages[0].name);
  };

  return (
    <div className="App">
      {gameStage === "start" && (
        <StartScreen startGame={startGame} />
      )}
      {gameStage === "game" && (
        <Game
          verifyLetter={verifyLetter}
          pickedWord={pickedWord}
          pickedCategory={pickedCategory}
          letters={letters}
          guessedLetters={guessedLetters}
          wrongLetters={wrongLetters}
          guesses={guesses}
          score={score}
        />
      )}
      {gameStage === "end" && (
        <GameOver restartGame={restartGame} score={score} />
      )}
    </div>
  );
}

export default App;
