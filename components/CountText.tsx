import React, { useState } from "react";

export default function CounText() {
  const [text, setText] = useState("");

  return (
    <div >
        <input
          type="text"
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Nhập nội dung..."
        />
      <div >
        Số ký tự: {text.length}
      </div>
    </div>
  );
}