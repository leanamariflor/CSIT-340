import React from "react";

export default function PlayerPanel({ name, score, cards, imagePath }) {
  return (
    <div className="player-panel">
      <h2>{name}</h2>
      <div className="score">Score: {score}</div>
      <div className="cards-row">
        {cards.map((card, idx) => (
          <img
            key={idx}
            src={`${imagePath}/${card}.png`}
            alt={card}
            className="card-img"
          />
        ))}
      </div>
    </div>
  );
}