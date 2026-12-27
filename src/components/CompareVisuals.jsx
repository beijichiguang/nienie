import React from 'react';
import { WatercolorFallback } from './WatercolorFallback';

// 1. Real object picture helper (used for Size & Height questions)
export function ObjectArt({ obj }) {
  if (obj.image) {
    return <img src={obj.image} alt={obj.label} className="compare-pic-img" />;
  }
  return <WatercolorFallback id={obj.id} />;
}

// 2. Color recognition items (balloon / star / car / flower / candy)
export function ColorShapeVisual({ shape, colorHex, darkHex }) {
  const common = {
    width: '86%',
    height: '86%',
    viewBox: '0 0 160 160',
    xmlns: 'http://www.w3.org/2000/svg'
  };

  if (shape === 'balloon') {
    return (
      <svg {...common}>
        <path
          d="M80 116 C78 132 88 138 80 152"
          fill="none"
          stroke="#9BAEC2"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M75 113 L85 113 L80 120 Z"
          fill={colorHex}
          stroke={darkHex}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <ellipse
          cx="80"
          cy="64"
          rx="44"
          ry="52"
          fill={colorHex}
          stroke={darkHex}
          strokeWidth="3.5"
        />
        <ellipse
          cx="62"
          cy="44"
          rx="10"
          ry="19"
          transform="rotate(-18 62 44)"
          fill="#FFFFFF"
          opacity="0.55"
        />
        <circle cx="56" cy="68" r="4" fill="#FFFFFF" opacity="0.6" />
      </svg>
    );
  }

  if (shape === 'star') {
    return (
      <svg {...common}>
        <path
          d="M80 14 L98 54 L142 59 L109 89 L118 133 L80 111 L42 133 L51 89 L18 59 L62 54 Z"
          fill={colorHex}
          stroke={darkHex}
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <circle cx="67" cy="76" r="4.2" fill="#2A2420" />
        <circle cx="93" cy="76" r="4.2" fill="#2A2420" />
        <path
          d="M73 88 Q80 95 87 88"
          fill="none"
          stroke="#2A2420"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M70 42 L80 28 L85 45"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.55"
        />
      </svg>
    );
  }

  if (shape === 'flower') {
    return (
      <svg {...common}>
        <path d="M80 94 V146" stroke="#39B85B" strokeWidth="7" strokeLinecap="round" />
        <path
          d="M80 124 C60 116 54 128 62 136 C72 140 78 132 80 128 Z"
          fill="#5CD674"
          stroke="#268542"
          strokeWidth="2.5"
        />
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <ellipse
            key={deg}
            cx="80"
            cy="40"
            rx="18"
            ry="24"
            fill={colorHex}
            stroke={darkHex}
            strokeWidth="3"
            transform={`rotate(${deg} 80 68)`}
          />
        ))}
        <circle cx="80" cy="68" r="18" fill="#FFE659" stroke="#C98A14" strokeWidth="3" />
        <circle cx="74" cy="66" r="2.6" fill="#5E3A12" />
        <circle cx="86" cy="66" r="2.6" fill="#5E3A12" />
        <path
          d="M76 73 Q80 77 84 73"
          fill="none"
          stroke="#5E3A12"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // Cute toy car
  return (
    <svg {...common}>
      <path
        d="M42 84 C48 56 62 48 84 48 C106 48 120 56 126 84 Z"
        fill={colorHex}
        stroke={darkHex}
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path d="M52 80 C56 62 66 56 80 56 V80 Z" fill="#E8F9FF" stroke={darkHex} strokeWidth="2.6" />
      <path d="M86 56 C100 56 110 62 115 80 H86 Z" fill="#E8F9FF" stroke={darkHex} strokeWidth="2.6" />
      <rect
        x="18"
        y="78"
        width="124"
        height="40"
        rx="18"
        fill={colorHex}
        stroke={darkHex}
        strokeWidth="3.5"
      />
      <circle cx="130" cy="96" r="6" fill="#FFF07A" stroke={darkHex} strokeWidth="2.2" />
      <circle cx="48" cy="118" r="14" fill="#4E5E6E" stroke="#2D3945" strokeWidth="3.5" />
      <circle cx="48" cy="118" r="5.5" fill="#FFFFFF" />
      <circle cx="114" cy="118" r="14" fill="#4E5E6E" stroke="#2D3945" strokeWidth="3.5" />
      <circle cx="114" cy="118" r="5.5" fill="#FFFFFF" />
    </svg>
  );
}

