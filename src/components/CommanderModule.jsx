import React, { useEffect, useRef, useState } from 'react';
import {
  playClip,
  playGentleNudge,
  playPop,
  playStarChime,
  playSuccess,
  stopSpeech
} from '../utils/sound';

const SEQUENCE_STORIES = [
  {
    id: 'sunflower',
    title: '种一朵向日葵',
    icon: '🌻',
    audio: 'cmd_topic_0',
    steps: [
      { id: 's1', icon: '🕳️🌱', label: '挖小坑放种子', tint: '#FFF2CC' },
      { id: 's2', icon: '🚿☀️', label: '浇浇水晒太阳', tint: '#E1F5FE' },
      { id: 's3', icon: '🌿✨', label: '长出嫩绿小芽', tint: '#E5FCE9' },
      { id: 's4', icon: '🌻💛', label: '开出大向日葵', tint: '#FFECC7' }
    ]
  },
  {
    id: 'brush',
    title: '早晨刷牙洗脸',
    icon: '🪥',
    audio: 'cmd_topic_1',
    steps: [
      { id: 'b1', icon: '🪥💧', label: '挤上一点牙膏', tint: '#E1F5FE' },
      { id: 'b2', icon: '😁🫧', label: '上下认真刷牙', tint: '#F0E6FF' },
      { id: 'b3', icon: '🥤💦', label: '咕噜咕噜漱口', tint: '#E4FBF0' },
      { id: 'b4', icon: '🧼😊', label: '洗脸擦干笑哈哈', tint: '#FFF2D6' }
    ]
  },
  {
    id: 'sandwich',
    title: '动手做三明治',
    icon: '🥪',
    audio: 'cmd_topic_2',
    steps: [
      { id: 'w1', icon: '🍞', label: '先放一片面包', tint: '#FFF2CC' },
      { id: 'w2', icon: '🥬🍳', label: '铺上生菜和蛋', tint: '#E5FCE9' },
      { id: 'w3', icon: '🥪', label: '盖上另一片面包', tint: '#FFE7CC' },
      { id: 'w4', icon: '😋✨', label: '啊呜一口真香', tint: '#FFE4EE' }
    ]
  },
  {
    id: 'tower',
    title: '盖起高楼大厦',
    icon: '🏗️',
    audio: 'cmd_topic_3',
    steps: [
      { id: 't1', icon: '📐🚜', label: '画蓝图挖基坑', tint: '#FFF2CC' },
      { id: 't2', icon: '🔨🚚', label: '打深桩灌水泥', tint: '#E8F2FF' },
      { id: 't3', icon: '🏗️🪜', label: '塔吊搭起钢架', tint: '#F0E6FF' },
      { id: 't4', icon: '🏢✨', label: '装好玻璃完工', tint: '#E4FBF0' }
    ]
  },
  {
    id: 'apple',
    title: '吃苹果前做什么',
    icon: '🍎',
    audio: 'cmd_topic_4',
    steps: [
      { id: 'a1', icon: '🧼🫧', label: '先把小手洗干净', tint: '#E1F5FE' },
      { id: 'a2', icon: '🚿🍎', label: '冲一冲红苹果', tint: '#FFE6EC' },
      { id: 'a3', icon: '😋🍎', label: '咔嚓咔嚓吃苹果', tint: '#E5FCE9' }
    ]
  },
  {
    id: 'rain',
    title: '小雨滴的旅行',
    icon: '🌧️',
    audio: 'cmd_topic_5',
    steps: [
      { id: 'r1', icon: '☀️💧', label: '太阳晒暖小水滴', tint: '#FFF2CC' },
      { id: 'r2', icon: '☁️⬆️', label: '飘上天空变成云', tint: '#E3F4FF' },
      { id: 'r3', icon: '🌧️💦', label: '哗啦哗啦下起雨', tint: '#EDE7FF' },
      { id: 'r4', icon: '🌷🌈', label: '滋润草地和小花', tint: '#E5FCE9' }
    ]
  }
];

