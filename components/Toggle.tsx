import React, { useState } from 'react'

export default function Toggle() {
  const [show, setShow] = useState(false);

  return (
    <div style={{ textAlign: "center", marginTop: 60 }}>
      <button onClick={() => setShow(!show)}>
        {show ? "Ẩn" : "Hiện"}
      </button>
      {show && (
        <h2 style={{ marginTop: 30 }}>Tiêu đề văn bản</h2>
      )}
    </div>
  )
}