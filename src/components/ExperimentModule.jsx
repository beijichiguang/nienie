import React, { useEffect, useState } from 'react';
import {
  playClip,
  playGentleNudge,
  playPop,
  playSuccess,
  stopSpeech
} from '../utils/sound';

const EXPERIMENTS = [
  {
    id: 1,
    slug: 'ice',
    icon: '🧊',
    title: '太阳晒冰块',
    question: '把冰块放在暖暖的大太阳下面，过一会儿会怎样呀？',
    qAudio: 'exp_q_1',
    resAudio: 'exp_res_1',
    explanation: '太阳暖暖的热量会把冰块融化成水，温度升高冰就会变回液体哦！',
    options: [
      { id: 'melt', icon: '💧', label: '融化成小水洼', isCorrect: true },
      { id: 'rock', icon: '🪨', label: '变成大石头', isCorrect: false },
      { id: 'fly', icon: '🎈', label: '飞到天上去', isCorrect: false }
    ]
  },
  {
    id: 2,
    slug: 'seed',
    icon: '🌱',
    title: '浇水的小种子',
    question: '每天给花盆里的小种子浇水晒太阳，它会变成什么样呀？',
    qAudio: 'exp_q_2',
    resAudio: 'exp_res_2',
    explanation: '小种子喝了水、晒了太阳，就能吸收营养发芽长大，开出漂亮的花！',
    options: [
      { id: 'ice', icon: '❄️', label: '结出一块冰', isCorrect: false },
      { id: 'bloom', icon: '🌻', label: '长出嫩芽开出花', isCorrect: true },
      { id: 'brick', icon: '🧱', label: '变成小砖头', isCorrect: false }
    ]
  },
  {
    id: 3,
    slug: 'stone',
    icon: '🪨',
    title: '大石头进水盆',
    question: '把沉甸甸的大石头放进水盆里，它会怎样呀？',
    qAudio: 'exp_q_3',
    resAudio: 'exp_res_3',
    explanation: '石头比水重得多，水托不住它，所以会“噗通”一下沉到水底哦！',
    options: [
      { id: 'sink', icon: '⬇️', label: '沉到水底', isCorrect: true },
      { id: 'float', icon: '⛵', label: '浮在水面上', isCorrect: false },
      { id: 'cloud', icon: '☁️', label: '飘到空中', isCorrect: false }
    ]
  },
  {
    id: 4,
    slug: 'duck',
    icon: '🦆',
    title: '小黄鸭下水',
    question: '把轻飘飘的橡皮小黄鸭放进水盆里，它会怎样呀？',
    qAudio: 'exp_q_4',
    resAudio: 'exp_res_4',
    explanation: '小黄鸭又轻又空心，水的浮力能稳稳托住它，所以它浮在水面上游呀游！',
    options: [
      { id: 'sink', icon: '⬇️', label: '沉到水底', isCorrect: false },
      { id: 'freeze', icon: '🧊', label: '把水冻成冰', isCorrect: false },
      { id: 'float', icon: '⬆️', label: '浮在水面上游', isCorrect: true }
    ]
  },
  {
    id: 5,
    slug: 'paint',
    icon: '🎨',
    title: '蓝色 + 黄色',
    question: '把蓝色颜料和黄色颜料倒在一起搅一搅，会变成什么颜色呀？',
    qAudio: 'exp_q_5',
    resAudio: 'exp_res_5',
    explanation: '蓝色和黄色是好朋友，混在一起就会神奇地变出漂亮的绿色！',
    options: [
      { id: 'green', icon: '🟢', label: '漂亮的绿色', isCorrect: true },
      { id: 'black', icon: '⚫', label: '漆黑的黑色', isCorrect: false },
      { id: 'white', icon: '⚪', label: '雪白的白色', isCorrect: false }
    ]
  },
  {
    id: 6,
    slug: 'blocks',
    icon: '🏗️',
    title: '积木怎么搭才稳',
    question: '下面放一块小小的尖积木，上面压一块超大的宽积木，会怎样呀？',
    qAudio: 'exp_q_6',
    resAudio: 'exp_res_6',
    explanation: '底下太小上面太大就会头重脚轻！只有大底座在下面，高楼才站得稳哦！',
    options: [
      { id: 'steady', icon: '🏰', label: '站得稳稳当当', isCorrect: false },
      { id: 'fall', icon: '💥', label: '摇摇晃晃倒下来', isCorrect: true },
      { id: 'rocket', icon: '🚀', label: '像火箭飞上天', isCorrect: false }
    ]
  },
  {
    id: 7,
    slug: 'magnet',
    icon: '🧲',
    title: '磁铁靠近回形针',
    question: '把 U 形大磁铁靠近桌上的铁回形针，会发生什么呀？',
    qAudio: 'exp_q_7',
    resAudio: 'exp_res_7',
    explanation: '磁铁有神奇的磁力，最喜欢吸铁做的小东西，“咻”的一下就吸过来啦！',
    options: [
      { id: 'attract', icon: '🧲', label: '咻地一下吸上来', isCorrect: true },
      { id: 'run', icon: '🏃', label: '吓得往远处跑', isCorrect: false },
      { id: 'melt', icon: '💧', label: '融化成小水滴', isCorrect: false }
    ]
  },
  {
    id: 8,
    slug: 'balloon',
    icon: '🎈',
    title: '给气球吹气',
    question: '不断往小气球里吹进空气，气球会怎么样呀？',
    qAudio: 'exp_q_8',
    resAudio: 'exp_res_8',
    explanation: '空气虽然看不见，但它会占地方！吹进气球的空气越多，气球就鼓得越大！',
    options: [
      { id: 'smaller', icon: '🤏', label: '越变越小', isCorrect: false },
      { id: 'stone', icon: '🪨', label: '变成硬石头', isCorrect: false },
      { id: 'bigger', icon: '🎈', label: '越变越大圆鼓鼓', isCorrect: true }
    ]
  }
];

