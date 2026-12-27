import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CATEGORIES, ITEMS } from '../data/items';
import { WatercolorFallback } from './WatercolorFallback';
import {
  playClip,
  playClipSequence,
  playGentleNudge,
  playPop,
  playSuccess,
  stopSpeech
} from '../utils/sound';

export function RecognitionModule({ onEarnStar }) {
  const [activeCategory, setActiveCategory] = useState('construction');
  const [mode, setMode] = useState('explore'); // 'explore' | 'quiz'
  const [speakingId, setSpeakingId] = useState(null);
  const speakTimerRef = useRef(null);

  const highlightSpeaking = (id, durationMs) => {
    if (speakTimerRef.current) clearTimeout(speakTimerRef.current);
    setSpeakingId(id);
    speakTimerRef.current = setTimeout(() => {
      setSpeakingId((prev) => (prev === id ? null : prev));
      speakTimerRef.current = null;
    }, durationMs);
  };

  // Quiz state
  const [quizTarget, setQuizTarget] = useState(null);
  const [quizOptions, setQuizOptions] = useState([]);
  const [quizStatus, setQuizStatus] = useState('idle'); // 'idle' | 'correct' | 'wrong'
  const [wrongId, setWrongId] = useState(null);
  const [feedback, setFeedback] = useState('');

  const categoryItems = useMemo(
    () => ITEMS.filter((item) => item.categoryId === activeCategory),
    [activeCategory]
  );

  const generateQuestion = (pool) => {
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    const options = shuffled.slice(0, Math.min(3, shuffled.length));
    const target = options[Math.floor(Math.random() * options.length)];
    setQuizOptions(options);
    setQuizTarget(target);
    setQuizStatus('idle');
    setWrongId(null);
    setFeedback('');
    playClip(`quiz_find_${target.id}`);
  };

  useEffect(() => {
    if (mode === 'quiz') {
      generateQuestion(categoryItems);
    } else {
      stopSpeech();
    }
    return () => {
      if (speakTimerRef.current) clearTimeout(speakTimerRef.current);
      stopSpeech();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, activeCategory]);

  const handleCardSpeak = (item) => {
    playPop();
    highlightSpeaking(item.id, 3400);
    playClipSequence([`item_${item.id}_full`, `item_${item.id}_en`], 280);
  };

  const handleQuizPick = (item) => {
    if (!quizTarget || quizStatus === 'correct') return;

    if (item.id === quizTarget.id) {
      setQuizStatus('correct');
      setWrongId(null);
      setFeedback(`太棒啦！这就是 ${quizTarget.nameZh} (${quizTarget.nameEn})！`);
      playSuccess();
      playClipSequence([`quiz_yes_${quizTarget.id}`, `item_${quizTarget.id}_en`], 220);
      onEarnStar();
      setTimeout(() => {
        generateQuestion(categoryItems);
      }, 2400);
    } else {
      setWrongId(item.id);
      setQuizStatus('wrong');
      setFeedback(`这是${item.nameZh}哦，再找找${quizTarget.nameZh}在哪里呀～`);
      playGentleNudge();
      playClip(`quiz_no_${item.id}`);
      setTimeout(() => setWrongId(null), 550);
    }
  };

  const renderArtwork = (item, isSpeaking = false) => (
    <div className="art-frame">
      {item.image ? (
        <img src={item.image} alt={item.nameZh} />
      ) : (
        <WatercolorFallback id={item.id} />
      )}
      {isSpeaking && (
        <span className="speaking-wave-badge" aria-hidden="true">
          <span className="wave-bar" />
          <span className="wave-bar" />
          <span className="wave-bar" />
        </span>
      )}
    </div>
  );

  return (
    <section className="module-panel">
      <div className="module-toolbar">
        <div className="segment-group" role="tablist">
          <button
            className={`segment-btn ${mode === 'explore' ? 'active' : ''}`}
            onClick={() => {
              playPop();
              setMode('explore');
            }}
          >
            📖 点读认知
          </button>
          <button
            className={`segment-btn ${mode === 'quiz' ? 'active' : ''}`}
            onClick={() => {
              playPop();
              setMode('quiz');
            }}
          >
            🔍 找一找游戏
          </button>
        </div>

        <span style={{ fontSize: '14px', fontWeight: 700, color: '#4b617a' }}>
          点卡片听真人感中英双语和趣味介绍哦～
        </span>
      </div>

      <div className="category-tabs" role="tablist" aria-label="物品分类">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            className={`cat-tab cat-${cat.id} ${activeCategory === cat.id ? 'active' : ''}`}
            onClick={() => {
              playPop();
              setActiveCategory(cat.id);
              if (mode === 'explore') {
                playClip(`cat_${cat.id}`);
              }
            }}
          >
            <span>{cat.icon}</span>
            <span>{cat.label}</span>
          </button>
        ))}
      </div>

      {mode === 'explore' ? (
        <div className="cards-grid">
          {categoryItems.map((item) => (
            <div
              key={item.id}
              className={`item-card ${speakingId === item.id ? 'speaking' : ''}`}
              onClick={() => handleCardSpeak(item)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && handleCardSpeak(item)}
              style={{ cursor: 'pointer' }}
            >
              {renderArtwork(item, speakingId === item.id)}
              <h3 className="item-name-zh">{item.nameZh}</h3>
              <p className="item-desc">{item.descZh}</p>
              <div className="bilingual-actions">
                <button
                  className="lang-btn lang-btn-zh"
                  onClick={(e) => {
                    e.stopPropagation();
                    playPop();
                    highlightSpeaking(item.id, 1300);
                    playClip(`item_${item.id}_zh`);
                  }}
                >
                  🔊 中文
                </button>
                <button
                  className="lang-btn lang-btn-en"
                  onClick={(e) => {
                    e.stopPropagation();
                    playPop();
                    highlightSpeaking(item.id, 1300);
                    playClip(`item_${item.id}_en`);
                  }}
                >
                  🔤 {item.nameEn}
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          {quizTarget && (
            <div className="quiz-banner">
              <div>
                <p className="quiz-question">
                  🔍 请找一找：哪一个是「{quizTarget.nameZh}」({quizTarget.nameEn})？
                </p>
                <div className="quiz-feedback">{feedback || '\u00A0'}</div>
              </div>
              <button
                className="speak-again-btn"
                onClick={() => {
                  playPop();
                  playClipSequence([`quiz_find_${quizTarget.id}`, `item_${quizTarget.id}_en`], 240);
                }}
              >
                🔊 再听一遍
              </button>
            </div>
          )}

          <div className="cards-grid">
            {quizOptions.map((item) => {
              const isCorrect =
                quizStatus === 'correct' && quizTarget?.id === item.id;
              const isWrong = wrongId === item.id;
              return (
                <button
                  key={item.id}
                  className={`item-card ${isCorrect ? 'correct' : ''} ${
                    isWrong ? 'wobble' : ''
                  }`}
                  onClick={() => handleQuizPick(item)}
                >
                  {renderArtwork(item)}
                  <span
                    style={{
                      fontSize: '16px',
                      fontWeight: 800,
                      color: '#4b617a',
                      marginTop: '4px'
                    }}
                  >
                    {isCorrect ? `✨ ${item.nameZh} · ${item.nameEn}` : '点我选这个'}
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
