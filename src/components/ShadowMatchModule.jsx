import React, { useEffect, useRef, useState } from 'react';
import { SHADOW_ITEMS, ShadowMatchArt } from './ShadowMatchArt';
import { playGentleNudge, playPop, playSuccess } from '../utils/sound';

const CATEGORIES = [
  { id: 'all', label: '🌈 全部' },
  { id: 'animal', label: '🐾 小动物' },
  { id: 'vehicle', label: '🚀 交通' },
  { id: 'daily', label: '🍎 生活' }
];

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildShadowQuestion(category, choiceCount, prevTargetId = null) {
  const pool =
    category === 'all'
      ? SHADOW_ITEMS
      : SHADOW_ITEMS.filter((item) => item.category === category);

  const candidates = pool.filter((item) => item.id !== prevTargetId);
  const target =
    (candidates.length > 0 ? candidates : pool)[
      Math.floor(Math.random() * (candidates.length > 0 ? candidates.length : pool.length))
    ];

  // Fill distractors preferentially from same category, then from full pool if needed
  const sameCatOthers = shuffle(pool.filter((item) => item.id !== target.id));
  const restOthers = shuffle(
    SHADOW_ITEMS.filter(
      (item) => item.id !== target.id && !sameCatOthers.some((s) => s.id === item.id)
    )
  );
  const distractors = [...sameCatOthers, ...restOthers].slice(0, choiceCount - 1);

  return {
    target,
    options: shuffle([target, ...distractors])
  };
}

export function ShadowMatchModule({ onEarnStar }) {
  const [category, setCategory] = useState('all');
  const [choiceCount, setChoiceCount] = useState(3);
  const [question, setQuestion] = useState(() => buildShadowQuestion('all', 3));
  const [status, setStatus] = useState('idle'); // 'idle' | 'correct'
  const [wrongId, setWrongId] = useState(null);
  const [streak, setStreak] = useState(0);
  const nextTimerRef = useRef(null);

  const clearNextTimer = () => {
    if (nextTimerRef.current) {
      clearTimeout(nextTimerRef.current);
      nextTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearNextTimer();
  }, []);

  const loadNext = (cat = category, count = choiceCount, prevId = question.target.id) => {
    clearNextTimer();
    setQuestion(buildShadowQuestion(cat, count, prevId));
    setStatus('idle');
    setWrongId(null);
  };

  const handleCategoryChange = (cat) => {
    playPop();
    setCategory(cat);
    loadNext(cat, choiceCount, null);
  };

  const handleChoiceCountChange = (cnt) => {
    playPop();
    setChoiceCount(cnt);
    loadNext(category, cnt, question.target.id);
  };

  const handleSelectOption = (item) => {
    if (status === 'correct') return;

    if (item.id === question.target.id) {
      playSuccess();
      setStatus('correct');
      setWrongId(null);
      setStreak((s) => s + 1);
      onEarnStar?.();

      clearNextTimer();
      nextTimerRef.current = setTimeout(() => {
        loadNext(category, choiceCount, item.id);
      }, 1750);
    } else {
      playGentleNudge();
      setWrongId(item.id);
      setStreak(0);
      setTimeout(() => {
        setWrongId((prev) => (prev === item.id ? null : prev));
      }, 650);
    }
  };

  return (
    <section className="module-panel shadow-module">
      <div className="module-toolbar">
        <div className="segment-group" role="tablist" aria-label="影子分类">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              className={`segment-btn ${category === cat.id ? 'active' : ''}`}
              onClick={() => handleCategoryChange(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="shadow-toolbar-right">
          <div className="segment-group shadow-diff-group" role="group" aria-label="选项数量">
            {[3, 4].map((cnt) => (
              <button
                key={cnt}
                className={`segment-btn ${choiceCount === cnt ? 'active' : ''}`}
                onClick={() => handleChoiceCountChange(cnt)}
              >
                {cnt} 选 1
              </button>
            ))}
          </div>

          <button
            className="shadow-refresh-btn"
            onClick={() => {
              playPop();
              loadNext(category, choiceCount, question.target.id);
            }}
          >
            🔄 换一题
          </button>
        </div>
      </div>

      {/* Fixed-height prompt / status banner (zero layout shift) */}
      <div className={`shadow-banner ${status === 'correct' ? 'is-success' : ''}`}>
        <span className="shadow-banner-text">
          {status === 'correct'
            ? `🎉 答对啦！这是「${question.target.name}」的影子！`
            : wrongId
            ? '👀 再仔细看看影子的轮廓哦～'
            : '🔍 猜一猜，下面哪一个是它的影子呀？'}
        </span>
        {streak > 0 && <span className="shadow-streak-pill">🔥 连对 {streak} 题</span>}
      </div>

      {/* Mystery Shadow Spotlight Stage */}
      <div className="shadow-stage-wrap">
        <div
          className={`shadow-mystery-card ${status === 'correct' ? 'revealed' : ''}`}
          style={{
            backgroundColor: status === 'correct' ? question.target.bg : '#F2F8FF'
          }}
        >
          <span className="shadow-mystery-tag">
            {status === 'correct' ? `✨ ${question.target.name}` : '❓ 神秘影子'}
          </span>
          <div className="shadow-mystery-art">
            <ShadowMatchArt
              id={question.target.id}
              silhouette={status !== 'correct'}
            />
          </div>
        </div>
      </div>

      {/* Steady Choice Cards (zero jump on click) */}
      <div
        className={`shadow-choices-grid ${choiceCount === 4 ? 'cols-4' : 'cols-3'}`}
        role="group"
        aria-label="选择正确的物品"
      >
        {question.options.map((item) => {
          const isCorrectCard = status === 'correct' && item.id === question.target.id;
          const isWrongCard = wrongId === item.id;

          return (
            <button
              key={item.id}
              className={`shadow-choice-card ${isCorrectCard ? 'is-correct' : ''} ${
                isWrongCard ? 'is-wrong' : ''
              }`}
              style={{ backgroundColor: item.bg }}
              onClick={() => handleSelectOption(item)}
            >
              <div className="shadow-choice-art">
                <ShadowMatchArt id={item.id} silhouette={false} />
              </div>
              <span className="shadow-choice-name">{item.name}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
