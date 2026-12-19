import React, { useState } from 'react';
import santa from '../assets/santa.webp';

const STARS = [[11, 19], [22, 9], [47, 14], [54, 33], [83, 12], [93, 41], [55, 77], [8, 63], [82, 70]];

// Stagger the snow without randomising the scene on every form update.
const FLAKES = Array.from({ length: 48 }, (_, i) => ({
  left: `${(i * 23) % 100}%`,
  animationDelay: `${-((i * 1.7) % 14)}s`,
  animationDuration: `${9 + (i % 8)}s`,
  width: 2 + i % 5,
  '--drift': `${(i % 2 ? 1 : -1) * (15 + i % 6 * 9)}px`
}));

export function SantaFlight() {
  const [greeting, setGreeting] = useState(false);
  return (
    <button
      type="button"
      className="santa-flight"
      aria-label="Christmas greeting from Santa Claus"
      aria-expanded={greeting}
      onClick={() => setGreeting(!greeting)}
    >
      <img src={santa} alt="" />
      <span role="status">{greeting && 'Merry Christmas!'}</span>
    </button>
  );
}

export default function ChristmasScene() {
  return (
    <div className="xmas-sky" aria-hidden="true">
      {STARS.map(([x, y], i) => (
        <span key={x} className="xmas-star" style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${-i * 0.4}s` }}>✦</span>
      ))}
      {FLAKES.map((style, i) => <span key={i} className="xmas-flake" style={style} />)}
    </div>
  );
}