function ExperimentStageSvg({ slug, revealed }) {
  const common = {
    viewBox: '0 0 360 210',
    className: `exp-stage-svg ${revealed ? 'is-revealed' : ''}`,
    xmlns: 'http://www.w3.org/2000/svg'
  };

  if (slug === 'ice') {
    return (
      <svg {...common}>
        <rect width="360" height="210" rx="22" fill="#E8F7FF" />
        <rect y="150" width="360" height="60" fill="#FFE6B8" />
        {/* Warm sun */}
        <g className="exp-sun">
          <circle cx="292" cy="52" r="28" fill="#FFD426" stroke="#FF9F1C" strokeWidth="4" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1="292"
              y1="14"
              x2="292"
              y2="4"
              stroke="#FFB703"
              strokeWidth="4.5"
              strokeLinecap="round"
              transform={`rotate(${deg} 292 52)`}
            />
          ))}
        </g>
        {/* Heat waves */}
        <path d="M235 72 Q225 84 235 96" fill="none" stroke="#FF9F1C" strokeWidth="3.5" strokeLinecap="round" opacity="0.7" />
        <path d="M250 82 Q240 94 250 106" fill="none" stroke="#FF9F1C" strokeWidth="3.5" strokeLinecap="round" opacity="0.7" />
        {/* Puddle appears when revealed */}
        <ellipse
          cx="165"
          cy="168"
          rx={revealed ? 92 : 18}
          ry={revealed ? 18 : 4}
          fill="#5CE1FF"
          stroke="#1EA7FF"
          strokeWidth="3"
          style={{ transition: 'all 1.2s ease' }}
        />
        {/* Ice cube shrinks when revealed */}
        <g
          style={{
            transformOrigin: '165px 162px',
            transform: revealed ? 'scale(0.32) translateY(34px)' : 'scale(1)',
            opacity: revealed ? 0.55 : 1,
            transition: 'all 1.2s ease'
          }}
        >
          <rect x="122" y="88" width="86" height="76" rx="14" fill="#B8F0FF" stroke="#38BDF8" strokeWidth="4.5" />
          <path d="M138 104 L164 104 L144 128 Z" fill="#FFFFFF" opacity="0.65" />
          <circle cx="152" cy="128" r="4" fill="#1E3A5F" />
          <circle cx="178" cy="128" r="4" fill="#1E3A5F" />
          <path d="M158 140 Q165 146 172 140" fill="none" stroke="#1E3A5F" strokeWidth="3" strokeLinecap="round" />
        </g>
      </svg>
    );
  }

  if (slug === 'seed') {
    return (
      <svg {...common}>
        <rect width="360" height="210" rx="22" fill="#ECFBFF" />
        <rect y="160" width="360" height="50" fill="#BCEBB4" />
        <circle cx="300" cy="46" r="24" fill="#FFD426" stroke="#FF9F1C" strokeWidth="3.5" />
        {/* Water drops */}
        <g style={{ opacity: revealed ? 1 : 0.65 }}>
          <path d="M110 56 C104 68 116 68 110 56 Z" fill="#38BDF8" />
          <path d="M128 70 C122 82 134 82 128 70 Z" fill="#38BDF8" />
          <path d="M146 58 C140 70 152 70 146 58 Z" fill="#38BDF8" />
        </g>
        {/* Flower stem & bloom growing up when revealed */}
        <g
          style={{
            transformOrigin: '180px 134px',
            transform: revealed ? 'scaleY(1)' : 'scaleY(0.08)',
            opacity: revealed ? 1 : 0,
            transition: 'all 1.1s cubic-bezier(0.22, 1, 0.36, 1)'
          }}
        >
          <path d="M180 134 V62" stroke="#22C55E" strokeWidth="8" strokeLinecap="round" />
          <ellipse cx="158" cy="106" rx="18" ry="10" transform="rotate(-24 158 106)" fill="#4ADE80" stroke="#16A34A" strokeWidth="2.5" />
          <ellipse cx="202" cy="96" rx="18" ry="10" transform="rotate(24 202 96)" fill="#4ADE80" stroke="#16A34A" strokeWidth="2.5" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <ellipse
              key={deg}
              cx="180"
              cy="34"
              rx="10"
              ry="16"
              fill="#FFD426"
              stroke="#EAB308"
              strokeWidth="2.2"
              transform={`rotate(${deg} 180 56)`}
            />
          ))}
          <circle cx="180" cy="56" r="16" fill="#92400E" stroke="#78350F" strokeWidth="3" />
          <circle cx="174" cy="54" r="2.4" fill="#FFFFFF" />
          <circle cx="186" cy="54" r="2.4" fill="#FFFFFF" />
          <path d="M175 61 Q180 65 185 61" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
        </g>
        {/* Pot & seed */}
        <path d="M136 130 H224 L212 184 H148 Z" fill="#E07A5F" stroke="#9C4221" strokeWidth="4" strokeLinejoin="round" />
        <rect x="128" y="122" width="104" height="14" rx="7" fill="#F29E74" stroke="#9C4221" strokeWidth="3.5" />
        {!revealed && <ellipse cx="180" cy="124" rx="10" ry="6" fill="#78350F" />}
      </svg>
    );
  }

  if (slug === 'stone' || slug === 'duck') {
    const isStone = slug === 'stone';
    return (
      <svg {...common}>
        <rect width="360" height="210" rx="22" fill="#EEF8FF" />
        {/* Water tank */}
        <rect x="74" y="88" width="212" height="102" rx="16" fill="#B6ECFF" stroke="#38BDF8" strokeWidth="4.5" />
        <path d="M78 106 Q116 98 154 106 T230 106 T282 106 V186 H78 Z" fill="#67D8FF" opacity="0.82" />
        {/* Object */}
        <g
          style={{
            transform: revealed
              ? isStone
                ? 'translateY(96px)'
                : 'translateY(38px)'
              : 'translateY(0px)',
            transition: 'transform 1s cubic-bezier(0.34, 1.3, 0.64, 1)'
          }}
        >
          {isStone ? (
            <g>
              <path
                d="M148 56 Q160 30 190 34 Q218 38 214 66 Q210 82 178 82 Q144 82 148 56 Z"
                fill="#788494"
                stroke="#475569"
                strokeWidth="4"
              />
              <circle cx="170" cy="56" r="3.5" fill="#1E293B" />
              <circle cx="192" cy="56" r="3.5" fill="#1E293B" />
            </g>
          ) : (
            <g className={revealed ? 'exp-bobbing' : ''}>
              <ellipse cx="180" cy="64" rx="28" ry="18" fill="#FFD426" stroke="#D97706" strokeWidth="3.5" />
              <circle cx="196" cy="46" r="14" fill="#FFD426" stroke="#D97706" strokeWidth="3.5" />
              <path d="M208 44 L220 48 L208 52 Z" fill="#FF7A00" stroke="#C2410C" strokeWidth="2" />
              <circle cx="200" cy="43" r="2.8" fill="#1E293B" />
            </g>
          )}
        </g>
      </svg>
    );
  }

  if (slug === 'paint') {
    return (
      <svg {...common}>
        <rect width="360" height="210" rx="22" fill="#FFFDF5" />
        {/* Blue drop */}
        <circle
          cx={revealed ? 180 : 114}
          cy="104"
          r={revealed ? 54 : 44}
          fill={revealed ? '#2ED573' : '#1EA7FF'}
          stroke={revealed ? '#15803D' : '#0D6BB8'}
          strokeWidth="4.5"
          style={{ transition: 'all 1s ease' }}
        />
        {/* Yellow drop merges into center */}
        <circle
          cx={revealed ? 180 : 246}
          cy="104"
          r={revealed ? 54 : 44}
          fill={revealed ? '#2ED573' : '#FFD426'}
          stroke={revealed ? '#15803D' : '#C48A00'}
          strokeWidth="4.5"
          opacity={revealed ? 0.85 : 1}
          style={{ transition: 'all 1s ease' }}
        />
        {!revealed && (
          <text x="180" y="114" textAnchor="middle" fontSize="34" fontWeight="900" fill="#475569">
            +
          </text>
        )}
        {revealed && (
          <g>
            <circle cx="164" cy="98" r="4.5" fill="#1E293B" />
            <circle cx="196" cy="98" r="4.5" fill="#1E293B" />
            <path d="M170 114 Q180 124 190 114" fill="none" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
          </g>
        )}
      </svg>
    );
  }

  if (slug === 'blocks') {
    return (
      <svg {...common}>
        <rect width="360" height="210" rx="22" fill="#FFF5EB" />
        <rect y="166" width="360" height="44" fill="#D9F99D" />
        {/* Tiny triangle base */}
        <path d="M180 128 L202 166 L158 166 Z" fill="#FF8A24" stroke="#C2410C" strokeWidth="3.5" strokeLinejoin="round" />
        {/* Huge top block tips over when revealed */}
        <g
          style={{
            transformOrigin: '180px 128px',
            transform: revealed ? 'rotate(38deg) translate(32px, 18px)' : 'rotate(0deg)',
            transition: 'transform 0.9s cubic-bezier(0.34, 1.4, 0.64, 1)'
          }}
        >
          <rect x="82" y="72" width="196" height="54" rx="12" fill="#38BDF8" stroke="#0369A1" strokeWidth="4.5" />
          <circle cx="162" cy="98" r="4" fill="#1E293B" />
          <circle cx="198" cy="98" r="4" fill="#1E293B" />
          <path
            d={revealed ? 'M172 112 Q180 105 188 112' : 'M172 108 Q180 114 188 108'}
            fill="none"
            stroke="#1E293B"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </g>
      </svg>
    );
  }

  if (slug === 'magnet') {
    return (
      <svg {...common}>
        <rect width="360" height="210" rx="22" fill="#F5F3FF" />
        {/* U-shaped magnet on left */}
        <path
          d="M126 62 H86 A44 44 0 0 0 86 150 H126 V126 H88 A20 20 0 0 1 88 86 H126 Z"
          fill="#FF4757"
          stroke="#B81D2B"
          strokeWidth="4"
        />
        <rect x="116" y="62" width="22" height="24" fill="#E2E8F0" stroke="#64748B" strokeWidth="3" />
        <rect x="116" y="126" width="22" height="24" fill="#E2E8F0" stroke="#64748B" strokeWidth="3" />
        {/* Paperclips zip toward magnet when revealed */}
        <g
          style={{
            transform: revealed ? 'translateX(-114px)' : 'translateX(0px)',
            transition: 'transform 0.75s cubic-bezier(0.22, 1, 0.36, 1)'
          }}
        >
          <rect x="256" y="68" width="44" height="16" rx="8" fill="none" stroke="#475569" strokeWidth="5" />
          <rect x="266" y="100" width="44" height="16" rx="8" fill="none" stroke="#475569" strokeWidth="5" />
          <rect x="256" y="132" width="44" height="16" rx="8" fill="none" stroke="#475569" strokeWidth="5" />
        </g>
      </svg>
    );
  }

  // Balloon inflating
  return (
    <svg {...common}>
      <rect width="360" height="210" rx="22" fill="#FFF0F7" />
      {/* Air puffs */}
      <path d="M84 106 H120" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" strokeDasharray="6 6" />
      <text x="64" y="114" fontSize="28">💨</text>
      {/* Balloon scales up when revealed */}
      <g
        style={{
          transformOrigin: '204px 108px',
          transform: revealed ? 'scale(1.48)' : 'scale(0.68)',
          transition: 'transform 1s cubic-bezier(0.34, 1.4, 0.64, 1)'
        }}
      >
        <path d="M204 152 Q198 168 206 180" fill="none" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="204" cy="104" rx="38" ry="46" fill="#FF5D9E" stroke="#BE185D" strokeWidth="3.5" />
        <ellipse cx="190" cy="88" rx="8" ry="15" transform="rotate(-18 190 88)" fill="#FFFFFF" opacity="0.5" />
        <circle cx="194" cy="104" r="3.2" fill="#1E293B" />
        <circle cx="214" cy="104" r="3.2" fill="#1E293B" />
        <path d="M198 114 Q204 120 210 114" fill="none" stroke="#1E293B" strokeWidth="2.8" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function ExperimentModule({ onEarnStar }) {
  const [expIdx, setExpIdx] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [wrongId, setWrongId] = useState(null);
  const [feedback, setFeedback] = useState('');

  const current = EXPERIMENTS[expIdx];

  const loadExperiment = (idx, speak = true) => {
    setExpIdx(idx);
    setRevealed(false);
    setWrongId(null);
    setFeedback('先观察画面，猜一猜接下来会发生什么吧！');
    if (speak) {
      playClip(EXPERIMENTS[idx].qAudio);
    }
  };

  useEffect(() => {
    loadExperiment(0, true);
    return () => stopSpeech();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleGuess = (opt) => {
    if (revealed) return;
    if (opt.isCorrect) {
      setRevealed(true);
      setWrongId(null);
      setFeedback(`🎉 ${current.explanation}`);
      playSuccess();
      playClip(current.resAudio);
      onEarnStar();
    } else {
      setWrongId(opt.id);
      setFeedback('没关系哦，小科学家也要多猜几次！再想想看会怎样呢？');
      playGentleNudge();
      playClip('exp_retry');
      setTimeout(() => setWrongId(null), 650);
    }
  };

  return (
    <section className="module-panel">
      <div className="module-toolbar">
        <h2 style={{ margin: 0, fontSize: '22px', fontWeight: 900 }}>
          🧪 猜一猜会怎样 · 因果小实验
        </h2>
        <span style={{ fontSize: '14px', fontWeight: 700, color: '#4b617a' }}>
          先大胆猜想结果，再看实验动画揭晓科学小原理！
        </span>
      </div>

      {/* Experiment switcher */}
      <div className="compare-filter-bar">
        <div className="filter-pill-row">
          {EXPERIMENTS.map((item, idx) => (
            <button
              key={item.id}
              className={`mini-filter-pill ${expIdx === idx ? 'active' : ''}`}
              onClick={() => {
                playPop();
                loadExperiment(idx, true);
              }}
            >
              {item.icon} {item.title}
            </button>
          ))}
        </div>
      </div>

      {/* Question banner */}
      <div className="quiz-banner">
        <div>
          <p className="quiz-question">
            {current.icon} {current.question}
          </p>
          <div className="quiz-feedback">{feedback}</div>
        </div>
        <button
          className="speak-again-btn"
          onClick={() => {
            playPop();
            playClip(revealed ? current.resAudio : current.qAudio);
          }}
        >
          🔊 再听一遍
        </button>
      </div>

      {/* Animated SVG stage */}
      <div className="exp-stage-wrap">
        <ExperimentStageSvg slug={current.slug} revealed={revealed} />
        <span className={`exp-stage-badge ${revealed ? 'done' : ''}`}>
          {revealed ? '✨ 实验结果揭晓！' : '🔍 观察实验，猜猜结果'}
        </span>
      </div>

      {/* Guess options */}
      <div className="exp-options-grid">
        {current.options.map((opt) => {
          const isCorrect = revealed && opt.isCorrect;
          const isWrong = wrongId === opt.id;
          return (
            <button
              key={opt.id}
              className={`exp-option-card ${isCorrect ? 'is-correct' : ''} ${
                isWrong ? 'is-wrong' : ''
              }`}
              onClick={() => handleGuess(opt)}
            >
              <span className="exp-option-icon">{opt.icon}</span>
              <span className="exp-option-label">{opt.label}</span>
            </button>
          );
        })}
      </div>

      {/* Next experiment button after reveal */}
      {revealed && (
        <div className="cmd-action-row">
          <button
            className="mini-filter-pill"
            onClick={() => {
              playPop();
              setRevealed(false);
              setTimeout(() => setRevealed(true), 80);
            }}
          >
            🔁 再看一遍动画
          </button>
          <button
            className="cmd-primary-btn ready"
            onClick={() => {
              playPop();
              loadExperiment((expIdx + 1) % EXPERIMENTS.length, true);
            }}
          >
            🧪 下一个实验 👉
          </button>
        </div>
      )}
    </section>
  );
}
