import React, { useState } from 'react';

export default function Select() {
  const [city, setCity] = useState("");

  const cities = [
    "-- Chọn thành phố --",
    "Hà Nội",
    "Hà Nam",
    "Ninh Bình",
    "Thanh Hóa",
    "Nghệ An"
  ];

  return (
    <div >
      <div >
        Thành phố: {city && city !== "-- Chọn thành phố --" ? city : ""}
      </div>
      <select
        value={city}
        onChange={e => setCity(e.target.value)}
       
      >
        {cities.map((c) => (
          <option key={c} value={c === "-- Chọn thành phố --" ? "" : c}>
            {c}
          </option>
        ))}
      </select>
    </div>
  );
}