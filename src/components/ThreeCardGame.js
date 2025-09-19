import React, { useState } from "react";
import "./ThreeCardGame.css";
import PlayerPanel from "./PlayerPanel";

const suits = ["spades", "hearts", "diamonds", "clubs"];
const values = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
const cardValueMap = {
  A: 14, K: 13, Q: 12, J: 11,
  10: 10, 9: 9, 8: 8, 7: 7, 6: 6, 5: 5, 4: 4, 3: 3, 2: 2
};

function createDeck() {
  const deck = [];
  for (let suit of suits) {
    for (let value of values) {
      deck.push(`${suit}_${value}`);
    }
  }
  return deck;
}

function shuffle(array) {
  let arr = array.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function hasPair(hand) {
  const vals = hand.map(card => card.split("_")[1]);
  return new Set(vals).size < 3;
}

function highestCard(hand) {
  return Math.max(...hand.map(card => cardValueMap[card.split("_")[1]]));
}

export default function ThreeCardGame({
  player1Name = "Player 1",
  player2Name = "Player 2",
  imagePath = "/images",
  initialScore1 = 0,
  initialScore2 = 0
}) {
  const [deck, setDeck] = useState(shuffle(createDeck()));
  const [player1, setPlayer1] = useState([]);
  const [player2, setPlayer2] = useState([]);
  const [score1, setScore1] = useState(initialScore1);
  const [score2, setScore2] = useState(initialScore2);
  const [result, setResult] = useState("");
  const [dealing, setDealing] = useState(false);

  const delay = (ms) => new Promise(res => setTimeout(res, ms));

  const drawCards = async () => {
    if (deck.length < 6 || dealing) return;
    setDealing(true);
    setPlayer1([]);
    setPlayer2([]);
    setResult("");

    const newDeck = [...deck];
    const p1 = [];
    const p2 = [];

    for (let i = 0; i < 3; i++) {
      p1.push(newDeck.shift());
      setPlayer1([...p1]);
      await delay(400);

      p2.push(newDeck.shift());
      setPlayer2([...p2]);
      await delay(400);
    }

    setDeck(newDeck);

    const p1Pair = hasPair(p1);
    const p2Pair = hasPair(p2);

    let roundResult = "";
    if (p1Pair && p2Pair) {
      setScore1(s => s + 1);
      setScore2(s => s + 1);
    } else if (p1Pair) {
      setScore1(s => s + 1);
    } else if (p2Pair) {
      setScore2(s => s + 1);
    } else {
      const h1 = highestCard(p1);
      const h2 = highestCard(p2);
      if (h1 > h2) {
        setScore1(s => s + 1);
      } else if (h2 > h1) {
        setScore2(s => s + 1);
      } else {
      }
    }

    setResult(roundResult);
    setDealing(false);
  };

  const handleRestart = () => {
    setDeck(shuffle(createDeck()));
    setPlayer1([]);
    setPlayer2([]);
    setScore1(initialScore1);
    setScore2(initialScore2);
    setResult("");
    setDealing(false);
  };

  const gameOver = deck.length < 6;

  return (
    <div className="three-card-game">
      <h1>Three Card Game</h1>
      <div className="players-container">
        <PlayerPanel
          name={player1Name}
          score={score1}
          cards={player1}
          imagePath={imagePath}
        />
        <PlayerPanel
          name={player2Name}
          score={score2}
          cards={player2}
          imagePath={imagePath}
        />
      </div>

      {!gameOver ? (
        <button className="draw-btn" onClick={drawCards} disabled={dealing}>
          {dealing ? "Dealing..." : "Draw Cards"}
        </button>
      ) : (
        <button className="draw-btn" onClick={handleRestart}>
          Restart Game
        </button>
      )}

      <div style={{marginTop: 10, color: "#64748b", fontSize: "0.95em"}}>
        Cards left in deck: {deck.length}
      </div>
      <div className="result">{result}</div>
    </div>
  );
}