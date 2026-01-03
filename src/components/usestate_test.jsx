import React, { useState } from "react";

const photos = [
  "/public/photos/photo1.jpg",
  "/public/photos/photo2.jpg",
  "/public/photos/photo3.jpg",
];

export default function App() {
  const [index, setIndex] = useState(-1);

  return (
    <div>
      <h1>Photos</h1>
      <img src={photos[index]} alt="selected" style={{ maxWidth: 400 }} />
      <div>
        {photos.map((photo, i) => (
          <button key={photo} onClick={() => setIndex(i)}>
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
}
