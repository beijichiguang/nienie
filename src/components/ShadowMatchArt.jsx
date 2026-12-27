import React from 'react';

export const SHADOW_ITEMS = [
  // 小动物 (6)
  { id: 'elephant', name: '大象', category: 'animal', bg: '#E6F4FF' },
  { id: 'giraffe', name: '长颈鹿', category: 'animal', bg: '#FFF5D6' },
  { id: 'rabbit', name: '小兔子', category: 'animal', bg: '#FFE8F2' },
  { id: 'dino', name: '小恐龙', category: 'animal', bg: '#E2FCEB' },
  { id: 'butterfly', name: '花蝴蝶', category: 'animal', bg: '#F2E8FF' },
  { id: 'turtle', name: '小乌龟', category: 'animal', bg: '#E0FBF5' },
  // 交通工具 (4)
  { id: 'airplane', name: '大飞机', category: 'vehicle', bg: '#E4F3FF' },
  { id: 'rocket', name: '小火箭', category: 'vehicle', bg: '#FFEBE3' },
  { id: 'train', name: '小火车', category: 'vehicle', bg: '#FFF0D9' },
  { id: 'sailboat', name: '小帆船', category: 'vehicle', bg: '#E3F8FF' },
  // 生活物品 (2)
  { id: 'apple', name: '大苹果', category: 'daily', bg: '#FFE6EA' },
  { id: 'umbrella', name: '小雨伞', category: 'daily', bg: '#EFE8FF' }
];