// 3. Thickness visual (colored crayon / tree trunk / pipe with crystal-clear width differences)
export function ThicknessVisual({ kind, widthPx, colorHex, darkHex }) {
  const cx = 80;
  const half = widthPx / 2;

  if (kind === 'crayon') {
    const tipHeight = Math.max(18, Math.min(34, widthPx * 0.65));
    return (
      <svg width="90%" height="90%" viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
        {/* Pencil tip */}
        <path
          d={`M${cx - half} ${34 + tipHeight} L${cx} 18 L${cx + half} ${34 + tipHeight} Z`}
          fill="#FFE4BA"
          stroke="#9E6E3B"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d={`M${cx - half * 0.42} ${26 + tipHeight * 0.45} L${cx} 18 L${cx + half * 0.42} ${26 + tipHeight * 0.45} Z`}
          fill={colorHex}
        />
        {/* Body */}
        <rect
          x={cx - half}
          y={34 + tipHeight}
          width={widthPx}
          height={108 - tipHeight}
          rx={Math.min(10, half)}
          fill={colorHex}
          stroke={darkHex}
          strokeWidth="2.8"
        />
        {/* White stripe */}
        {widthPx >= 14 && (
          <>
            <rect
              x={cx - half + 2}
              y="72"
              width={widthPx - 4}
              height="14"
              fill="#FFFFFF"
              opacity="0.72"
            />
            <rect
              x={cx - half + 2}
              y="112"
              width={widthPx - 4}
              height="10"
              fill="#FFFFFF"
              opacity="0.5"
            />
          </>
        )}
      </svg>
    );
  }

  // Tree trunk / log with foliage cap
  return (
    <svg width="90%" height="90%" viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="80" cy="144" rx={Math.max(22, half + 16)} ry="8" fill="#BCEBB4" opacity="0.85" />
      <rect
        x={cx - half}
        y="34"
        width={widthPx}
        height="110"
        rx={Math.min(10, half)}
        fill="#C97B42"
        stroke="#73411C"
        strokeWidth="2.8"
      />
      {widthPx >= 16 && (
        <line
          x1={cx - half * 0.25}
          y1="48"
          x2={cx - half * 0.25}
          y2="130"
          stroke="#F0B584"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.65"
        />
      )}
      <ellipse
        cx="80"
        cy="34"
        rx={Math.max(24, half + 18)}
        ry="18"
        fill="#4AD66D"
        stroke="#228540"
        strokeWidth="2.8"
      />
    </svg>
  );
}

// 4. Straight vs Curved line visual (colorful storybook paths with start & end stars!)
export function LineVisual({ isCurved, variant, colorHex }) {
  const straightPaths = [
    { d: 'M24 80 L136 80', s: [24, 80], e: [136, 80] },
    { d: 'M28 118 L132 42', s: [28, 118], e: [132, 42] },
    { d: 'M28 44 L132 116', s: [28, 44], e: [132, 116] },
    { d: 'M80 22 L80 138', s: [80, 22], e: [80, 138] }
  ];

  const curvedPaths = [
    { d: 'M22 86 Q50 24 80 80 T138 76', s: [22, 86], e: [138, 76] },
    { d: 'M24 114 Q80 14 136 114', s: [24, 114], e: [136, 114] },
    { d: 'M24 46 C42 132 118 28 136 114', s: [24, 46], e: [136, 114] },
    { d: 'M24 78 Q46 134 80 78 T136 78', s: [24, 78], e: [136, 78] }
  ];

  const list = isCurved ? curvedPaths : straightPaths;
  const item = list[variant % list.length];

  return (
    <svg width="92%" height="92%" viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
      {/* Subtle white backing for crispness */}
      <path
        d={item.d}
        fill="none"
        stroke={colorHex}
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={item.d}
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="3"
        strokeDasharray="6 10"
        strokeLinecap="round"
        opacity="0.7"
      />
      <circle cx={item.s[0]} cy={item.s[1]} r="9" fill="#FFE03B" stroke="#FFFFFF" strokeWidth="3" />
      <circle cx={item.e[0]} cy={item.e[1]} r="9" fill="#FF5D9E" stroke="#FFFFFF" strokeWidth="3" />
    </svg>
  );
}

