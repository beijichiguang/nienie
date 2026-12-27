import React, { useEffect, useRef, useState } from 'react';
import {
  ColorShapeVisual,
  LineVisual,
  ObjectArt,
  ShapeVisual,
  ThicknessVisual
} from './CompareVisuals';
import {
  isSpeechPlaying,
  isVoiceEnabled,
  onSpeechEnded,
  playClip,
  playClipSequence,
  playGentleNudge,
  playPop,
  playSuccess,
  stopSpeech
} from '../utils/sound';

const COUNT_WORDS = ['零', '一', '两', '三', '四', '五', '六', '七', '八', '九', '十'];

const TOKEN_THEMES = [
  { id: 0, emoji: '⭐', unit: '颗小星星' },
  { id: 1, emoji: '🍓', unit: '颗小草莓' },
  { id: 2, emoji: '🚜', unit: '辆小挖机' },
  { id: 3, emoji: '🌻', unit: '朵向日葵' },
  { id: 4, emoji: '🍎', unit: '个红苹果' }
];

// Real objects for Size questions
const SIZE_OBJECTS = [
  { id: 'cat', label: '猫咪' },
  { id: 'tree', label: '小树' },
  { id: 'excavator', label: '挖掘机', image: '/images/watercolor/excavator.webp?v=3' },
  { id: 'watermelon', label: '西瓜', image: '/images/watercolor/watermelon.webp?v=3' },
  { id: 'firetruck', label: '消防车', image: '/images/watercolor/firetruck.webp?v=3' },
  { id: 'sunflower', label: '向日葵', image: '/images/watercolor/sunflower.webp?v=3' },
  { id: 'car', label: '小汽车', image: '/images/watercolor/car.webp?v=3' },
  { id: 'strawberry', label: '草莓', image: '/images/watercolor/strawberry.webp?v=3' },
  { id: 'airplane', label: '飞机', image: '/images/watercolor/airplane.webp?v=3' }
];

// Tall/short friendly objects standing on a shared grass baseline
const HEIGHT_OBJECTS = [
  { id: 'tree', label: '大树' },
  { id: 'burj_khalifa', label: '高楼' },
  { id: 'shanghai_tower', label: '大楼' },
  { id: 'empire_state', label: '高塔' },
  { id: 'sunflower', label: '向日葵', image: '/images/watercolor/sunflower.webp?v=3' },
  { id: 'cactus', label: '仙人掌' }
];

const COLOR_PALETTE = [
  { id: 'red', label: '红色', hex: '#FF4757', dark: '#B81D2B', audio: 'cmp_color_red' },
  { id: 'yellow', label: '黄色', hex: '#FFD426', dark: '#C48A00', audio: 'cmp_color_yellow' },
  { id: 'blue', label: '蓝色', hex: '#1EA7FF', dark: '#0D6BB8', audio: 'cmp_color_blue' },
  { id: 'green', label: '绿色', hex: '#2ED573', dark: '#178F49', audio: 'cmp_color_green' },
  { id: 'orange', label: '橙色', hex: '#FF8A24', dark: '#BD5600', audio: 'cmp_color_orange' },
  { id: 'purple', label: '紫色', hex: '#9B5CFF', dark: '#5E2CC7', audio: 'cmp_color_purple' }
];

const COLOR_SHAPES = ['balloon', 'star', 'flower', 'car'];

const SHAPE_LIST = [
  { id: 'circle', label: '圆形', audio: 'cmp_shape_circle' },
  { id: 'square', label: '正方形', audio: 'cmp_shape_square' },
  { id: 'triangle', label: '三角形', audio: 'cmp_shape_triangle' },
  { id: 'rectangle', label: '长方形', audio: 'cmp_shape_rectangle' },
  { id: 'star', label: '五角星', audio: 'cmp_shape_star' },
  { id: 'heart', label: '爱心', audio: 'cmp_shape_heart' },
  { id: 'oval', label: '椭圆形', audio: 'cmp_shape_oval' },
  { id: 'diamond', label: '菱形', audio: 'cmp_shape_diamond' }
];

const COMPARE_TYPES = [
  { id: 'all', label: '🎲 全部随机' },
  { id: 'size', label: '🔍 大小' },
  { id: 'height', label: '📏 高低' },
  { id: 'quantity', label: '🍓 多少' },
  { id: 'color', label: '🎨 颜色' },
  { id: 'shape', label: '🔷 形状' },
  { id: 'thickness', label: '✏️ 粗细' },
  { id: 'line', label: '〰️ 弯直' }
];

