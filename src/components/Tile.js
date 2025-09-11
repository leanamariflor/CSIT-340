import React from "react";
import "./Tile.css"; // ✅ Import flip animation styles

export default function Tile({ color, isOpen, onClick }) {
  return (
    <div className="tile" onClick={onClick}>
      <div className={`card ${isOpen ? "flipped" : ""}`}>
        {/* Front Face */}
        <div className="card-face card-front">?</div>
        {/* Back Face */}
        <div className="card-face card-back" style={{ backgroundColor: color }} />
      </div>
    </div>
  );
}
