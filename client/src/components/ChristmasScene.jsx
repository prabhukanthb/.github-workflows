import React, { useMemo, useState } from 'react';

const FLAKES = Array.from({ length: 42 }, (_, index) => ({
  id: index,
  left: `${(index * 23) % 100}%`,
  delay: `${-1 * ((index * 0.7) % 14)}s`,
  duration: `${9 + (index % 8)}s`,
  size: 11 + (index % 5) * 4,
  drift: `${(index % 2 === 0 ? 1 : -1) * (16 + (index % 6) * 8)}px`,
  opacity: 0.55 + (index % 4) * 0.1
}));

const STARS = [
  { top: '12%', left: '8%', size: 16, delay: '0s' },
  { top: '18%', left: '22%', size: 10, delay: '0.4s' },
  { top: '9%', left: '41%', size: 18, delay: '1.1s' },
  { top: '22%', left: '63%', size: 12, delay: '0.2s' },
  { top: '11%', left: '78%', size: 20, delay: '1.6s' },
  { top: '26%', left: '90%', size: 11, delay: '0.8s' },
  { top: '16%', left: '52%', size: 9, delay: '1.3s' },
  { top: '30%', left: '14%', size: 13, delay: '0.6s' },
  { top: '34%', left: '72%', size: 15, delay: '1.8s' },
  { top: '8%', left: '33%', size: 8, delay: '0.9s' }
];

function Santa() {
  return (
    <svg className="santa-art" viewBox="0 0 280 120" role="img" aria-label="Santa Claus">
      <ellipse cx="210" cy="108" rx="28" ry="6" fill="rgba(14, 44, 30, 0.18)" />
      <g className="reindeer">
        <path d="M18 78c8-18 22-22 34-10" fill="none" stroke="#C9962E" strokeWidth="3" strokeLinecap="round" />
        <path d="M28 62l-8-14M36 58l6-16" fill="none" stroke="#8C5A2B" strokeWidth="2" strokeLinecap="round" />
        <ellipse cx="46" cy="78" rx="16" ry="8" fill="#A56B3C" />
        <circle cx="58" cy="72" r="7" fill="#A56B3C" />
        <circle cx="61" cy="70" r="1.2" fill="#1C241C" />
        <path d="M64 74c8 2 16 8 16 8" fill="none" stroke="#C9962E" strokeWidth="2" />
      </g>
      <path d="M78 86h150l18 16H96z" fill="#A61D32" />
      <path d="M96 102h168" stroke="#F6E3A4" strokeWidth="4" />
      <path d="M118 86c10-16 28-16 38 0" fill="#123D28" />
      <g className="santa-body">
        <ellipse cx="168" cy="70" rx="28" ry="22" fill="#A61D32" />
        <circle cx="168" cy="42" r="16" fill="#F3D2B5" />
        <path d="M152 40c2-18 32-20 34-2-8-6-24-6-34 2z" fill="#A61D32" />
        <circle cx="186" cy="28" r="5" fill="#fff" />
        <path d="M154 48c6 8 22 8 30 0" fill="#fff" />
        <path d="M156 46c4 10 20 12 28 2" fill="#fff" />
        <circle cx="162" cy="41" r="1.4" fill="#1C241C" />
        <circle cx="172" cy="41" r="1.4" fill="#1C241C" />
        <path d="M164 46c2 2 6 2 8 0" fill="none" stroke="#A61D32" strokeWidth="1.2" strokeLinecap="round" />
        <g className="santa-arm">
          <path d="M190 66c16-8 28-6 36 4" fill="none" stroke="#A61D32" strokeWidth="8" strokeLinecap="round" />
          <circle cx="228" cy="72" r="6" fill="#F3D2B5" />
        </g>
        <rect x="154" y="78" width="28" height="8" rx="3" fill="#111" />
        <rect x="164" y="76" width="8" height="12" fill="#F6E3A4" />
      </g>
    </svg>
  );
}

export function SantaFlight() {
  const [waving, setWaving] = useState(false);
  return (
    <div className="santa-lane">
      <button
        type="button"
        className={waving ? 'santa-flight is-waving' : 'santa-flight'}
        aria-label="Santa Claus"
        aria-pressed={waving}
        onClick={() => setWaving((value) => !value)}
      >
        <Santa />
      </button>
    </div>
  );
}

export default function ChristmasScene() {
  const flakes = useMemo(() => FLAKES, []);

  return (
    <div className="xmas-sky" aria-hidden="true">
      {STARS.map((star) => (
        <span
          key={`${star.left}-${star.top}`}
          className="xmas-star"
          style={{
            top: star.top,
            left: star.left,
            fontSize: star.size,
            animationDelay: star.delay
          }}
        >
          ✦
        </span>
      ))}
      {flakes.map((flake) => (
        <span
          key={flake.id}
          className="xmas-flake"
          style={{
            left: flake.left,
            animationDelay: flake.delay,
            animationDuration: flake.duration,
            fontSize: flake.size,
            opacity: flake.opacity,
            '--drift': flake.drift
          }}
        >
          ❄
        </span>
      ))}
    </div>
  );
}