const CHOICE_MODES = [
  { id: 'auto', label: '随机(2~4选1)' },
  { id: 2, label: '2选1' },
  { id: 3, label: '3选1' },
  { id: 4, label: '4选1' }
];

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

function pickOne(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function buildQuizQuestion() {
  const answer = Math.floor(Math.random() * 6) + 1;
  const theme = pickOne(TOKEN_THEMES);
  const choicesSet = new Set([answer]);
  while (choicesSet.size < 3) {
    choicesSet.add(Math.floor(Math.random() * 8) + 1);
  }
  return { answer, theme, choices: Array.from(choicesSet).sort((a, b) => a - b) };
}

// Universal comparison question builder (uses only reusable fixed audio clips!)
function buildCompareQuestion(typeFilter = 'all', choiceMode = 'auto', prevType = null) {
  const poolTypes = ['size', 'height', 'quantity', 'color', 'shape', 'thickness', 'line'];
  let type = typeFilter;
  if (type === 'all') {
    const candidates = prevType ? poolTypes.filter((t) => t !== prevType) : poolTypes;
    type = pickOne(candidates);
  }

  const count = choiceMode === 'auto' ? pickOne([2, 3, 4]) : choiceMode;

  if (type === 'size') {
    const obj = pickOne(SIZE_OBJECTS);
    const askBiggest = Math.random() < 0.55;
    const scalePresets = {
      2: [94, 40],
      3: [94, 64, 34],
      4: [95, 72, 50, 30]
    };
    const scales = scalePresets[count];
    const targetVal = askBiggest ? Math.max(...scales) : Math.min(...scales);
    const options = shuffle(
      scales.map((pct, i) => ({
        key: `size-${i}-${pct}`,
        isCorrect: pct === targetVal,
        pct,
        obj
      }))
    );
    return {
      type: 'size',
      count,
      prefix: '🔍 找一找：哪一个',
      goalText: askBiggest ? '最大 ⬆️' : '最小 ⬇️',
      goalTone: askBiggest ? 'goal-bigger' : 'goal-smaller',
      audioClip: askBiggest ? 'cmp_biggest' : 'cmp_smallest',
      options
    };
  }

  if (type === 'height') {
    const obj = pickOne(HEIGHT_OBJECTS);
    const askTallest = Math.random() < 0.55;
    const heightPresets = {
      2: [92, 42],
      3: [94, 64, 36],
      4: [94, 72, 52, 32]
    };
    const heights = heightPresets[count];
    const targetVal = askTallest ? Math.max(...heights) : Math.min(...heights);
    const options = shuffle(
      heights.map((pct, i) => ({
        key: `height-${i}-${pct}`,
        isCorrect: pct === targetVal,
        pct,
        obj
      }))
    );
    return {
      type: 'height',
      count,
      prefix: '📏 找一找：哪一个',
      goalText: askTallest ? '最高 ⬆️' : '最矮 ⬇️',
      goalTone: askTallest ? 'goal-bigger' : 'goal-smaller',
      audioClip: askTallest ? 'cmp_tallest' : 'cmp_shortest',
      options
    };
  }

  if (type === 'quantity') {
    const theme = pickOne(TOKEN_THEMES);
    const askMost = Math.random() < 0.55;
    const qtyPresets = {
      2: [1, 5],
      3: [1, 3, 6],
      4: [1, 2, 4, 7]
    };
    const qtys = qtyPresets[count];
    const targetVal = askMost ? Math.max(...qtys) : Math.min(...qtys);
    const options = shuffle(
      qtys.map((qty, i) => ({
        key: `qty-${i}-${qty}`,
        isCorrect: qty === targetVal,
        qty,
        emoji: theme.emoji
      }))
    );
    return {
      type: 'quantity',
      count,
      prefix: '🍓 数一数：哪一个',
      goalText: askMost ? '最多 ⬆️' : '最少 ⬇️',
      goalTone: askMost ? 'goal-bigger' : 'goal-smaller',
      audioClip: askMost ? 'cmp_most' : 'cmp_least',
      options
    };
  }

  if (type === 'color') {
    const shape = pickOne(COLOR_SHAPES);
    const pickedColors = shuffle(COLOR_PALETTE).slice(0, count);
    const targetColor = pickOne(pickedColors);
    const options = pickedColors.map((c) => ({
      key: `color-${c.id}`,
      isCorrect: c.id === targetColor.id,
      shape,
      color: c
    }));
    return {
      type: 'color',
      count,
      prefix: '🎨 找一找：哪一个是',
      goalText: `${targetColor.label}的`,
      goalColorHex: targetColor.hex,
      goalTone: 'goal-custom',
      audioClip: targetColor.audio,
      options
    };
  }

  if (type === 'shape') {
    const pickedShapes = shuffle(SHAPE_LIST).slice(0, count);
    const pickedColors = shuffle(COLOR_PALETTE).slice(0, count);
    const targetShape = pickOne(pickedShapes);
    const options = pickedShapes.map((s, idx) => ({
      key: `shape-${s.id}`,
      isCorrect: s.id === targetShape.id,
      shapeId: s.id,
      color: pickedColors[idx % pickedColors.length]
    }));
    return {
      type: 'shape',
      count,
      prefix: '🔷 找一找：哪一个是',
      goalText: targetShape.label,
      goalTone: 'goal-smaller',
      audioClip: targetShape.audio,
      options
    };
  }

  if (type === 'thickness') {
    const kind = Math.random() < 0.6 ? 'crayon' : 'trunk';
    const color = pickOne(COLOR_PALETTE);
    const askThickest = Math.random() < 0.55;
    const widthPresets = {
      2: [52, 12],
      3: [54, 28, 10],
      4: [56, 36, 20, 8]
    };
    const widths = widthPresets[count];
    const targetVal = askThickest ? Math.max(...widths) : Math.min(...widths);
    const options = shuffle(
      widths.map((w, i) => ({
        key: `thick-${i}-${w}`,
        isCorrect: w === targetVal,
        widthPx: w,
        kind,
        color
      }))
    );
    return {
      type: 'thickness',
      count,
      prefix: '✏️ 比一比：哪一个',
      goalText: askThickest ? '最粗 ⬆️' : '最细 ⬇️',
      goalTone: askThickest ? 'goal-bigger' : 'goal-smaller',
      audioClip: askThickest ? 'cmp_thickest' : 'cmp_thinnest',
      options
    };
  }

  // Straight vs Curved line (unique answer for 2, 3, or 4 choices!)
  const askStraight = Math.random() < 0.5;
  const lineColors = shuffle(['#FF4F93', '#1EA7FF', '#2FD668', '#FF8A24', '#9B5CFF']);
  const options = shuffle(
    Array.from({ length: count }).map((_, i) => {
      const isTarget = i === 0;
      const isCurved = askStraight ? !isTarget : isTarget;
      return {
        key: `line-${i}-${isCurved ? 'c' : 's'}`,
        isCorrect: isTarget,
        isCurved,
        variant: i,
        colorHex: lineColors[i % lineColors.length]
      };
    })
  );
  return {
    type: 'line',
    count,
    prefix: '〰️ 找一找：哪一条是',
    goalText: askStraight ? '直线 ➖' : '弯弯的线 〰️',
    goalTone: askStraight ? 'goal-smaller' : 'goal-bigger',
    audioClip: askStraight ? 'cmp_straight' : 'cmp_curved',
    options
  };
}

export function MathModule({ onEarnStar }) {
  const [mode, setMode] = useState('learn'); // 'learn' | 'quiz' | 'compare'
  const [selectedNum, setSelectedNum] = useState(3);
  const [countedIndices, setCountedIndices] = useState([]);

  // Counting quiz state
  const [quiz, setQuiz] = useState(() => buildQuizQuestion());
  const [quizCounted, setQuizCounted] = useState([]);
  const [quizStatus, setQuizStatus] = useState('idle');
  const [quizFeedback, setQuizFeedback] = useState('');

  // Multi-dimension, multi-choice compare state
  const [compareTypeFilter, setCompareTypeFilter] = useState('all');
  const [choiceMode, setChoiceMode] = useState('auto');
  const [compareQ, setCompareQ] = useState(() => buildCompareQuestion('all', 'auto'));
  const [compareStatus, setCompareStatus] = useState('idle');
  const [compareWrongKey, setCompareWrongKey] = useState(null);
  const [compareFeedback, setCompareFeedback] = useState('');

  const learnTheme = TOKEN_THEMES[(selectedNum - 1) % TOKEN_THEMES.length];
  const autoNextTimerRef = useRef(null);
  const autoNextUnsubRef = useRef(null);

  const clearAutoNextTimer = () => {
    if (autoNextUnsubRef.current) {
      autoNextUnsubRef.current();
      autoNextUnsubRef.current = null;
    }
    if (autoNextTimerRef.current) {
      clearTimeout(autoNextTimerRef.current);
      autoNextTimerRef.current = null;
    }
  };

  const scheduleAfterPraise = (callback, fallbackMs = 1800) => {
    clearAutoNextTimer();
    const runAfterPause = (delayMs) => {
      autoNextTimerRef.current = setTimeout(() => {
        autoNextTimerRef.current = null;
        callback();
      }, delayMs);
    };
    if (isVoiceEnabled() && isSpeechPlaying()) {
      const unsub = onSpeechEnded(() => {
        if (autoNextUnsubRef.current === unsub) {
          autoNextUnsubRef.current = null;
        }
        unsub();
        runAfterPause(450);
      });
      autoNextUnsubRef.current = unsub;
    } else {
      runAfterPause(fallbackMs);
    }
  };

  const loadNewCompare = (typeF, choiceM, prevT = null) => {
    clearAutoNextTimer();
    const next = buildCompareQuestion(typeF, choiceM, prevT);
    setCompareQ(next);
    setCompareStatus('idle');
    setCompareWrongKey(null);
    setCompareFeedback('');
    playClip(next.audioClip);
  };

  // Preload lightweight watercolor WebP images on mount for instant Compare Size switching
  useEffect(() => {
    SIZE_OBJECTS.forEach((obj) => {
      if (obj.image) {
        const img = new Image();
        img.decoding = 'async';
        img.src = obj.image;
      }
    });
  }, []);

  useEffect(() => {
    clearAutoNextTimer();
    if (mode === 'quiz') {
      const next = buildQuizQuestion();
      setQuiz(next);
      setQuizCounted([]);
      setQuizStatus('idle');
      setQuizFeedback('');
      playClip(`math_ask_${next.theme.id}`);
    } else if (mode === 'compare') {
      loadNewCompare(compareTypeFilter, choiceMode, null);
    } else {
      stopSpeech();
    }
    return () => {
      clearAutoNextTimer();
      stopSpeech();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode]);

  const handleSelectNumber = (n) => {
    playPop();
    setSelectedNum(n);
    setCountedIndices([]);
    playClip(`learn_${n}`);
  };

  const handleTapLearnToken = (idx) => {
    playPop();
    setCountedIndices((prev) => {
      if (prev.includes(idx)) return prev;
      const next = [...prev, idx];
      const countNow = next.length;
      if (countNow === selectedNum) {
        playSuccess();
        playClipSequence([`num_${countNow}`, `count_done_${selectedNum}`], 160);
      } else {
        playClip(`num_${countNow}`);
      }
      return next;
    });
  };

  const handleTapQuizToken = (idx) => {
    playPop();
    setQuizCounted((prev) => {
      if (prev.includes(idx)) return prev;
      const next = [...prev, idx];
      playClip(`num_${next.length}`);
      return next;
    });
  };

  const handleQuizAnswer = (choice) => {
    if (quizStatus === 'correct') return;
    if (choice === quiz.answer) {
      setQuizStatus('correct');
      setQuizFeedback(`太棒啦！一共有 ${quiz.answer} ${quiz.theme.unit}！`);
      playSuccess();
      playClip(`praise_${Math.floor(Math.random() * 3)}`);
      onEarnStar();
      scheduleAfterPraise(() => {
        const next = buildQuizQuestion();
        setQuiz(next);
        setQuizCounted([]);
        setQuizStatus('idle');
        setQuizFeedback('');
        playClip(`math_ask_${next.theme.id}`);
      }, 2000);
    } else {
      setQuizStatus('wrong');
      setQuizFeedback('再点一点图案，跟着一起数一遍看看哦～');
      playGentleNudge();
      playClip(`retry_${Math.floor(Math.random() * 2)}`);
    }
  };

  const handleComparePick = (opt) => {
    if (compareStatus === 'correct') return;
    if (opt.isCorrect) {
      setCompareStatus('correct');
      setCompareWrongKey(null);
      setCompareFeedback('太棒啦，一眼就找对啦！');
      playSuccess();
      playClip(`praise_${Math.floor(Math.random() * 3)}`);
      onEarnStar();
      scheduleAfterPraise(() => {
        loadNewCompare(compareTypeFilter, choiceMode, compareQ.type);
      }, 1800);
    } else {
      setCompareStatus('wrong');
      setCompareWrongKey(opt.key);
      setCompareFeedback('再仔细看看哦，一定能找到正确答案的～');
      playGentleNudge();
      playClip('cmp_retry');
      setTimeout(() => setCompareWrongKey(null), 700);
    }
  };

  const renderCompareOptionVisual = (opt) => {
    if (compareQ.type === 'size') {
      return (
        <div className="compare-pic-stage">
          <div
            className="compare-pic-wrap"
            style={{ width: `${opt.pct}%`, height: `${opt.pct}%` }}
          >
            <ObjectArt obj={opt.obj} />
          </div>
        </div>
      );
    }

    if (compareQ.type === 'height') {
      return (
        <div className="compare-pic-stage height-stage">
          <div className="height-ground-line" />
          <div
            className="compare-pic-wrap height-wrap"
            style={{ height: `${opt.pct}%`, width: `${Math.min(92, opt.pct + 8)}%` }}
          >
            <ObjectArt obj={opt.obj} />
          </div>
        </div>
      );
    }

    if (compareQ.type === 'quantity') {
      return (
        <div className="compare-pic-stage qty-stage">
          <div className="qty-grid">
            {Array.from({ length: opt.qty }).map((_, idx) => (
              <span key={idx} className="qty-emoji">
                {opt.emoji}
              </span>
            ))}
          </div>
        </div>
      );
    }

    if (compareQ.type === 'color') {
      return (
        <div className="compare-pic-stage">
          <ColorShapeVisual
            shape={opt.shape}
            colorHex={opt.color.hex}
            darkHex={opt.color.dark}
          />
        </div>
      );
    }

    if (compareQ.type === 'shape') {
      return (
        <div className="compare-pic-stage">
          <ShapeVisual
            shapeId={opt.shapeId}
            colorHex={opt.color.hex}
            darkHex={opt.color.dark}
          />
        </div>
      );
    }

    if (compareQ.type === 'thickness') {
      return (
        <div className="compare-pic-stage">
          <ThicknessVisual
            kind={opt.kind}
            widthPx={opt.widthPx}
            colorHex={opt.color.hex}
            darkHex={opt.color.dark}
          />
        </div>
      );
    }

    return (
      <div className="compare-pic-stage">
        <LineVisual
          isCurved={opt.isCurved}
          variant={opt.variant}
          colorHex={opt.colorHex}
        />
      </div>
    );
  };

  return (
    <section className="module-panel">
      <div className="module-toolbar">
        <div className="segment-group" role="tablist">
          <button
            className={`segment-btn ${mode === 'learn' ? 'active' : ''}`}
            onClick={() => {
              playPop();
              setMode('learn');
            }}
          >
            🌟 认数字
          </button>
          <button
            className={`segment-btn ${mode === 'quiz' ? 'active' : ''}`}
            onClick={() => {
              playPop();
              setMode('quiz');
            }}
          >
            🧮 数一数
          </button>
          <button
            className={`segment-btn ${mode === 'compare' ? 'active' : ''}`}
            onClick={() => {
              playPop();
              setMode('compare');
            }}
          >
            ⚖️ 比大小
          </button>
        </div>

        <span style={{ fontSize: '14px', fontWeight: 700, color: '#4b617a' }}>
          {mode === 'compare'
            ? '支持大小、高低、多少、颜色、形状、粗细、弯直与 2~4 选 1！'
            : '点一点图案，可以跟着一起报数哦～'}
        </span>
      </div>

      {mode === 'learn' && (
        <>
          <div className="number-strip" aria-label="选择数字">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
              <button
                key={n}
                className={`num-pill ${selectedNum === n ? 'active' : ''}`}
                onClick={() => handleSelectNumber(n)}
              >
                {n}
              </button>
            ))}
          </div>

          <div className="math-stage">
            <div
              className="big-number-card"
              onClick={() => {
                playPop();
                playClip(`learn_${selectedNum}`);
              }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && playClip(`learn_${selectedNum}`)}
            >
              <span className="big-number-digit">{selectedNum}</span>
              <span className="big-number-word">
                🔊 {COUNT_WORDS[selectedNum]}
                {learnTheme.unit}
              </span>
            </div>

            <div className="counting-board">
              {Array.from({ length: selectedNum }).map((_, idx) => {
                const order = countedIndices.indexOf(idx);
                const isCounted = order !== -1;
                return (
                  <button
                    key={`${selectedNum}-${idx}`}
                    className={`count-token ${isCounted ? 'counted' : ''}`}
                    onClick={() => handleTapLearnToken(idx)}
                  >
                    <span>{learnTheme.emoji}</span>
                    {isCounted && (
                      <span className="count-order-badge">{order + 1}</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </>
      )}

      {mode === 'quiz' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div className="quiz-banner">
            <div>
              <p className="quiz-question">
                🧮 数一数：这里一共有几{quiz.theme.unit}呀？
              </p>
              <div className="quiz-feedback">{quizFeedback || '\u00A0'}</div>
            </div>
            <button
              className="speak-again-btn"
              onClick={() => {
                playPop();
                playClip(`math_ask_${quiz.theme.id}`);
              }}
            >
              🔊 再听一遍
            </button>
          </div>

          <div className="counting-board">
            {Array.from({ length: quiz.answer }).map((_, idx) => {
              const order = quizCounted.indexOf(idx);
              const isCounted = order !== -1;
              return (
                <button
                  key={idx}
                  className={`count-token ${isCounted ? 'counted' : ''}`}
                  onClick={() => handleTapQuizToken(idx)}
                >
                  <span>{quiz.theme.emoji}</span>
                  {isCounted && (
                    <span className="count-order-badge">{order + 1}</span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="answer-bubbles">
            {quiz.choices.map((choice, idx) => (
              <button
                key={choice}
                className={`answer-bubble answer-bubble-${idx % 3} ${
                  quizStatus === 'correct' && choice === quiz.answer ? 'correct' : ''
                }`}
                onClick={() => handleQuizAnswer(choice)}
              >
                {choice}
              </button>
            ))}
          </div>
        </div>
      )}

      {mode === 'compare' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Compact parent/kid controls for dimension & 2/3/4 choices */}
          <div className="compare-filter-bar">
            <div className="filter-pill-row">
              {COMPARE_TYPES.map((t) => (
                <button
                  key={t.id}
                  className={`mini-filter-pill ${compareTypeFilter === t.id ? 'active' : ''}`}
                  onClick={() => {
                    playPop();
                    setCompareTypeFilter(t.id);
                    loadNewCompare(t.id, choiceMode, null);
                  }}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="filter-pill-row">
              {CHOICE_MODES.map((m) => (
                <button
                  key={m.id}
                  className={`mini-choice-pill ${choiceMode === m.id ? 'active' : ''}`}
                  onClick={() => {
                    playPop();
                    setChoiceMode(m.id);
                    loadNewCompare(compareTypeFilter, m.id, null);
                  }}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <div className="quiz-banner">
            <div>
              <p className="quiz-question">
                {compareQ.prefix}
                <span
                  className={`compare-goal-chip ${compareQ.goalTone}`}
                  style={
                    compareQ.goalColorHex
                      ? {
                          background: compareQ.goalColorHex,
                          color: compareQ.goalColorHex === '#FFD426' ? '#633300' : '#FFFFFF',
                          boxShadow: '0 3px 0 rgba(0,0,0,0.18)'
                        }
                      : undefined
                  }
                >
                  {compareQ.goalText}
                </span>
                呀？
              </p>
              <div className="quiz-feedback">{compareFeedback || '\u00A0'}</div>
            </div>
            <button
              className="speak-again-btn"
              onClick={() => {
                playPop();
                playClip(compareQ.audioClip);
              }}
            >
              🔊 再听一遍
            </button>
          </div>

          <div className={`compare-multi-grid choices-${compareQ.count}`}>
            {compareQ.options.map((opt, idx) => {
              const isCorrect = compareStatus === 'correct' && opt.isCorrect;
              const isWrong = compareWrongKey === opt.key;
              return (
                <button
                  key={opt.key}
                  className={`compare-side-card compare-palette-${idx % 4} ${
                    isCorrect ? 'correct' : ''
                  } ${isWrong ? 'wobble' : ''}`}
                  onClick={() => handleComparePick(opt)}
                >
                  {renderCompareOptionVisual(opt)}
                  <span className="compare-tap-hint">
                    {isCorrect ? '✨ 答对啦！' : '点我选这个'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
