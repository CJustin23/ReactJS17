import React, { useState } from "react";

export default function ChangeColor() {
  const [isRed, setIsRed] = useState(false);

  return (
    <div style={{ textAlign: "center", marginTop: 60 }}>
      <h2 style={{ color: isRed ? "red" : "black" }}>
        Tiêu đề văn bản
      </h2>
      <button
        style={{
          marginTop: 30,
          padding: "12px 32px",
          borderRadius: 8,
          border: "1px solid #ddd",
          background: "#fff",
          fontSize: 20,
          cursor: "pointer",
        }}
        onClick={() => setIsRed(true)}
      >
        Thay đổi màu
      </button>
        </div>
  );
}