const PATH_LEVELS = [
  {
    id: 1,
    title: '第 1 关 · 直走拿星星',
    cols: 4,
    rows: 3,
    vehicle: '🚜',
    goalIcon: '⭐',
    start: [0, 1],
    goal: [3, 1],
    obstacles: [
      { x: 1, y: 0, icon: '🌲' },
      { x: 2, y: 2, icon: '🌲' }
    ],
    hint: '点 3 次「向右 ➡️」就能拿到小星星啦！'
  },
  {
    id: 2,
    title: '第 2 关 · 转弯摘草莓',
    cols: 4,
    rows: 4,
    vehicle: '🚗',
    goalIcon: '🍓',
    start: [0, 0],
    goal: [2, 2],
    obstacles: [
      { x: 0, y: 1, icon: '🪨' },
      { x: 1, y: 1, icon: '🪨' },
      { x: 3, y: 3, icon: '🌲' }
    ],
    hint: '先向右绕过大石头，再向下走哦～'
  },
  {
    id: 3,
    title: '第 3 关 · 绕过小水坑',
    cols: 4,
    rows: 4,
    vehicle: '🚒',
    goalIcon: '⭐',
    start: [0, 3],
    goal: [3, 0],
    obstacles: [
      { x: 1, y: 3, icon: '🌊' },
      { x: 1, y: 2, icon: '🌊' },
      { x: 2, y: 1, icon: '🪨' }
    ],
    hint: '消防车先往上走，再向右拐弯就能避开水坑！'
  },
  {
    id: 4,
    title: '第 4 关 · 工地送水泥',
    cols: 5,
    rows: 4,
    vehicle: '🚚',
    goalIcon: '🏗️',
    start: [0, 2],
    goal: [4, 1],
    obstacles: [
      { x: 1, y: 2, icon: '🚧' },
      { x: 2, y: 1, icon: '🪨' },
      { x: 3, y: 2, icon: '🚧' },
      { x: 3, y: 3, icon: '🌲' }
    ],
    hint: '先往上或往下绕开路障，找到通往塔吊的路！'
  },
  {
    id: 5,
    title: '第 5 关 · 穿越大森林',
    cols: 5,
    rows: 4,
    vehicle: '🚜',
    goalIcon: '🌻',
    start: [0, 0],
    goal: [4, 3],
    obstacles: [
      { x: 1, y: 0, icon: '🌲' },
      { x: 1, y: 1, icon: '🌲' },
      { x: 3, y: 1, icon: '🪨' },
      { x: 3, y: 2, icon: '🌊' },
      { x: 2, y: 3, icon: '🚧' }
    ],
    hint: '一步步规划路线，穿过森林找到向日葵！'
  },
  {
    id: 6,
    title: '第 6 关 · 超级指挥官',
    cols: 5,
    rows: 4,
    vehicle: '🚀',
    goalIcon: '🌟',
    start: [0, 3],
    goal: [4, 0],
    obstacles: [
      { x: 1, y: 3, icon: '🪨' },
      { x: 1, y: 1, icon: '🌊' },
      { x: 2, y: 1, icon: '🌊' },
      { x: 3, y: 2, icon: '🚧' },
      { x: 3, y: 0, icon: '🪨' }
    ],
    hint: '小火箭拐几个弯就能到达终点，试试看吧！'
  }
];

const DIRECTIONS = [
  { id: 'up', label: '向上', arrow: '⬆️', dx: 0, dy: -1, color: '#1EA7FF' },
  { id: 'down', label: '向下', arrow: '⬇️', dx: 0, dy: 1, color: '#2FD668' },
  { id: 'left', label: '向左', arrow: '⬅️', dx: -1, dy: 0, color: '#FF9A2E' },
  { id: 'right', label: '向右', arrow: '➡️', dx: 1, dy: 0, color: '#FF5D9E' }
];

const DIR_MAP = Object.fromEntries(DIRECTIONS.map((d) => [d.id, d]));

function shuffleEnsureScrambled(items) {
  let arr = [...items];
  for (let tries = 0; tries < 10; tries += 1) {
    arr = [...items].sort(() => Math.random() - 0.5);
    const sameOrder = arr.every((item, idx) => item.id === items[idx].id);
    if (!sameOrder) return arr;
  }
  return [...items].reverse();
}

