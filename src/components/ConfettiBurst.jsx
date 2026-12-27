import React from 'react';

const STAR_ROW = [
  { scale: 0.86, offsetY: 16, rotate: -14, delay: '0s', fill: '#FFD836', stroke: '#FF9E1B' },
  { scale: 1.0, offsetY: 4, rotate: -7, delay: '0.08s', fill: '#FFE247', stroke: '#FF9E1B' },
  { scale: 1.24, offsetY: -8, rotate: 0, delay: '0.16s', fill: '#FFEA59', stroke: '#FF8C1A' },
  { scale: 1.0, offsetY: 4, rotate: 7, delay: '0.24s', fill: '#FFE247', stroke: '#FF9E1B' },
  { scale: 0.86, offsetY: 16, rotate: 14, delay: '0.32s', fill: '#FFD836', stroke: '#FF9E1B' }
];

export function ConfettiBurst({ active }) {
  if (!active) return null;

  return (
    <div className="star-reward-overlay" aria-hidden="true">
      <div className="star-reward-stage">
        <div className="star-row">
          {STAR_ROW.map((star, idx) => (
            <div
              key={idx}
              className="star-pop-item"
              style={{
                '--delay': star.delay,
                '--target-scale': star.scale,
                '--offset-y': `${star.offsetY}px`,
                '--rot': `${star.rotate}deg`
              }}
            >
              {/* Tiny surrounding sparkle */}
              <svg className="star-mini-sparkle" viewBox="0 0 24 24">
                <path
                  d="M12 2 L14.4 9.6 L22 12 L14.4 14.4 L12 22 L9.6 14.4 L2 12 L9.6 9.6 Z"
                  fill="#FFFFFF"
                />
              </svg>

              {/* Plump glossy dopamine golden star */}
              <svg className="star-big-svg" viewBox="0 0 80 80">
                <path
                  d="M40 7 L49.6 27.2 L71.8 30.2 L55.6 45.6 L59.7 67.6 L40 57 L20.3 67.6 L24.4 45.6 L8.2 30.2 L30.4 27.2 Z"
                  fill={star.fill}
                  stroke="#FFFFFF"
                  strokeWidth="5.5"
                  strokeLinejoin="round"
                />
                <path
                  d="M40 7 L49.6 27.2 L71.8 30.2 L55.6 45.6 L59.7 67.6 L40 57 L20.3 67.6 L24.4 45.6 L8.2 30.2 L30.4 27.2 Z"
                  fill="none"
                  stroke={star.stroke}
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />
                {/* Gloss highlight */}
                <path
                  d="M34 24 L40 16 L43 26"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="3"
                  strokeLinecap="round"
                  opacity="0.78"
                />
                {/* Cute tiny smile on center star */}
                {idx === 2 && (
                  <g>
                    <circle cx="34" cy="40" r="2.6" fill="#7A3E00" />
                    <circle cx="46" cy="40" r="2.6" fill="#7A3E00" />
                    <ellipse cx="30" cy="44.5" rx="3.4" ry="2" fill="#FF6B9D" opacity="0.75" />
                    <ellipse cx="50" cy="44.5" rx="3.4" ry="2" fill="#FF6B9D" opacity="0.75" />
                    <path
                      d="M36 45 Q40 49.5 44 45"
                      fill="none"
                      stroke="#7A3E00"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                  </g>
                )}
              </svg>
            </div>
          ))}
        </div>

        <div className="star-reward-pill">✨ 太棒啦！+1 ⭐</div>
      </div>
    </div>
  );
}
