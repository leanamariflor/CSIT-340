function Card({ card, flipped, onClick }) {
  return (
    <div
      className={`card ${flipped ? "flipped" : ""}`}
      onClick={onClick}
      style={{ backgroundColor: flipped ? card.color : "gray" }}
    >
      {flipped ? card.color : ""}
    </div>
  );
}

export default Card;
