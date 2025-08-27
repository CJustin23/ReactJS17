import React, { useState } from 'react'

export default function Form() {
  const [value, setValue] = useState("");

  return (
    <div >
      <input
        type="text"
        placeholder="Nhập nội dung"
        value={value}
        onChange={e => setValue(e.target.value)}
        
      />
      <div>
        <h2 >{value}</h2>
      </div>
    </div>

    )
}