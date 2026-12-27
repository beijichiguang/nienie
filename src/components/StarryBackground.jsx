import React, { useMemo, useState } from 'react';
import { playStarChime } from '../utils/sound';

export function StarryBackground() {
  const [bursts, setBursts] = useState([]);

  // Crisp vector dopamine stars & 4-point sparkles along left/right edges (zero blur)
  const decoStars = useMemo(
    () => [
      // Left side
      { type: 'sparkle', left: '4.5%', top: '4.5%', size: 22, color: '#FFE033', delay: '0s', dur: '3.2s' },
      { type: 'sparkle', left: '3.5%', top: '34%', size: 38, color: '#FFE033', delay: '-0.8s', dur: '3.6s' },
      { type: 'sparkle', left: '8.5%', top: '42%', size: 30, color: '#FF4D94', delay: '-1.5s', dur: '3.0s' },
      { type: 'sparkle', left: '4%', top: '52%', size: 22, color: '#1ED760', delay: '-2.1s', dur: '3.4s' },
      { type: 'star5', left: '3.8%', top: '61%', size: 28, color: '#FFE033', delay: '-0.4s', dur: '3.8s' },
      { type: 'star5', left: '8.2%', top: '67%', size: 26, color: '#9B51E0', delay: '-1.9s', dur: '3.3s' },
      { type: 'sparkle', left: '13.5%', top: '76%', size: 22, color: '#FF4D94', delay: '-1.1s', dur: '3.1s' },
      // Right side
      { type: 'sparkle', right: '3.5%', top: '32%', size: 24, color: '#FFE033', delay: '-0.6s', dur: '3.4s' },
      { type: 'sparkle', right: '7.5%', top: '40%', size: 34, color: '#FF4D94', delay: '-1.7s', dur: '3.1s' },
      { type: 'sparkle', right: '3.2%', top: '51%', size: 24, color: '#1ED760', delay: '-2.4s', dur: '3.5s' },
      { type: 'star5', right: '6.5%', top: '62%', size: 30, color: '#FFE033', delay: '-0.9s', dur: '3.7s' },
      { type: 'sparkle', right: '13.2%', top: '74%', size: 22, color: '#9B51E0', delay: '-2.0s', dur: '3.2s' },
      // Subtle crisp white sparkles in upper sky
      { type: 'sparkle', left: '24%', top: '9%', size: 14, color: '#FFFFFF', delay: '-0.5s', dur: '2.8s' },
      { type: 'sparkle', left: '74%', top: '10%', size: 16, color: '#FFFFFF', delay: '-1.4s', dur: '3.0s' },
      { type: 'sparkle', left: '48%', top: '7%', size: 12, color: '#FFFFFF', delay: '-2.2s', dur: '3.3s' }
    ],
    []
  );

  const handleSkyTap = (e) => {
    if (e.target !== e.currentTarget) return;
    playStarChime();
    const id = Date.now() + Math.random();
    const x = e.clientX;
    const y = e.clientY;
    setBursts((prev) => [...prev.slice(-6), { id, x, y }]);
    setTimeout(() => {
      setBursts((prev) => prev.filter((item) => item.id !== id));
    }, 950);
  };

  return (
    <div className="starry-bg" onClick={handleSkyTap} aria-hidden="true">
      {/* Top-Left Crisp Vector Coral Ringed Planet */}
      <svg
        className="sky-vector sky-planet"
        viewBox="0 0 220 150"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Back half of ring */}
        <path
          d="M 28 112 C 12 102, 22 78, 72 60 C 122 42, 182 34, 198 44"
          stroke="#D94C2C"
          strokeWidth="16"
          strokeLinecap="round"
        />
        <path
          d="M 28 112 C 12 102, 22 78, 72 60 C 122 42, 182 34, 198 44"
          stroke="#FFA987"
          strokeWidth="10"
          strokeLinecap="round"
        />
        {/* Planet body */}
        <circle cx="110" cy="76" r="46" fill="#FF7C56" stroke="#D94C2C" strokeWidth="3.5" />
        {/* Crisp shadow crescent */}
        <path
          d="M 142 43 A 46 46 0 0 1 78 109 A 40 40 0 0 0 142 43 Z"
          fill="#F25E3D"
        />
        {/* Crisp specular highlight */}
        <ellipse
          cx="88"
          cy="56"
          rx="12"
          ry="6"
          transform="rotate(-32 88 56)"
          fill="#FFB89E"
        />
        <circle cx="77" cy="70" r="3.5" fill="#FFB89E" />
        {/* Front half of ring */}
        <path
          d="M 198 44 C 212 53, 198 78, 148 96 C 98 114, 42 121, 28 112"
          stroke="#D94C2C"
          strokeWidth="16"
          strokeLinecap="round"
        />
        <path
          d="M 198 44 C 212 53, 198 78, 148 96 C 98 114, 42 121, 28 112"
          stroke="#FFA987"
          strokeWidth="10"
          strokeLinecap="round"
        />
      </svg>

      {/* Top-Right Crisp Vector Smiling Crescent Moon */}
      <svg
        className="sky-vector sky-moon"
        viewBox="0 0 180 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M 102 22 C 142 30, 166 72, 152 114 C 138 154, 92 172, 52 154 C 38 148, 28 138, 22 128 C 46 132, 74 122, 90 98 C 106 74, 108 46, 102 22 Z"
          fill="#FFE047"
          stroke="#E5A200"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        {/* Crisp inner crescent highlight */}
        <path
          d="M 110 34 C 138 46, 152 80, 140 112 C 130 140, 100 156, 70 150 C 96 146, 120 128, 128 102 C 136 76, 128 50, 110 34 Z"
          fill="#FFC826"
        />
        {/* Cute crisp smiling face */}
        <ellipse cx="102" cy="96" rx="4.5" ry="6.5" fill="#4A3214" />
        <circle cx="100.5" cy="93.5" r="1.8" fill="#FFFFFF" />
        <ellipse cx="124" cy="100" rx="4.5" ry="6.5" fill="#4A3214" />
        <circle cx="122.5" cy="97.5" r="1.8" fill="#FFFFFF" />
        <circle cx="94" cy="105" r="4" fill="#FF9E7D" opacity="0.7" />
        <circle cx="131" cy="109" r="4" fill="#FF9E7D" opacity="0.7" />
        <path
          d="M 107 107 Q 112 114 118 109"
          stroke="#4A3214"
          strokeWidth="3.2"
          strokeLinecap="round"
          fill="none"
        />
      </svg>

      {/* Bottom-Left Crisp Vector Fluffy Cloud */}
      <svg
        className="sky-vector sky-cloud-left"
        viewBox="0 0 420 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMinYMax meet"
      >
        <path
          d="M -20 210 L -20 72 C 8 54, 48 52, 78 68 C 102 80, 118 102, 122 124 C 148 112, 184 118, 204 138 C 216 150, 224 166, 226 180 C 254 168, 290 174, 312 194 L 330 210 Z"
          fill="#FFFFFF"
        />
        <path
          d="M -20 210 L -20 116 C 14 102, 54 104, 82 122 C 98 132, 110 146, 114 162 C 142 152, 174 156, 196 174 C 218 168, 246 178, 262 198 L 274 210 Z"
          fill="#DFF3FF"
        />
      </svg>

      {/* Bottom-Right Crisp Vector Fluffy Cloud */}
      <svg
        className="sky-vector sky-cloud-right"
        viewBox="0 0 420 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMaxYMax meet"
      >
        <path
          d="M 440 210 L 440 66 C 408 48, 368 48, 338 68 C 314 84, 300 106, 296 128 C 270 116, 234 122, 214 142 C 202 154, 194 168, 192 182 C 164 170, 128 176, 106 196 L 88 210 Z"
          fill="#FFFFFF"
        />
        <path
          d="M 440 210 L 440 114 C 406 100, 366 102, 338 120 C 322 130, 310 144, 306 160 C 278 150, 246 154, 224 172 C 202 166, 174 176, 158 196 L 146 210 Z"
          fill="#DFF3FF"
        />
      </svg>

      {/* Crisp Vector Dopamine Stars & Sparkles */}
      {decoStars.map((sp, idx) => (
        <svg
          key={idx}
          className="sky-star-crisp"
          width={sp.size}
          height={sp.size}
          viewBox="0 0 32 32"
          style={{
            left: sp.left,
            right: sp.right,
            top: sp.top,
            '--delay': sp.delay,
            '--dur': sp.dur
          }}
        >
          {sp.type === 'star5' ? (
            <path
              d="M16 2.5 L19.8 10.6 L28.8 11.7 L22.2 17.9 L23.9 26.8 L16 22.4 L8.1 26.8 L9.8 17.9 L3.2 11.7 L12.2 10.6 Z"
              fill={sp.color}
              strokeLinejoin="round"
            />
          ) : (
            <path
              d="M16 1.5 Q18.4 13.6 30.5 16 Q18.4 18.4 16 30.5 Q13.6 18.4 1.5 16 Q13.6 13.6 16 1.5 Z"
              fill={sp.color}
            />
          )}
        </svg>
      ))}

      {bursts.map((b) => (
        <React.Fragment key={b.id}>
          <span className="tap-ripple" style={{ left: b.x, top: b.y }} />
          <span
            className="shooting-star"
            style={{ left: Math.max(10, b.x - 95), top: Math.max(10, b.y - 42) }}
          />
        </React.Fragment>
      ))}
    </div>
  );
}
