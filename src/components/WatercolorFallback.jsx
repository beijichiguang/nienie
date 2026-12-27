import React from 'react';

// Bright hand-painted watercolor-textured SVG fallbacks for items awaiting image-gen quota
export function WatercolorFallback({ id }) {
  const common = {
    width: '100%',
    height: '100%',
    viewBox: '0 0 220 220',
    xmlns: 'http://www.w3.org/2000/svg'
  };

  if (id === 'burj_khalifa') {
    return (
      <svg {...common}>
        <defs>
          <filter id="wc-burj" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.6" />
          </filter>
          <radialGradient id="sky-halo-burj" cx="50%" cy="46%" r="48%">
            <stop offset="0%" stopColor="#D6F4FF" />
            <stop offset="68%" stopColor="#F0FAFF" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="burj-glass" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#7AD6FF" />
            <stop offset="45%" stopColor="#C8F0FF" />
            <stop offset="72%" stopColor="#4BB3F5" />
            <stop offset="100%" stopColor="#2A8AD8" />
          </linearGradient>
          <linearGradient id="burj-wing" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#9CE2FF" />
            <stop offset="100%" stopColor="#45A8EB" />
          </linearGradient>
        </defs>
        <circle cx="110" cy="112" r="92" fill="url(#sky-halo-burj)" />
        {/* Bright sun & puffy watercolor clouds */}
        <circle cx="164" cy="48" r="16" fill="#FFE052" opacity="0.9" />
        <g fill="#FFFFFF" stroke="#B7E2F7" strokeWidth="1.6" opacity="0.95">
          <path d="M28 84 C20 84 18 74 26 71 C30 62 44 61 50 69 C58 68 64 76 60 84 Z" />
          <path d="M154 114 C146 114 144 104 152 101 C156 92 172 91 178 99 C186 98 192 106 188 114 Z" />
        </g>
        <ellipse cx="110" cy="196" rx="72" ry="9" fill="#BFE7FA" opacity="0.7" />
        <g filter="url(#wc-burj)">
          {/* Spire */}
          <line x1="110" y1="16" x2="110" y2="48" stroke="#3B7FB8" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="110" cy="16" r="3" fill="#FFD426" />
          {/* Iconic stepped Y-wing tiers of Burj Khalifa */}
          <rect x="103" y="46" width="14" height="148" rx="4" fill="url(#burj-glass)" stroke="#2A6294" strokeWidth="2" />
          <rect x="94" y="74" width="12" height="120" rx="3" fill="url(#burj-wing)" stroke="#2A6294" strokeWidth="2" />
          <rect x="114" y="84" width="12" height="110" rx="3" fill="url(#burj-wing)" stroke="#2A6294" strokeWidth="2" />
          <rect x="83" y="108" width="13" height="86" rx="3" fill="url(#burj-glass)" stroke="#2A6294" strokeWidth="2" />
          <rect x="124" y="118" width="13" height="76" rx="3" fill="url(#burj-glass)" stroke="#2A6294" strokeWidth="2" />
          <rect x="70" y="142" width="15" height="52" rx="3" fill="url(#burj-wing)" stroke="#2A6294" strokeWidth="2" />
          <rect x="135" y="148" width="15" height="46" rx="3" fill="url(#burj-wing)" stroke="#2A6294" strokeWidth="2" />
          <rect x="58" y="168" width="104" height="26" rx="5" fill="url(#burj-glass)" stroke="#2A6294" strokeWidth="2" />
          {/* Sparkling horizontal window bands */}
          {[62, 82, 102, 122, 142, 162, 180].map((y) => (
            <line
              key={y}
              x1={y > 165 ? 64 : y > 138 ? 76 : y > 105 ? 88 : 100}
              y1={y}
              x2={y > 165 ? 156 : y > 138 ? 144 : y > 105 ? 132 : 120}
              y2={y}
              stroke="#FFFFFF"
              strokeWidth="2"
              opacity="0.72"
            />
          ))}
          {/* Palm trees & reflecting pool at base */}
          <ellipse cx="110" cy="194" rx="56" ry="5" fill="#46C8FF" opacity="0.75" />
          <circle cx="52" cy="182" r="9" fill="#45D16A" stroke="#267D42" strokeWidth="1.8" />
          <circle cx="168" cy="182" r="9" fill="#45D16A" stroke="#267D42" strokeWidth="1.8" />
        </g>
      </svg>
    );
  }

  if (id === 'shanghai_tower') {
    return (
      <svg {...common}>
        <defs>
          <filter id="wc-sh" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.6" />
          </filter>
          <radialGradient id="sky-halo-sh" cx="50%" cy="48%" r="48%">
            <stop offset="0%" stopColor="#FFE9CC" />
            <stop offset="60%" stopColor="#E6F7FF" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="sh-body" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#72E5D8" />
            <stop offset="48%" stopColor="#3BBBF5" />
            <stop offset="100%" stopColor="#267ED4" />
          </linearGradient>
          <linearGradient id="sh-ribbon" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#E8FFFF" />
            <stop offset="100%" stopColor="#8DE8F5" />
          </linearGradient>
        </defs>
        <circle cx="110" cy="112" r="92" fill="url(#sky-halo-sh)" />
        <g fill="#FFFFFF" stroke="#B8E0F5" strokeWidth="1.6" opacity="0.95">
          <path d="M26 70 C18 70 16 60 24 57 C28 48 44 47 50 55 C58 54 64 62 60 70 Z" />
          <path d="M150 86 C142 86 140 76 148 73 C152 64 168 63 174 71 C182 70 188 78 184 86 Z" />
        </g>
        <ellipse cx="110" cy="196" rx="70" ry="9" fill="#BCE8F0" opacity="0.72" />
        <g filter="url(#wc-sh)">
          {/* Iconic twisting tapered glass body of Shanghai Tower */}
          <path
            d="M84 194 C78 148 80 86 95 26 C103 20 119 22 127 32 C140 84 144 144 138 194 Z"
            fill="url(#sh-body)"
            stroke="#1F598C"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Spiraling curved glass curtain ridge */}
          <path
            d="M84 192 C102 156 126 120 132 76 C135 54 130 38 122 28 C114 58 96 96 86 138 C80 160 80 178 84 192 Z"
            fill="url(#sh-ribbon)"
            opacity="0.82"
            stroke="#2B74A8"
            strokeWidth="1.8"
          />
          {/* Diagonal spiral floor lines */}
          <path d="M84 166 Q112 154 140 160" fill="none" stroke="#FFFFFF" strokeWidth="2.4" opacity="0.75" />
          <path d="M84 138 Q112 126 140 132" fill="none" stroke="#FFFFFF" strokeWidth="2.4" opacity="0.75" />
          <path d="M86 110 Q112 98 138 104" fill="none" stroke="#FFFFFF" strokeWidth="2.4" opacity="0.75" />
          <path d="M89 82 Q112 72 134 78" fill="none" stroke="#FFFFFF" strokeWidth="2.4" opacity="0.75" />
          <path d="M93 56 Q112 48 130 54" fill="none" stroke="#FFFFFF" strokeWidth="2.2" opacity="0.75" />
          {/* Slanted crown */}
          <path d="M95 26 Q111 16 127 32" fill="none" stroke="#FFE259" strokeWidth="4" strokeLinecap="round" />
          {/* Cute greenery base */}
          <circle cx="64" cy="184" r="11" fill="#4AD970" stroke="#267D42" strokeWidth="1.8" />
          <circle cx="156" cy="184" r="11" fill="#4AD970" stroke="#267D42" strokeWidth="1.8" />
        </g>
      </svg>
    );
  }

  if (id === 'empire_state') {
    return (
      <svg {...common}>
        <defs>
          <filter id="wc-esb" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.6" />
          </filter>
          <radialGradient id="sky-halo-esb" cx="50%" cy="48%" r="48%">
            <stop offset="0%" stopColor="#FFE7C2" />
            <stop offset="65%" stopColor="#FFF6E8" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="esb-stone" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#FFE6B8" />
            <stop offset="48%" stopColor="#F7C986" />
            <stop offset="100%" stopColor="#DE9D54" />
          </linearGradient>
          <linearGradient id="esb-cap" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#C9ECFF" />
            <stop offset="50%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#8CC6F2" />
          </linearGradient>
        </defs>
        <circle cx="110" cy="112" r="92" fill="url(#sky-halo-esb)" />
        <g fill="#FFFFFF" stroke="#F0D3AE" strokeWidth="1.6" opacity="0.95">
          <path d="M24 88 C16 88 14 78 22 75 C26 66 42 65 48 73 C56 72 62 80 58 88 Z" />
          <path d="M154 70 C146 70 144 60 152 57 C156 48 172 47 178 55 C186 54 192 62 188 70 Z" />
        </g>
        <ellipse cx="110" cy="196" rx="72" ry="9" fill="#EBD8C0" opacity="0.72" />
        <g filter="url(#wc-esb)">
          {/* Iconic needle antenna */}
          <line x1="110" y1="16" x2="110" y2="48" stroke="#6E8CA8" strokeWidth="3.8" strokeLinecap="round" />
          <circle cx="110" cy="17" r="4" fill="#FF597B" stroke="#FFFFFF" strokeWidth="1.5" />
          {/* Art Deco silver crown */}
          <path
            d="M97 64 L102 46 H118 L123 64 Z"
            fill="url(#esb-cap)"
            stroke="#59748F"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Upper tier */}
          <rect x="88" y="64" width="44" height="24" rx="3" fill="url(#esb-stone)" stroke="#8F5C2C" strokeWidth="2.2" />
          {/* Main tower shaft */}
          <rect x="78" y="86" width="64" height="108" rx="4" fill="url(#esb-stone)" stroke="#8F5C2C" strokeWidth="2.4" />
          {/* Stepped side wings */}
          <rect x="62" y="138" width="18" height="56" rx="3" fill="url(#esb-stone)" stroke="#8F5C2C" strokeWidth="2.2" />
          <rect x="140" y="138" width="18" height="56" rx="3" fill="url(#esb-stone)" stroke="#8F5C2C" strokeWidth="2.2" />
          <rect x="50" y="166" width="120" height="28" rx="4" fill="url(#esb-stone)" stroke="#8F5C2C" strokeWidth="2.4" />
          {/* Vertical Art Deco window ribs */}
          {[90, 100, 110, 120, 130].map((x) => (
            <line
              key={x}
              x1={x}
              y1="94"
              x2={x}
              y2="164"
              stroke="#FFF9E6"
              strokeWidth="3.2"
              strokeDasharray="6 5"
              strokeLinecap="round"
            />
          ))}
          {/* Warm glowing entrance */}
          <rect x="98" y="174" width="24" height="20" rx="6" fill="#FFE059" stroke="#8F5C2C" strokeWidth="2" />
        </g>
      </svg>
    );
  }

  if (id === 'petronas_towers') {
    return (
      <svg {...common}>
        <defs>
          <filter id="wc-pt" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.6" />
          </filter>
          <radialGradient id="sky-halo-pt" cx="50%" cy="48%" r="48%">
            <stop offset="0%" stopColor="#DFF8F2" />
            <stop offset="65%" stopColor="#EDF8FF" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="pt-silver" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#94E2FA" />
            <stop offset="45%" stopColor="#FFFFFF" />
            <stop offset="80%" stopColor="#6DC4F0" />
            <stop offset="100%" stopColor="#3E97D6" />
          </linearGradient>
        </defs>
        <circle cx="110" cy="112" r="92" fill="url(#sky-halo-pt)" />
        <g fill="#FFFFFF" stroke="#BEE3F5" strokeWidth="1.6" opacity="0.95">
          <path d="M84 48 C76 48 74 39 82 36 C86 28 102 27 108 35 C116 34 122 41 118 48 Z" />
        </g>
        <ellipse cx="110" cy="196" rx="76" ry="9" fill="#C2E6F2" opacity="0.72" />
        <g filter="url(#wc-pt)">
          {/* Famous Skybridge connecting both towers */}
          <rect x="86" y="116" width="48" height="11" rx="3" fill="#FFE052" stroke="#9C6B14" strokeWidth="2.2" />
          <line x1="94" y1="127" x2="110" y2="146" stroke="#3E7DB0" strokeWidth="3" strokeLinecap="round" />
          <line x1="126" y1="127" x2="110" y2="146" stroke="#3E7DB0" strokeWidth="3" strokeLinecap="round" />
          {/* Twin Towers */}
          {[70, 150].map((cx) => (
            <g key={cx}>
              <line x1={cx} y1="22" x2={cx} y2="52" stroke="#3A7AB0" strokeWidth="3.5" strokeLinecap="round" />
              <circle cx={cx} cy="22" r="3" fill="#FFD426" />
              <path
                d={`M${cx - 12} 68 L${cx} 48 L${cx + 12} 68 Z`}
                fill="url(#pt-silver)"
                stroke="#2C6899"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              <rect x={cx - 15} y="68" width="30" height="24" rx="4" fill="url(#pt-silver)" stroke="#2C6899" strokeWidth="2.2" />
              <rect x={cx - 19} y="90" width="38" height="32" rx="4" fill="url(#pt-silver)" stroke="#2C6899" strokeWidth="2.2" />
              <rect x={cx - 22} y="120" width="44" height="74" rx="5" fill="url(#pt-silver)" stroke="#2C6899" strokeWidth="2.3" />
              {[78, 100, 112, 132, 146, 160, 174].map((y) => (
                <line
                  key={y}
                  x1={cx - 14}
                  y1={y}
                  x2={cx + 14}
                  y2={y}
                  stroke="#FFFFFF"
                  strokeWidth="2.2"
                  opacity="0.82"
                />
              ))}
            </g>
          ))}
          {/* Green park bushes at bottom */}
          <circle cx="40" cy="186" r="10" fill="#46D66E" stroke="#247A40" strokeWidth="1.8" />
          <circle cx="110" cy="188" r="10" fill="#46D66E" stroke="#247A40" strokeWidth="1.8" />
          <circle cx="180" cy="186" r="10" fill="#46D66E" stroke="#247A40" strokeWidth="1.8" />
        </g>
      </svg>
    );
  }

  if (id === 'cat') {
    return (
      <svg {...common}>
        <defs>
          <filter id="wc-edge-cat" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.2" />
          </filter>
          <radialGradient id="cat-fur" cx="42%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#FFE19C" />
            <stop offset="55%" stopColor="#FFB85C" />
            <stop offset="100%" stopColor="#EB8B38" />
          </radialGradient>
          <radialGradient id="cat-belly" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#FFFDF5" />
            <stop offset="100%" stopColor="#FFEAC2" />
          </radialGradient>
        </defs>
        <ellipse cx="110" cy="188" rx="56" ry="9" fill="#E8DCCE" opacity="0.6" />
        <g filter="url(#wc-edge-cat)">
          {/* Curled tail */}
          <path
            d="M150 162 C184 158 190 124 170 112 C158 106 154 118 164 124 C172 130 170 146 150 148"
            fill="none"
            stroke="#F29C44"
            strokeWidth="15"
            strokeLinecap="round"
          />
          <path
            d="M150 162 C184 158 190 124 170 112"
            fill="none"
            stroke="#B86224"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* Body */}
          <ellipse cx="110" cy="144" rx="48" ry="42" fill="url(#cat-fur)" stroke="#9C5624" strokeWidth="2.6" />
          <ellipse cx="110" cy="150" rx="28" ry="26" fill="url(#cat-belly)" />
          {/* Cute paws */}
          <ellipse cx="88" cy="180" rx="14" ry="9" fill="#FFF7E2" stroke="#9C5624" strokeWidth="2.4" />
          <ellipse cx="132" cy="180" rx="14" ry="9" fill="#FFF7E2" stroke="#9C5624" strokeWidth="2.4" />
          {/* Ears */}
          <path d="M64 78 L58 34 L94 56 Z" fill="url(#cat-fur)" stroke="#9C5624" strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M156 78 L162 34 L126 56 Z" fill="url(#cat-fur)" stroke="#9C5624" strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M69 70 L66 46 L86 58 Z" fill="#FFA4B4" />
          <path d="M151 70 L154 46 L134 58 Z" fill="#FFA4B4" />
          {/* Head */}
          <ellipse cx="110" cy="86" rx="52" ry="42" fill="url(#cat-fur)" stroke="#9C5624" strokeWidth="2.6" />
          {/* Forehead stripes */}
          <path d="M110 47 V61" stroke="#C96B24" strokeWidth="4.5" strokeLinecap="round" opacity="0.8" />
          <path d="M98 50 L102 61" stroke="#C96B24" strokeWidth="3.8" strokeLinecap="round" opacity="0.75" />
          <path d="M122 50 L118 61" stroke="#C96B24" strokeWidth="3.8" strokeLinecap="round" opacity="0.75" />
          {/* Bright collar & bell */}
          <path d="M78 121 Q110 132 142 121" fill="none" stroke="#FF5B8A" strokeWidth="7" strokeLinecap="round" />
          <circle cx="110" cy="130" r="8" fill="#FFE047" stroke="#B87A14" strokeWidth="2.2" />
          {/* Cute face */}
          <circle cx="91" cy="86" r="5.5" fill="#3D291E" />
          <circle cx="129" cy="86" r="5.5" fill="#3D291E" />
          <circle cx="89" cy="84" r="2" fill="#FFFFFF" />
          <circle cx="127" cy="84" r="2" fill="#FFFFFF" />
          <ellipse cx="78" cy="96" rx="7" ry="4.2" fill="#FF8AA0" opacity="0.72" />
          <ellipse cx="142" cy="96" rx="7" ry="4.2" fill="#FF8AA0" opacity="0.72" />
          {/* Pink nose & smile */}
          <path d="M105 93 H115 L110 99 Z" fill="#FF6E8A" />
          <path d="M100 103 Q105 109 110 103 Q115 109 120 103" fill="none" stroke="#593726" strokeWidth="2.4" strokeLinecap="round" />
          {/* Whiskers */}
          <path d="M54 88 L72 91 M52 98 L72 97" stroke="#7A4929" strokeWidth="2" strokeLinecap="round" />
          <path d="M166 88 L148 91 M168 98 L148 97" stroke="#7A4929" strokeWidth="2" strokeLinecap="round" />
        </g>
      </svg>
    );
  }

  if (id === 'tree') {
    return (
      <svg {...common}>
        <defs>
          <filter id="wc-edge-tree" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.5" />
          </filter>
          <radialGradient id="tree-canopy-main" cx="38%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#A9EB6A" />
            <stop offset="50%" stopColor="#48C964" />
            <stop offset="100%" stopColor="#26944B" />
          </radialGradient>
          <radialGradient id="tree-canopy-light" cx="40%" cy="32%" r="65%">
            <stop offset="0%" stopColor="#C9F77E" />
            <stop offset="65%" stopColor="#62D46E" />
            <stop offset="100%" stopColor="#32A854" />
          </radialGradient>
          <linearGradient id="tree-trunk" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#C4824E" />
            <stop offset="55%" stopColor="#9C6034" />
            <stop offset="100%" stopColor="#7A4724" />
          </linearGradient>
        </defs>
        {/* Grass shadow */}
        <ellipse cx="110" cy="188" rx="64" ry="11" fill="#BCEBB4" opacity="0.78" />
        <g filter="url(#wc-edge-tree)">
          {/* Trunk & roots */}
          <path
            d="M96 116 L90 184 C98 188 122 188 130 184 L124 116 Z"
            fill="url(#tree-trunk)"
            stroke="#6B3D1E"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path d="M106 130 V168" stroke="#E0A572" strokeWidth="3" strokeLinecap="round" opacity="0.55" />
          {/* Lush layered watercolor foliage */}
          <circle cx="72" cy="100" r="38" fill="url(#tree-canopy-main)" stroke="#26733E" strokeWidth="2.4" />
          <circle cx="148" cy="100" r="38" fill="url(#tree-canopy-main)" stroke="#26733E" strokeWidth="2.4" />
          <circle cx="110" cy="66" r="46" fill="url(#tree-canopy-light)" stroke="#26733E" strokeWidth="2.4" />
          <circle cx="110" cy="104" r="42" fill="url(#tree-canopy-main)" />
          {/* Sunny bright watercolor apples / blossoms on tree */}
          <circle cx="82" cy="86" r="8" fill="#FF6B78" stroke="#B33442" strokeWidth="1.8" />
          <circle cx="136" cy="96" r="8" fill="#FF6B78" stroke="#B33442" strokeWidth="1.8" />
          <circle cx="116" cy="58" r="7.5" fill="#FFE052" stroke="#C78A18" strokeWidth="1.6" />
          <circle cx="80" cy="83.5" r="2.2" fill="#FFFFFF" opacity="0.75" />
          <circle cx="134" cy="93.5" r="2.2" fill="#FFFFFF" opacity="0.75" />
        </g>
      </svg>
    );
  }

  if (id === 'apple') {
    return (
      <svg {...common}>
        <defs>
          <filter id="wc-edge-apple" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.6" />
          </filter>
          <radialGradient id="apple-wash" cx="38%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#FF9B6A" />
            <stop offset="35%" stopColor="#F9534B" />
            <stop offset="78%" stopColor="#DE2E32" />
            <stop offset="100%" stopColor="#B81F28" />
          </radialGradient>
          <radialGradient id="apple-bloom" cx="65%" cy="62%" r="48%">
            <stop offset="0%" stopColor="#FFE17D" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#FF6B5B" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="leaf-wash" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#A6E263" />
            <stop offset="55%" stopColor="#5EC15B" />
            <stop offset="100%" stopColor="#3B8F47" />
          </linearGradient>
        </defs>
        <ellipse cx="110" cy="186" rx="48" ry="8" fill="#E8D8CE" opacity="0.55" />
        <g filter="url(#wc-edge-apple)">
          {/* Stem */}
          <path d="M110 72 C110 52 115 41 124 35" fill="none" stroke="#85583B" strokeWidth="6.5" strokeLinecap="round" />
          {/* Bright Watercolor Leaf */}
          <path
            d="M115 56 C134 36 164 40 162 59 C144 72 126 68 115 56 Z"
            fill="url(#leaf-wash)"
            stroke="#3C7542"
            strokeWidth="2.4"
          />
          <path d="M120 56 Q139 51 154 55" fill="none" stroke="#DDF7B2" strokeWidth="2" strokeLinecap="round" opacity="0.85" />
          {/* Apple Body */}
          <path
            d="M110 74 C88 57 48 69 48 114 C48 160 80 185 103 181 C108 180 112 180 117 181 C140 185 172 160 172 114 C172 69 132 57 110 74 Z"
            fill="url(#apple-wash)"
            stroke="#9B3230"
            strokeWidth="2.6"
          />
          <path
            d="M110 74 C88 57 48 69 48 114 C48 160 80 185 103 181 C108 180 112 180 117 181 C140 185 172 160 172 114 C172 69 132 57 110 74 Z"
            fill="url(#apple-bloom)"
          />
          {/* Watercolor dimple */}
          <path d="M97 76 Q110 86 123 76" fill="none" stroke="#9E2B2A" strokeWidth="2.4" strokeLinecap="round" opacity="0.65" />
          {/* Crisp white watercolor highlights */}
          <ellipse cx="77" cy="102" rx="11" ry="22" transform="rotate(-18 77 102)" fill="#FFFFFF" opacity="0.58" />
          <circle cx="71" cy="130" r="4.5" fill="#FFFFFF" opacity="0.65" />
          <ellipse cx="144" cy="116" rx="6" ry="14" transform="rotate(14 144 116)" fill="#FFCE9E" opacity="0.32" />
        </g>
      </svg>
    );
  }

  if (id === 'cactus') {
    return (
      <svg {...common}>
        <defs>
          <filter id="wc-edge-cactus" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="3" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.4" />
          </filter>
          <linearGradient id="cactus-green" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#9FE473" />
            <stop offset="48%" stopColor="#5AC469" />
            <stop offset="100%" stopColor="#359452" />
          </linearGradient>
          <linearGradient id="pot-terra" x1="0" y1="0" x2="1" y2="0.8">
            <stop offset="0%" stopColor="#FFA976" />
            <stop offset="55%" stopColor="#EB7F52" />
            <stop offset="100%" stopColor="#C95E38" />
          </linearGradient>
          <radialGradient id="flower-pink" cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#FFC2D1" />
            <stop offset="55%" stopColor="#FF7194" />
            <stop offset="100%" stopColor="#E64A72" />
          </radialGradient>
        </defs>
        <ellipse cx="110" cy="190" rx="52" ry="8" fill="#E3DDD5" opacity="0.6" />
        <g filter="url(#wc-edge-cactus)">
          {/* Left & Right arms */}
          <path
            d="M90 112 H66 C56 112 56 102 56 84 C56 71 74 71 74 84 V94 H90"
            fill="url(#cactus-green)"
            stroke="#346B43"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M130 102 H154 C164 102 164 92 164 74 C164 61 146 61 146 74 V84 H130"
            fill="url(#cactus-green)"
            stroke="#346B43"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Main cactus body */}
          <rect
            x="84"
            y="50"
            width="52"
            height="92"
            rx="26"
            fill="url(#cactus-green)"
            stroke="#346B43"
            strokeWidth="2.6"
          />
          {/* Vertical watercolor ridges */}
          <path d="M100 58 V136" stroke="#C5F29E" strokeWidth="2.4" strokeLinecap="round" opacity="0.65" />
          <path d="M120 58 V136" stroke="#2F7E46" strokeWidth="2" strokeLinecap="round" opacity="0.35" />
          {/* Little flower on top */}
          <g transform="translate(110 46)">
            <circle cx="-10" cy="0" r="9" fill="url(#flower-pink)" stroke="#B03A5A" strokeWidth="1.8" />
            <circle cx="10" cy="0" r="9" fill="url(#flower-pink)" stroke="#B03A5A" strokeWidth="1.8" />
            <circle cx="0" cy="-9" r="9" fill="url(#flower-pink)" stroke="#B03A5A" strokeWidth="1.8" />
            <circle cx="0" cy="7" r="8" fill="url(#flower-pink)" stroke="#B03A5A" strokeWidth="1.8" />
            <circle cx="0" cy="-1" r="6" fill="#FFE05D" stroke="#C78A24" strokeWidth="1.5" />
          </g>
          {/* Cute smiling face & rosy cheeks */}
          <circle cx="101" cy="92" r="3.4" fill="#3B2B23" />
          <circle cx="119" cy="92" r="3.4" fill="#3B2B23" />
          <circle cx="100" cy="90.8" r="1.1" fill="#FFFFFF" />
          <circle cx="118" cy="90.8" r="1.1" fill="#FFFFFF" />
          <ellipse cx="94" cy="99" rx="5.5" ry="3.4" fill="#FF8C94" opacity="0.7" />
          <ellipse cx="126" cy="99" rx="5.5" ry="3.4" fill="#FF8C94" opacity="0.7" />
          <path d="M104 101 Q110 107 116 101" fill="none" stroke="#3B2B23" strokeWidth="2.4" strokeLinecap="round" />
          {/* Terracotta pot */}
          <path
            d="M72 142 H148 L138 186 H82 Z"
            fill="url(#pot-terra)"
            stroke="#8C482C"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <rect
            x="64"
            y="130"
            width="92"
            height="18"
            rx="8"
            fill="url(#pot-terra)"
            stroke="#8C482C"
            strokeWidth="2.5"
          />
          <path d="M74 136 H112" stroke="#FFD6B8" strokeWidth="3" strokeLinecap="round" opacity="0.65" />
        </g>
      </svg>
    );
  }

  // Clover (四叶草)
  return (
    <svg {...common}>
      <defs>
        <filter id="wc-edge-clover" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="3" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.4" />
        </filter>
        <radialGradient id="clover-leaf" cx="35%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#B8F070" />
          <stop offset="48%" stopColor="#5CCB65" />
          <stop offset="100%" stopColor="#2F994D" />
        </radialGradient>
      </defs>
      <ellipse cx="114" cy="190" rx="44" ry="7" fill="#DCEAE0" opacity="0.6" />
      <g filter="url(#wc-edge-clover)">
        {/* Curved lively stem */}
        <path
          d="M110 106 C108 142 114 166 132 186"
          fill="none"
          stroke="#48A85A"
          strokeWidth="7.5"
          strokeLinecap="round"
        />
        <path
          d="M109 108 C108 140 113 163 128 181"
          fill="none"
          stroke="#B2EB84"
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.7"
        />
        {/* Four bright heart-shaped watercolor leaves */}
        {[0, 90, 180, 270].map((deg) => (
          <g key={deg} transform={`rotate(${deg} 110 102)`}>
            <path
              d="M110 102 C92 78 68 58 84 40 C96 28 108 42 110 52 C112 42 124 28 136 40 C152 58 128 78 110 102 Z"
              fill="url(#clover-leaf)"
              stroke="#2E6F3F"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path d="M110 92 L110 58" stroke="#D9FA9E" strokeWidth="2.2" strokeLinecap="round" opacity="0.75" />
          </g>
        ))}
        {/* Luminous center & tiny dewdrop */}
        <circle cx="110" cy="102" r="8" fill="#E6FAA8" stroke="#3F874F" strokeWidth="2" />
        <circle cx="88" cy="60" r="4" fill="#FFFFFF" opacity="0.75" />
        <circle cx="144" cy="96" r="3.2" fill="#FFFFFF" opacity="0.7" />
      </g>
    </svg>
  );
}