export function ShadowMatchArt({ id, silhouette = false }) {
  const cls = `shadow-art-svg ${silhouette ? 'is-silhouette' : ''}`;

  switch (id) {
    case 'elephant':
      return (
        <svg className={cls} viewBox="0 0 160 140" fill="none">
          {/* Tail */}
          <path d="M26 78 Q12 86 16 102" stroke="#5DA9E9" strokeWidth="6" strokeLinecap="round" />
          <ellipse cx="17" cy="105" rx="5" ry="7" fill="#3B82C4" />
          {/* Legs */}
          <rect x="38" y="88" width="18" height="36" rx="8" fill="#5DA9E9" />
          <rect x="64" y="92" width="17" height="32" rx="8" fill="#4692D4" />
          <rect x="86" y="88" width="18" height="36" rx="8" fill="#5DA9E9" />
          {/* Body */}
          <ellipse cx="70" cy="76" rx="44" ry="32" fill="#6BB6F5" />
          {/* Head */}
          <circle cx="106" cy="56" r="24" fill="#6BB6F5" />
          {/* Big Ear */}
          <path d="M90 36 C68 32, 62 66, 82 76 C94 82, 102 68, 98 52 Z" fill="#88C8FA" />
          <path d="M88 44 C75 43, 72 62, 83 68 C90 71, 94 63, 92 53 Z" fill="#FFA6C9" />
          {/* Long Curved Trunk */}
          <path
            d="M124 58 C142 62, 146 84, 138 98 C134 106, 124 108, 122 100 C121 95, 128 94, 130 96"
            stroke="#6BB6F5"
            strokeWidth="14"
            strokeLinecap="round"
            fill="none"
          />
          {/* Tusk */}
          <path d="M118 70 Q128 76 132 70" stroke="#FFFDF5" strokeWidth="5" strokeLinecap="round" />
          {/* Eye & Cheek */}
          <circle cx="114" cy="52" r="4" fill="#1D2D44" />
          <circle cx="115.5" cy="50.5" r="1.4" fill="#FFFFFF" />
          <circle cx="107" cy="60" r="4" fill="#FF92B2" opacity="0.65" />
        </svg>
      );

    case 'giraffe':
      return (
        <svg className={cls} viewBox="0 0 160 140" fill="none">
          {/* Tail */}
          <path d="M48 84 Q34 92 36 106" stroke="#FFBC2C" strokeWidth="4.5" strokeLinecap="round" />
          <ellipse cx="36" cy="108" rx="4.5" ry="6" fill="#C96B16" />
          {/* Tall Legs */}
          <rect x="52" y="88" width="9" height="40" rx="4.5" fill="#FFBC2C" />
          <rect x="66" y="92" width="9" height="36" rx="4.5" fill="#E89D1A" />
          <rect x="86" y="88" width="9" height="40" rx="4.5" fill="#FFBC2C" />
          <rect x="98" y="92" width="9" height="36" rx="4.5" fill="#E89D1A" />
          {/* Hooves */}
          <rect x="52" y="122" width="9" height="6" rx="2" fill="#8A440E" />
          <rect x="86" y="122" width="9" height="6" rx="2" fill="#8A440E" />
          {/* Body */}
          <ellipse cx="78" cy="84" rx="30" ry="18" fill="#FFD046" />
          {/* Super Long Neck */}
          <path d="M90 78 L98 28 L112 30 L104 82 Z" fill="#FFD046" />
          {/* Little Horns */}
          <line x1="99" y1="22" x2="96" y2="11" stroke="#C96B16" strokeWidth="4" strokeLinecap="round" />
          <circle cx="96" cy="10" r="4.5" fill="#C96B16" />
          <line x1="109" y1="22" x2="113" y2="11" stroke="#C96B16" strokeWidth="4" strokeLinecap="round" />
          <circle cx="113" cy="10" r="4.5" fill="#C96B16" />
          {/* Ears */}
          <ellipse cx="90" cy="24" rx="8" ry="4" transform="rotate(-25 90 24)" fill="#FFBC2C" />
          {/* Head & Snout */}
          <ellipse cx="112" cy="29" rx="18" ry="12" fill="#FFD046" />
          <ellipse cx="124" cy="31" rx="8" ry="7" fill="#FFE699" />
          {/* Spots */}
          <circle cx="66" cy="82" r="5" fill="#D97218" />
          <circle cx="82" cy="78" r="6" fill="#D97218" />
          <circle cx="76" cy="91" r="4" fill="#D97218" />
          <circle cx="100" cy="54" r="4.5" fill="#D97218" />
          <circle cx="104" cy="42" r="3.5" fill="#D97218" />
          <circle cx="98" cy="68" r="4" fill="#D97218" />
          {/* Eye */}
          <circle cx="112" cy="26" r="3.2" fill="#1D2D44" />
          <circle cx="113" cy="25" r="1.2" fill="#FFFFFF" />
        </svg>
      );

    case 'rabbit':
      return (
        <svg className={cls} viewBox="0 0 160 140" fill="none">
          {/* Two Long Upright Ears */}
          <ellipse cx="64" cy="34" rx="11" ry="28" transform="rotate(-12 64 34)" fill="#FF9EC7" />
          <ellipse cx="65" cy="36" rx="5.5" ry="19" transform="rotate(-12 65 36)" fill="#FFD3E6" />
          <ellipse cx="96" cy="34" rx="11" ry="28" transform="rotate(12 96 34)" fill="#FF9EC7" />
          <ellipse cx="95" cy="36" rx="5.5" ry="19" transform="rotate(12 95 36)" fill="#FFD3E6" />
          {/* Fluffy Round Tail */}
          <circle cx="44" cy="104" r="13" fill="#FFF2F8" />
          {/* Body */}
          <ellipse cx="80" cy="96" rx="32" ry="30" fill="#FFB3D4" />
          <ellipse cx="80" cy="100" rx="18" ry="19" fill="#FFF2F8" />
          {/* Feet */}
          <ellipse cx="62" cy="122" rx="14" ry="8" fill="#FF8BBF" />
          <ellipse cx="98" cy="122" rx="14" ry="8" fill="#FF8BBF" />
          {/* Head */}
          <circle cx="80" cy="66" r="26" fill="#FFB3D4" />
          {/* Cute Face */}
          <circle cx="70" cy="63" r="4" fill="#1D2D44" />
          <circle cx="71.3" cy="61.5" r="1.4" fill="#FFFFFF" />
          <circle cx="90" cy="63" r="4" fill="#1D2D44" />
          <circle cx="91.3" cy="61.5" r="1.4" fill="#FFFFFF" />
          <ellipse cx="80" cy="70" rx="4.5" ry="3.2" fill="#FF5493" />
          <path d="M74 75 Q80 80 86 75" stroke="#1D2D44" strokeWidth="2.6" strokeLinecap="round" fill="none" />
          <circle cx="62" cy="71" r="4.5" fill="#FF6FA8" opacity="0.55" />
          <circle cx="98" cy="71" r="4.5" fill="#FF6FA8" opacity="0.55" />
        </svg>
      );

    case 'dino':
      return (
        <svg className={cls} viewBox="0 0 160 140" fill="none">
          {/* Spikes along back & tail */}
          <polygon points="88,24 98,14 102,28" fill="#FFB703" />
          <polygon points="74,36 82,24 88,38" fill="#FFB703" />
          <polygon points="62,54 68,42 76,56" fill="#FFB703" />
          <polygon points="46,72 50,58 60,72" fill="#FFB703" />
          <polygon points="28,84 30,72 42,82" fill="#FFB703" />
          {/* Big Tail + Body + Neck */}
          <path
            d="M14 96 C26 84, 46 72, 68 68 C78 52, 86 30, 102 26 C122 22, 138 34, 138 48 C138 60, 126 66, 112 66 C112 82, 106 102, 92 108 C72 116, 40 112, 14 96 Z"
            fill="#2FD668"
          />
          {/* Belly */}
          <path d="M88 68 C102 72, 106 94, 90 104 C76 108, 70 92, 88 68 Z" fill="#B9FBC0" />
          {/* Legs */}
          <rect x="58" y="98" width="16" height="28" rx="7" fill="#24B856" />
          <rect x="86" y="98" width="16" height="28" rx="7" fill="#2FD668" />
          {/* Tiny Arm */}
          <path d="M108 72 L122 76" stroke="#24B856" strokeWidth="8" strokeLinecap="round" />
          {/* Eye & Smile */}
          <circle cx="116" cy="40" r="4.2" fill="#1D2D44" />
          <circle cx="117.4" cy="38.6" r="1.4" fill="#FFFFFF" />
          <path d="M114 54 Q124 58 134 52" stroke="#145A32" strokeWidth="3" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'butterfly':
      return (
        <svg className={cls} viewBox="0 0 160 140" fill="none">
          {/* Antennae */}
          <path d="M74 42 Q64 20 52 18" stroke="#4A2C6B" strokeWidth="4" strokeLinecap="round" fill="none" />
          <circle cx="51" cy="18" r="5" fill="#FF4F93" />
          <path d="M86 42 Q96 20 108 18" stroke="#4A2C6B" strokeWidth="4" strokeLinecap="round" fill="none" />
          <circle cx="109" cy="18" r="5" fill="#FF4F93" />
          {/* Upper Wings */}
          <path d="M76 64 C52 24, 14 26, 16 62 C18 86, 50 86, 76 74 Z" fill="#FF5CA8" />
          <path d="M84 64 C108 24, 146 26, 144 62 C142 86, 110 86, 84 74 Z" fill="#FF5CA8" />
          {/* Lower Wings */}
          <path d="M76 76 C48 80, 26 104, 40 120 C54 134, 74 114, 78 92 Z" fill="#A855F7" />
          <path d="M84 76 C112 80, 134 104, 120 120 C106 134, 86 114, 82 92 Z" fill="#A855F7" />
          {/* Wing Spots */}
          <circle cx="44" cy="56" r="12" fill="#FFE047" />
          <circle cx="116" cy="56" r="12" fill="#FFE047" />
          <circle cx="54" cy="102" r="8" fill="#46C8FF" />
          <circle cx="106" cy="102" r="8" fill="#46C8FF" />
          {/* Body & Head */}
          <rect x="73" y="48" width="14" height="62" rx="7" fill="#5A3380" />
          <circle cx="80" cy="44" r="10" fill="#5A3380" />
        </svg>
      );

    case 'turtle':
      return (
        <svg className={cls} viewBox="0 0 160 140" fill="none">
          {/* Tail */}
          <polygon points="32,88 14,94 34,98" fill="#52D17C" />
          {/* Legs */}
          <rect x="44" y="96" width="18" height="24" rx="8" fill="#52D17C" />
          <rect x="94" y="96" width="18" height="24" rx="8" fill="#52D17C" />
          {/* Head & Neck */}
          <path d="M110 84 C126 78, 132 62, 136 58" stroke="#52D17C" strokeWidth="18" strokeLinecap="round" />
          <circle cx="136" cy="58" r="16" fill="#52D17C" />
          {/* Domed Shell */}
          <path d="M30 96 C30 46, 122 46, 122 96 Z" fill="#1AA864" />
          {/* Shell Rim */}
          <rect x="24" y="90" width="104" height="14" rx="7" fill="#FFD426" />
          {/* Shell Pattern */}
          <polygon points="76,56 94,68 88,86 64,86 58,68" fill="#32C97D" />
          <circle cx="48" cy="78" r="7" fill="#32C97D" />
          <circle cx="104" cy="78" r="7" fill="#32C97D" />
          {/* Eye & Smile */}
          <circle cx="141" cy="54" r="3.6" fill="#1D2D44" />
          <circle cx="142.2" cy="52.8" r="1.2" fill="#FFFFFF" />
          <path d="M136 64 Q142 68 148 63" stroke="#145A32" strokeWidth="2.6" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'airplane':
      return (
        <svg className={cls} viewBox="0 0 160 140" fill="none">
          {/* Upper Wing */}
          <polygon points="68,66 44,18 68,18 96,66" fill="#FF5C8D" />
          {/* Tail Fin */}
          <polygon points="22,68 14,34 32,34 44,68" fill="#FFB703" />
          {/* Fuselage */}
          <path
            d="M18 70 C18 58, 34 54, 62 54 L120 54 C140 54, 150 64, 150 72 C150 82, 138 88, 120 88 L46 88 C26 88, 18 82, 18 70 Z"
            fill="#2AA9FF"
          />
          {/* Lower Wing */}
          <polygon points="72,78 46,122 72,122 102,78" fill="#FF5C8D" />
          {/* Cockpit & Windows */}
          <path d="M122 58 L138 66 L122 70 Z" fill="#DDF4FF" />
          <circle cx="62" cy="69" r="5" fill="#FFFFFF" />
          <circle cx="80" cy="69" r="5" fill="#FFFFFF" />
          <circle cx="98" cy="69" r="5" fill="#FFFFFF" />
        </svg>
      );

    case 'rocket':
      return (
        <svg className={cls} viewBox="0 0 160 140" fill="none">
          {/* Exhaust Flame */}
          <path d="M68 106 L80 134 L92 106 Z" fill="#FF7B29" />
          <path d="M73 106 L80 124 L87 106 Z" fill="#FFE047" />
          {/* Side Fins */}
          <path d="M56 76 L32 104 L58 100 Z" fill="#FF4D79" />
          <path d="M104 76 L128 104 L102 100 Z" fill="#FF4D79" />
          {/* Rocket Body */}
          <path
            d="M80 10 C100 28, 108 58, 104 102 L56 102 C52 58, 60 28, 80 10 Z"
            fill="#F4F9FF"
          />
          {/* Nose Cone */}
          <path d="M80 10 C91 20, 98 32, 101 44 L59 44 C62 32, 69 20, 80 10 Z" fill="#FF4D79" />
          {/* Nozzle */}
          <rect x="64" y="100" width="32" height="9" rx="4" fill="#3C5470" />
          {/* Porthole Window */}
          <circle cx="80" cy="66" r="14" fill="#3B82F6" />
          <circle cx="80" cy="66" r="9" fill="#8CE0FF" />
          <circle cx="76" cy="62" r="3" fill="#FFFFFF" />
        </svg>
      );

    case 'train':
      return (
        <svg className={cls} viewBox="0 0 160 140" fill="none">
          {/* Smoke puffs */}
          <circle cx="116" cy="24" r="9" fill="#B9E4FF" />
          <circle cx="100" cy="18" r="11" fill="#DDF3FF" />
          {/* Chimney */}
          <rect x="110" y="34" width="16" height="28" rx="4" fill="#FF4F7B" />
          <rect x="106" y="32" width="24" height="8" rx="4" fill="#FFD426" />
          {/* Cab (back) */}
          <rect x="24" y="38" width="46" height="62" rx="8" fill="#1EA7FF" />
          <rect x="18" y="32" width="58" height="10" rx="5" fill="#FF4F7B" />
          <rect x="34" y="48" width="26" height="22" rx="5" fill="#DDF5FF" />
          {/* Boiler (front) */}
          <rect x="66" y="56" width="68" height="44" rx="10" fill="#FF8C29" />
          {/* Front Bumper */}
          <polygon points="132,78 148,100 132,100" fill="#FF4F7B" />
          {/* Base Chassis */}
          <rect x="20" y="96" width="118" height="10" rx="5" fill="#334E68" />
          {/* Wheels */}
          <circle cx="44" cy="112" r="14" fill="#334E68" />
          <circle cx="44" cy="112" r="6" fill="#FFD426" />
          <circle cx="84" cy="112" r="14" fill="#334E68" />
          <circle cx="84" cy="112" r="6" fill="#FFD426" />
          <circle cx="118" cy="112" r="14" fill="#334E68" />
          <circle cx="118" cy="112" r="6" fill="#FFD426" />
        </svg>
      );

    case 'sailboat':
      return (
        <svg className={cls} viewBox="0 0 160 140" fill="none">
          {/* Mast */}
          <rect x="76" y="16" width="8" height="78" rx="4" fill="#A05A2C" />
          {/* Top Pennant */}
          <polygon points="84,16 106,23 84,30" fill="#FF4F7B" />
          {/* Left Big Sail */}
          <polygon points="74,26 24,88 74,88" fill="#FFE047" />
          {/* Right Sail */}
          <polygon points="86,34 134,88 86,88" fill="#FF7B29" />
          {/* Boat Hull */}
          <path d="M18 94 L142 94 L126 124 L34 124 Z" fill="#1EA7FF" />
          <rect x="26" y="102" width="108" height="7" rx="3.5" fill="#FFFFFF" />
        </svg>
      );

    case 'apple':
      return (
        <svg className={cls} viewBox="0 0 160 140" fill="none">
          {/* Stem */}
          <path d="M80 42 Q82 22 92 14" stroke="#8C4A1C" strokeWidth="7" strokeLinecap="round" fill="none" />
          {/* Leaf */}
          <path d="M84 30 C102 14, 124 20, 118 36 C112 46, 94 44, 84 30 Z" fill="#2FD668" />
          {/* Apple Body */}
          <path
            d="M80 44 C64 32, 30 38, 28 74 C26 108, 52 130, 72 126 C77 125, 83 125, 88 126 C108 130, 134 108, 132 74 C130 38, 96 32, 80 44 Z"
            fill="#FF425E"
          />
          {/* Highlight */}
          <ellipse cx="54" cy="68" rx="10" ry="18" transform="rotate(-18 54 68)" fill="#FF8FA0" />
        </svg>
      );

    case 'umbrella':
    default:
      return (
        <svg className={cls} viewBox="0 0 160 140" fill="none">
          {/* Handle */}
          <path
            d="M80 18 L80 112 C80 124, 62 124, 62 112"
            stroke="#5C3D99"
            strokeWidth="8"
            strokeLinecap="round"
            fill="none"
          />
          {/* Scalloped Canopy */}
          <path
            d="M18 76 C18 34, 50 22, 80 22 C110 22, 142 34, 142 76 C132 68, 120 68, 110 76 C100 68, 90 68, 80 76 C70 68, 60 68, 50 76 C40 68, 28 68, 18 76 Z"
            fill="#8C5CFF"
          />
          {/* Center Color Panel */}
          <path
            d="M80 22 C66 36, 56 54, 50 76 C60 68, 70 68, 80 76 C90 68, 100 68, 110 76 C104 54, 94 36, 80 22 Z"
            fill="#FF5CA8"
          />
          {/* Tip */}
          <circle cx="80" cy="18" r="5" fill="#FFE047" />
        </svg>
      );
  }
}
