import React, { useState, useEffect } from "react";
import Tile from "./components/Tile";
import Sequence from "./components/Sequence";
import "./Game.css";

// 🔀 Shuffle helper
function shuffleArray(array) {
  return [...array].sort(() => Math.random() - 0.5);
}

export default function ColorMemoryGame() {
  const baseColors = [
    "pink",
    "blue",
    "green",
    "yellow",
    "purple",
    "red",
    "orange",
    "cyan",
    "brown"
  ];

  const [sequence] = useState(baseColors); // fixed play order
  const [tiles, setTiles] = useState([]); // shuffled grid
  const [currentIndex, setCurrentIndex] = useState(0);
  const [openTiles, setOpenTiles] = useState([]);

  // ✅ Shuffle once on game load
  useEffect(() => {
    setTiles(shuffleArray(baseColors));
  }, []);

  const handleTileClick = (color) => {
    // 🚫 Ignore if tile already opened
    if (openTiles.includes(color)) {
      return;
    }

    if (color === sequence[currentIndex]) {
      // ✅ Correct tile
      const newOpenTiles = [...openTiles, color];
      setOpenTiles(newOpenTiles);
      const nextIndex = currentIndex + 1;
      setCurrentIndex(nextIndex);

      if (nextIndex === sequence.length) {
        setTimeout(() => {
          alert("🎉 You win! Colors reshuffled!");
          setTiles(shuffleArray(baseColors)); // reshuffle for new round
          setOpenTiles([]);
          setCurrentIndex(0);
        }, 800);
      }
    } else {
      
      setOpenTiles([]);
      setCurrentIndex(0);
    }
  };

  return (
    <div className="game-container">
      <h2>🎨 Color Memory Game</h2>
      <p>Follow the sequence shown above!</p>

      <Sequence sequence={sequence} />

      <div
        className="grid"
        style={{
          gridTemplateColumns: "repeat(3, 80px)", // 3x3 layout
        }}
      >
        {tiles.map((color, idx) => (
          <Tile
            key={idx}
            color={color}
            isOpen={openTiles.includes(color)}
            onClick={() => handleTileClick(color)}
          />
        ))}
      </div>
    </div>
  );
}
