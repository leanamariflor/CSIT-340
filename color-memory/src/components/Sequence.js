import React from "react";

export default function Sequence({ sequence }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center", // ✅ center horizontally
        alignItems: "center",
        gap: "12px",
        marginBottom: "25px",
        flexWrap: "wrap", // ✅ wrap if too long
        width: "100%", // ✅ full width
      }}
    >
      {sequence.map((color, idx) => (
        <div
          key={idx}
          style={{
            width: "40px",
            height: "40px",
            backgroundColor: color,
            borderRadius: "8px",
            border: "2px solid #000",
            boxShadow: "0 3px 6px rgba(0,0,0,0.2)",
          }}
        />
      ))}
    </div>
  );
}
