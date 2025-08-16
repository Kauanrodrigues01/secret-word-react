import { use, useEffect, useState } from "react";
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

function App() {
  const [gameStage, setGameStage] = useState(stages[0].name);
  const [words, setWords] = useState(wordsList);
  const [pickedWord, setPickedWord] = useState("");
  const [pickedCategory, setPickedCategory] = useState("");
  const [letters, setLetters] = useState([]);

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

  const verifyLetter = () => {
    setGameStage(stages[2].name);
  };

  const restartGame = () => {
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
        />
      )}
      {gameStage === "end" && (
        <GameOver restartGame={restartGame} />
      )}
    </div>
  );
}

export default App;
