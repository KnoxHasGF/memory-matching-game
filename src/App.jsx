import { useEffect, useState } from "react";
import "./App.css";

const createCards = () => {
  const numbers = [];

  for (let i = 1; i <= 10; i++) {
    numbers.push(i, i);
  }

  return numbers
    .sort(() => Math.random() - 0.5)
    .map((number, index) => ({
      id: index,
      number,
    }));
};

function App() {
  const [cards, setCards] = useState(createCards);
  const [selectedCards, setSelectedCards] = useState([]);
  const [matchedCards, setMatchedCards] = useState([]);
  const [lives, setLives] = useState(10);
  const [gameOver, setGameOver] = useState(false);
  const [message, setMessage] = useState("");

  const matchCount = matchedCards.length / 2;

  useEffect(() => {
    if (selectedCards.length !== 2) {
      return;
    }

    const firstCard = cards[selectedCards[0]];
    const secondCard = cards[selectedCards[1]];

    if (firstCard.number === secondCard.number) {
      setMatchedCards((previous) => [
        ...previous,
        firstCard.id,
        secondCard.id,
      ]);

      setSelectedCards([]);
      setMessage("Match!");

      return;
    }

    setLives((previous) => previous - 1);
    setMessage("Not a match!");

    const timer = setTimeout(() => {
      setSelectedCards([]);
      setMessage("");
    }, 800);

    return () => clearTimeout(timer);
  }, [selectedCards, cards]);

  useEffect(() => {
    if (matchCount === 10) {
      setGameOver(true);
      setMessage("You Win!");
    }
  }, [matchCount]);

  useEffect(() => {
    if (lives === 0 && matchCount < 10) {
      setGameOver(true);
      setSelectedCards([]);
      setMessage("Game Over!");
    }
  }, [lives, matchCount]);

  const handleCardClick = (index) => {
    if (gameOver) return;

    if (selectedCards.length === 2) return;

    if (selectedCards.includes(index)) return;

    if (matchedCards.includes(cards[index].id)) return;

    setSelectedCards((previous) => [...previous, index]);
  };

  const restartGame = () => {
    setCards(createCards());
    setSelectedCards([]);
    setMatchedCards([]);
    setLives(10);
    setGameOver(false);
    setMessage("");
  };

  const isCardVisible = (index) => {
    return (
      selectedCards.includes(index) ||
      matchedCards.includes(cards[index].id)
    );
  };

  return (
    <div className="game-container">
      <div className="game-card">
        <h1>Memory Matching Game</h1>

        <p className="subtitle">
          Find all 10 matching pairs!
        </p>

        <div className="game-info">
          <div className="info-box">
            <span>Match</span>
            <strong>{matchCount}</strong>
          </div>

          <div className="info-box">
            <span>Live</span>
            <strong>{lives}</strong>
          </div>
        </div>

        {message && (
          <div
            className={`message ${
              message === "You Win!"
                ? "win-message"
                : message === "Game Over!"
                ? "lose-message"
                : ""
            }`}
          >
            {message}
          </div>
        )}

        <div className="board">
          {cards.map((card, index) => (
            <button
              key={card.id}
              className={`memory-card ${
                isCardVisible(index) ? "revealed" : ""
              } ${
                matchedCards.includes(card.id) ? "matched" : ""
              }`}
              onClick={() => handleCardClick(index)}
              disabled={
                gameOver ||
                matchedCards.includes(card.id)
              }
            >
              {isCardVisible(index) ? card.number : ""}
            </button>
          ))}
        </div>

        {gameOver && (
          <div className="result">
            <h2>
              {matchCount === 10 ? "🎉 You Win!" : "😢 You Lost!"}
            </h2>

            <p>
              {matchCount === 10
                ? "Congratulations! You matched all cards."
                : "You ran out of lives. Try again!"}
            </p>
          </div>
        )}

        <button className="restart-button" onClick={restartGame}>
          Restart Game
        </button>
      </div>
    </div>
  );
}

export default App;