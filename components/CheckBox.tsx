import React, { useState } from "react";

export default function CheckBox() {
  const options = ["Đi chơi", "Code", "Bơi lội", "Nhảy dây"];
  const [checked, setChecked] = useState<string[]>([]);

  const handleChange = (value: string) => {
    setChecked(prev =>
      prev.includes(value)
        ? prev.filter(item => item !== value)
        : [...prev, value]
    );
  };

  return (
    <div >
      <div >
        Sở thích: {JSON.stringify(checked)}
      </div>
      {options.map(option => (
        <div key={option}>
          <label >
            <input
              type="checkbox"
              checked={checked.includes(option)}
              onChange={() => handleChange(option)}
              
            />
            {option}
          </label>
        </div>
      ))}
    </div>
  );
}