// 5. Geometric shape recognition visual (8 unmistakable kid-friendly shapes with cute faces)
export function ShapeVisual({ shapeId, colorHex, darkHex }) {
  const common = {
    width: '88%',
    height: '88%',
    viewBox: '0 0 160 160',
    xmlns: 'http://www.w3.org/2000/svg'
  };

  const renderFace = (cy = 82) => (
    <>
      <circle cx="67" cy={cy - 4} r="4.2" fill="#2A2420" />
      <circle cx="93" cy={cy - 4} r="4.2" fill="#2A2420" />
      <circle cx="65.6" cy={cy - 5.4} r="1.4" fill="#FFFFFF" />
      <circle cx="91.6" cy={cy - 5.4} r="1.4" fill="#FFFFFF" />
      <path
        d={`M73 ${cy + 6} Q80 ${cy + 13} 87 ${cy + 6}`}
        fill="none"
        stroke="#2A2420"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </>
  );

  if (shapeId === 'circle') {
    return (
      <svg {...common}>
        <circle cx="80" cy="80" r="54" fill={colorHex} stroke={darkHex} strokeWidth="4.5" />
        <ellipse
          cx="58"
          cy="52"
          rx="12"
          ry="7"
          transform="rotate(-32 58 52)"
          fill="#FFFFFF"
          opacity="0.5"
        />
        {renderFace(82)}
      </svg>
    );
  }

  if (shapeId === 'square') {
    return (
      <svg {...common}>
        <rect
          x="30"
          y="30"
          width="100"
          height="100"
          rx="8"
          fill={colorHex}
          stroke={darkHex}
          strokeWidth="4.5"
        />
        <rect x="42" y="40" width="26" height="9" rx="4.5" fill="#FFFFFF" opacity="0.45" />
        {renderFace(82)}
      </svg>
    );
  }

  if (shapeId === 'rectangle') {
    return (
      <svg {...common}>
        <rect
          x="14"
          y="46"
          width="132"
          height="68"
          rx="8"
          fill={colorHex}
          stroke={darkHex}
          strokeWidth="4.5"
        />
        <rect x="26" y="55" width="36" height="8" rx="4" fill="#FFFFFF" opacity="0.45" />
        {renderFace(82)}
      </svg>
    );
  }

  if (shapeId === 'triangle') {
    return (
      <svg {...common}>
        <path
          d="M80 22 L140 132 L20 132 Z"
          fill={colorHex}
          stroke={darkHex}
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
        <path
          d="M72 48 L56 78"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="5"
          strokeLinecap="round"
          opacity="0.45"
        />
        {renderFace(98)}
      </svg>
    );
  }

  if (shapeId === 'star') {
    return (
      <svg {...common}>
        <path
          d="M80 14 L98 54 L142 59 L109 89 L118 133 L80 111 L42 133 L51 89 L18 59 L62 54 Z"
          fill={colorHex}
          stroke={darkHex}
          strokeWidth="4.2"
          strokeLinejoin="round"
        />
        <path
          d="M70 42 L80 28 L85 45"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.5"
        />
        {renderFace(82)}
      </svg>
    );
  }

  if (shapeId === 'heart') {
    return (
      <svg {...common}>
        <path
          d="M80 138 C80 138 22 102 22 60 C22 38 39 24 58 24 C70 24 76 31 80 39 C84 31 90 24 102 24 C121 24 138 38 138 60 C138 102 80 138 80 138 Z"
          fill={colorHex}
          stroke={darkHex}
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
        <ellipse
          cx="48"
          cy="48"
          rx="10"
          ry="6"
          transform="rotate(-35 48 48)"
          fill="#FFFFFF"
          opacity="0.5"
        />
        {renderFace(78)}
      </svg>
    );
  }

  if (shapeId === 'oval') {
    return (
      <svg {...common}>
        <ellipse
          cx="80"
          cy="80"
          rx="64"
          ry="38"
          fill={colorHex}
          stroke={darkHex}
          strokeWidth="4.5"
        />
        <ellipse
          cx="52"
          cy="60"
          rx="14"
          ry="6"
          transform="rotate(-18 52 60)"
          fill="#FFFFFF"
          opacity="0.48"
        />
        {renderFace(82)}
      </svg>
    );
  }

  // Diamond / rhombus
  return (
    <svg {...common}>
      <path
        d="M80 16 L138 80 L80 144 L22 80 Z"
        fill={colorHex}
        stroke={darkHex}
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      <path
        d="M72 38 L50 62"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="5"
        strokeLinecap="round"
        opacity="0.48"
      />
      {renderFace(82)}
    </svg>
  );
}