export function CommanderModule({ onEarnStar }) {
  const [mode, setMode] = useState('sequence'); // 'sequence' | 'path'

  // Mode 1: Step Sequencing state
  const [storyIdx, setStoryIdx] = useState(0);
  const currentStory = SEQUENCE_STORIES[storyIdx];
  const [pool, setPool] = useState(() => shuffleEnsureScrambled(SEQUENCE_STORIES[0].steps));
  const [slots, setSlots] = useState(() => Array(SEQUENCE_STORIES[0].steps.length).fill(null));
  const [wrongSlotIndices, setWrongSlotIndices] = useState([]);
  const [seqStatus, setSeqStatus] = useState('idle'); // 'idle' | 'wrong' | 'correct'
  const [seqFeedback, setSeqFeedback] = useState('');
  const [playbackSlot, setPlaybackSlot] = useState(-1);
  const seqTimersRef = useRef([]);

  // Mode 2: Command Path state
  const [levelIdx, setLevelIdx] = useState(0);
  const currentLevel = PATH_LEVELS[levelIdx];
  const [commands, setCommands] = useState([]);
  const [pos, setPos] = useState(PATH_LEVELS[0].start);
  const [isRunning, setIsRunning] = useState(false);
  const [activeCmdIdx, setActiveCmdIdx] = useState(-1);
  const [pathStatus, setPathStatus] = useState('idle'); // 'idle' | 'bump' | 'short' | 'win'
  const [pathFeedback, setPathFeedback] = useState('');
  const pathTimerRef = useRef(null);

  const clearSeqTimers = () => {
    seqTimersRef.current.forEach((t) => clearTimeout(t));
    seqTimersRef.current = [];
  };

  const clearPathTimer = () => {
    if (pathTimerRef.current) {
      clearTimeout(pathTimerRef.current);
      pathTimerRef.current = null;
    }
  };

  const loadStory = (idx, speak = true) => {
    clearSeqTimers();
    const story = SEQUENCE_STORIES[idx];
    setStoryIdx(idx);
    setPool(shuffleEnsureScrambled(story.steps));
    setSlots(Array(story.steps.length).fill(null));
    setWrongSlotIndices([]);
    setSeqStatus('idle');
    setSeqFeedback('');
    setPlaybackSlot(-1);
    if (speak) playClip(story.audio);
  };

  const loadLevel = (idx, speak = true) => {
    clearPathTimer();
    const lvl = PATH_LEVELS[idx];
    setLevelIdx(idx);
    setCommands([]);
    setPos(lvl.start);
    setIsRunning(false);
    setActiveCmdIdx(-1);
    setPathStatus('idle');
    setPathFeedback(lvl.hint);
    if (speak) playClip('cmd_path_ask');
  };

  useEffect(() => {
    clearSeqTimers();
    clearPathTimer();
    if (mode === 'sequence') {
      loadStory(storyIdx, true);
    } else {
      loadLevel(levelIdx, true);
    }
    return () => {
      clearSeqTimers();
      clearPathTimer();
      stopSpeech();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode]);

  // Mode 1 handlers
  const handlePickPoolCard = (stepObj) => {
    if (seqStatus === 'correct') return;
    const emptyIdx = slots.findIndex((s) => s === null);
    if (emptyIdx === -1) return;
    playPop();
    const nextSlots = [...slots];
    nextSlots[emptyIdx] = stepObj;
    setSlots(nextSlots);
    setPool((prev) => prev.filter((item) => item.id !== stepObj.id));
    setWrongSlotIndices((prev) => prev.filter((i) => i !== emptyIdx));
    setSeqStatus('idle');
    setSeqFeedback('');
  };

  const handleRemoveSlotCard = (slotIdx) => {
    if (seqStatus === 'correct') return;
    const removed = slots[slotIdx];
    if (!removed) return;
    playPop();
    const nextSlots = [...slots];
    nextSlots[slotIdx] = null;
    setSlots(nextSlots);
    setPool((prev) => [...prev, removed]);
    setWrongSlotIndices((prev) => prev.filter((i) => i !== slotIdx));
    setSeqStatus('idle');
    setSeqFeedback('');
  };

  const handleCheckSequence = () => {
    if (seqStatus === 'correct' || slots.some((s) => s === null)) return;
    const wrongs = [];
    slots.forEach((s, idx) => {
      if (s.id !== currentStory.steps[idx].id) wrongs.push(idx);
    });

    if (wrongs.length === 0) {
      setSeqStatus('correct');
      setWrongSlotIndices([]);
      setSeqFeedback('太棒啦！每一步都排得清清楚楚，真是个小小指挥官！');
      playSuccess();
      playClip('cmd_seq_ok');
      onEarnStar();
      clearSeqTimers();
      currentStory.steps.forEach((_, idx) => {
        const t = setTimeout(() => {
          setPlaybackSlot(idx);
          playStarChime();
        }, idx * 550);
        seqTimersRef.current.push(t);
      });
      const endT = setTimeout(() => {
        setPlaybackSlot(-1);
      }, currentStory.steps.length * 550 + 500);
      seqTimersRef.current.push(endT);
    } else {
      setSeqStatus('wrong');
      setWrongSlotIndices(wrongs);
      setSeqFeedback('红框里的步骤顺序不太对哦，点一下拿出来重新排一排吧～');
      playGentleNudge();
      playClip('cmd_seq_wrong');
    }
  };

  // Mode 2 handlers
  const handleAddCommand = (dirId) => {
    if (isRunning || pathStatus === 'win') return;
    if (commands.length >= 12) return;
    playPop();
    setCommands((prev) => [...prev, dirId]);
    if (pathStatus !== 'idle') {
      setPathStatus('idle');
      setPos(currentLevel.start);
      setPathFeedback(currentLevel.hint);
    }
  };

  const handleUndoCommand = () => {
    if (isRunning || commands.length === 0) return;
    playPop();
    setCommands((prev) => prev.slice(0, -1));
    setPathStatus('idle');
    setPos(currentLevel.start);
    setPathFeedback(currentLevel.hint);
  };

  const handleClearCommands = () => {
    if (isRunning) return;
    playPop();
    setCommands([]);
    setPathStatus('idle');
    setPos(currentLevel.start);
    setActiveCmdIdx(-1);
    setPathFeedback(currentLevel.hint);
  };

  const handleRunCommands = () => {
    if (isRunning || commands.length === 0) return;
    clearPathTimer();
    setIsRunning(true);
    setPathStatus('idle');
    setPathFeedback('出发啦！看看小车按你的指令怎么走～');
    setPos(currentLevel.start);
    setActiveCmdIdx(-1);

    let cx = currentLevel.start[0];
    let cy = currentLevel.start[1];

    const stepForward = (idx) => {
      if (idx >= commands.length) {
        setIsRunning(false);
        setActiveCmdIdx(-1);
        if (cx === currentLevel.goal[0] && cy === currentLevel.goal[1]) {
          setPathStatus('win');
          setPathFeedback('太棒啦！小车按你的指令顺利到达终点啦！');
          playSuccess();
          playClip('cmd_path_ok');
          onEarnStar();
        } else {
          setPathStatus('short');
          setPathFeedback('还差一点点就到终点啦，再多加几步指令试试看！');
          playGentleNudge();
          playClip('cmd_path_short');
        }
        return;
      }

      setActiveCmdIdx(idx);
      const dir = DIR_MAP[commands[idx]];
      const nx = cx + dir.dx;
      const ny = cy + dir.dy;
      const outOfBounds = nx < 0 || ny < 0 || nx >= currentLevel.cols || ny >= currentLevel.rows;
      const hitObstacle = currentLevel.obstacles.some((o) => o.x === nx && o.y === ny);

      if (outOfBounds || hitObstacle) {
        setIsRunning(false);
        setPathStatus('bump');
        setPathFeedback('哎呀，前面走不通啦！把多余或错的方向改一改再出发吧～');
        playGentleNudge();
        playClip('cmd_path_bump');
        return;
      }

      cx = nx;
      cy = ny;
      setPos([cx, cy]);
      playPop();

      if (cx === currentLevel.goal[0] && cy === currentLevel.goal[1]) {
        pathTimerRef.current = setTimeout(() => {
          setIsRunning(false);
          setActiveCmdIdx(-1);
          setPathStatus('win');
          setPathFeedback('太棒啦！小车按你的指令顺利到达终点啦！');
          playSuccess();
          playClip('cmd_path_ok');
          onEarnStar();
        }, 380);
        return;
      }

      pathTimerRef.current = setTimeout(() => {
        stepForward(idx + 1);
      }, 480);
    };

    pathTimerRef.current = setTimeout(() => stepForward(0), 220);
  };

  const allSlotsFilled = slots.every((s) => s !== null);

  return (
    <section className="module-panel">
      <div className="module-toolbar">
        <div className="segment-group" role="tablist">
          <button
            className={`segment-btn ${mode === 'sequence' ? 'active' : ''}`}
            onClick={() => {
              playPop();
              setMode('sequence');
            }}
          >
            📋 步骤排排看
          </button>
          <button
            className={`segment-btn ${mode === 'path' ? 'active' : ''}`}
            onClick={() => {
              playPop();
              setMode('path');
            }}
          >
            🚜 指令寻路
          </button>
        </div>

        <span style={{ fontSize: '14px', fontWeight: 700, color: '#4b617a' }}>
          {mode === 'sequence'
            ? '把打乱的步骤按 1→2→3→4 排好，锻炼拆解与逻辑顺序！'
            : '用方向箭头编排指令，指挥小车绕开障碍拿到星星！'}
        </span>
      </div>

      {mode === 'sequence' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Topic switcher */}
          <div className="compare-filter-bar">
            <div className="filter-pill-row">
              {SEQUENCE_STORIES.map((st, idx) => (
                <button
                  key={st.id}
                  className={`mini-filter-pill ${storyIdx === idx ? 'active' : ''}`}
                  onClick={() => {
                    playPop();
                    loadStory(idx, true);
                  }}
                >
                  {st.icon} {st.title}
                </button>
              ))}
            </div>
          </div>

          <div className="quiz-banner">
            <div>
              <p className="quiz-question">
                {currentStory.icon} {currentStory.title}：请按先后顺序排一排吧！
              </p>
              <div className="quiz-feedback">
                {seqFeedback || '点下面的步骤卡片，按第 1 步到最后一步填进格子哦～'}
              </div>
            </div>
            <button
              className="speak-again-btn"
              onClick={() => {
                playPop();
                playClip(currentStory.audio);
              }}
            >
              🔊 再听一遍
            </button>
          </div>

          {/* Ordered slots */}
          <div className={`cmd-slots-row cols-${slots.length}`}>
            {slots.map((item, idx) => {
              const isWrong = wrongSlotIndices.includes(idx);
              const isPlaying = playbackSlot === idx;
              return (
                <button
                  key={`slot-${idx}`}
                  className={`cmd-slot-card ${item ? 'is-filled' : 'is-empty'} ${
                    isWrong ? 'is-wrong' : ''
                  } ${seqStatus === 'correct' ? 'is-correct' : ''} ${
                    isPlaying ? 'is-playing' : ''
                  }`}
                  style={item ? { background: item.tint } : undefined}
                  onClick={() => handleRemoveSlotCard(idx)}
                >
                  <span className="cmd-step-num">第 {idx + 1} 步</span>
                  {item ? (
                    <>
                      <span className="cmd-card-emoji">{item.icon}</span>
                      <span className="cmd-card-label">{item.label}</span>
                      {seqStatus !== 'correct' && (
                        <span className="cmd-card-sub">点我拿出来</span>
                      )}
                    </>
                  ) : (
                    <span className="cmd-slot-placeholder">点下面卡片填入</span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Scrambled pool */}
          {pool.length > 0 && (
            <div className="cmd-pool-section">
              <div className="cmd-pool-title">👇 待排列的步骤卡片（点一下放入下一个空位）</div>
              <div className="cmd-pool-grid">
                {pool.map((item) => (
                  <button
                    key={item.id}
                    className="cmd-pool-card"
                    style={{ background: item.tint }}
                    onClick={() => handlePickPoolCard(item)}
                  >
                    <span className="cmd-card-emoji">{item.icon}</span>
                    <span className="cmd-card-label">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Action bar */}
          <div className="cmd-action-row">
            {seqStatus !== 'correct' ? (
              <>
                <button
                  className="mini-filter-pill"
                  onClick={() => {
                    playPop();
                    loadStory(storyIdx, false);
                  }}
                >
                  🔄 全部重排
                </button>
                <button
                  className={`cmd-primary-btn ${allSlotsFilled ? 'ready' : ''}`}
                  disabled={!allSlotsFilled}
                  onClick={handleCheckSequence}
                >
                  🚀 检查我的顺序！
                </button>
              </>
            ) : (
              <button
                className="cmd-primary-btn ready"
                onClick={() => {
                  playPop();
                  loadStory((storyIdx + 1) % SEQUENCE_STORIES.length, true);
                }}
              >
                ✨ 挑战下一关 👉
              </button>
            )}
          </div>
        </div>
      )}

      {mode === 'path' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Level selector */}
          <div className="compare-filter-bar">
            <div className="filter-pill-row">
              {PATH_LEVELS.map((lvl, idx) => (
                <button
                  key={lvl.id}
                  className={`mini-filter-pill ${levelIdx === idx ? 'active' : ''}`}
                  onClick={() => {
                    playPop();
                    loadLevel(idx, false);
                  }}
                >
                  {lvl.vehicle} {lvl.title}
                </button>
              ))}
            </div>
          </div>

          <div className="quiz-banner">
            <div>
              <p className="quiz-question">
                {currentLevel.vehicle} {currentLevel.title}：帮我走到 {currentLevel.goalIcon} 那里吧！
              </p>
              <div className="quiz-feedback">{pathFeedback}</div>
            </div>
            <button
              className="speak-again-btn"
              onClick={() => {
                playPop();
                playClip('cmd_path_ask');
              }}
            >
              🔊 再听一遍
            </button>
          </div>

          <div className="cmd-path-layout">
            {/* Grid board */}
            <div
              className="cmd-grid-board"
              style={{
                gridTemplateColumns: `repeat(${currentLevel.cols}, minmax(0, 1fr))`
              }}
            >
              {Array.from({ length: currentLevel.rows }).map((_, y) =>
                Array.from({ length: currentLevel.cols }).map((__, x) => {
                  const isVehicle = pos[0] === x && pos[1] === y;
                  const isGoal = currentLevel.goal[0] === x && currentLevel.goal[1] === y;
                  const obstacle = currentLevel.obstacles.find((o) => o.x === x && o.y === y);
                  return (
                    <div
                      key={`${x}-${y}`}
                      className={`cmd-grid-cell ${isVehicle ? 'has-vehicle' : ''} ${
                        isGoal ? 'is-goal' : ''
                      } ${obstacle ? 'has-obstacle' : ''} ${
                        isVehicle && pathStatus === 'bump' ? 'is-bump' : ''
                      }`}
                    >
                      {isVehicle ? (
                        <span className="cmd-cell-icon vehicle-icon">
                          {currentLevel.vehicle}
                        </span>
                      ) : isGoal ? (
                        <span className="cmd-cell-icon goal-icon">{currentLevel.goalIcon}</span>
                      ) : obstacle ? (
                        <span className="cmd-cell-icon">{obstacle.icon}</span>
                      ) : (
                        <span className="cmd-cell-dot" />
                      )}
                    </div>
                  );
                })
              )}
            </div>

            {/* Command panel */}
            <div className="cmd-control-panel">
              <div className="cmd-queue-box">
                <div className="cmd-queue-header">
                  <span>🧭 指令队列（最多 12 步）</span>
                  <span>{commands.length} / 12</span>
                </div>
                <div className="cmd-queue-chips">
                  {commands.length === 0 ? (
                    <span className="cmd-queue-empty">点下面箭头添加路线指令 👇</span>
                  ) : (
                    commands.map((dirId, idx) => {
                      const d = DIR_MAP[dirId];
                      return (
                        <span
                          key={`${dirId}-${idx}`}
                          className={`cmd-queue-chip ${
                            activeCmdIdx === idx ? 'is-active' : ''
                          }`}
                          style={{ background: d.color }}
                        >
                          <small>{idx + 1}</small> {d.arrow}
                        </span>
                      );
                    })
                  )}
                </div>
              </div>

              <div className="cmd-dir-pad">
                {DIRECTIONS.map((d) => (
                  <button
                    key={d.id}
                    className="cmd-dir-btn"
                    style={{ background: d.color }}
                    disabled={isRunning || pathStatus === 'win'}
                    onClick={() => handleAddCommand(d.id)}
                  >
                    <span className="cmd-dir-arrow">{d.arrow}</span>
                    <span>{d.label}</span>
                  </button>
                ))}
              </div>

              <div className="cmd-path-actions">
                <button
                  className="mini-filter-pill"
                  disabled={isRunning || commands.length === 0}
                  onClick={handleUndoCommand}
                >
                  ↩️ 撤销一步
                </button>
                <button
                  className="mini-filter-pill"
                  disabled={isRunning || commands.length === 0}
                  onClick={handleClearCommands}
                >
                  🗑️ 清空
                </button>
                {pathStatus === 'win' ? (
                  <button
                    className="cmd-primary-btn ready"
                    onClick={() => {
                      playPop();
                      loadLevel((levelIdx + 1) % PATH_LEVELS.length, false);
                    }}
                  >
                    ✨ 下一关 👉
                  </button>
                ) : (
                  <button
                    className={`cmd-primary-btn ${commands.length > 0 && !isRunning ? 'ready' : ''}`}
                    disabled={isRunning || commands.length === 0}
                    onClick={handleRunCommands}
                  >
                    {isRunning ? '🚜 行进中...' : '🚀 出发执行！'}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
