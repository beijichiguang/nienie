import React, { useEffect, useRef, useState } from 'react';
import { GAME_CATEGORIES, GAMES_CATALOG } from '../data/games';
import {
  isSpeechPlaying,
  isVoiceEnabled,
  onSpeechEnded,
  playClip,
  playGentleNudge,
  playPop,
  playStarChime,
  playSuccess,
  preloadClip,
  stopSpeech
} from '../utils/sound';

/* ---------------------------------------------------------
   Mini-Game 1: 石头剪刀布 (Rock-Paper-Scissors)
   --------------------------------------------------------- */
const RPS_CHOICES = [
  { id: 'rock', icon: '✊', label: '石头' },
  { id: 'scissors', icon: '✌️', label: '剪刀' },
  { id: 'paper', icon: '🖐️', label: '布' }
];

function MiniRpsGame({ onWin }) {
  const [mine, setMine] = useState(null);
  const [bot, setBot] = useState(null);
  const [result, setResult] = useState('选一个手势，和小星星比一局吧！');
  const [wonOnce, setWonOnce] = useState(false);

  const playRound = (choice) => {
    playPop();
    const botPick = RPS_CHOICES[Math.floor(Math.random() * RPS_CHOICES.length)];
    setMine(choice);
    setBot(botPick);
    if (choice.id === botPick.id) {
      setResult(`平手啦！都是${choice.label}，笑一笑再来一次！`);
    } else if (
      (choice.id === 'rock' && botPick.id === 'scissors') ||
      (choice.id === 'scissors' && botPick.id === 'paper') ||
      (choice.id === 'paper' && botPick.id === 'rock')
    ) {
      setResult(`耶！${choice.label}赢了${botPick.label}，你赢啦！`);
      playSuccess();
      if (!wonOnce) {
        setWonOnce(true);
        onWin();
      }
    } else {
      setResult(`这次小星星的${botPick.label}赢了，再来一局赢回来！`);
      playGentleNudge();
    }
  };

  return (
    <div className="game-mini-box">
      <div className="game-mini-title">🎯 动手试一试：和小星星猜拳！</div>
      <div className="rps-arena">
        <div className="rps-side">
          <span className="rps-who">宝宝出</span>
          <span className="rps-hand">{mine ? mine.icon : '❓'}</span>
        </div>
        <span className="rps-vs">VS</span>
        <div className="rps-side">
          <span className="rps-who">小星星出</span>
          <span className="rps-hand">{bot ? bot.icon : '⭐'}</span>
        </div>
      </div>
      <div className="game-mini-msg">{result}</div>
      <div className="rps-btn-row">
        {RPS_CHOICES.map((c) => (
          <button key={c.id} className="rps-pick-btn" onClick={() => playRound(c)}>
            <span className="rps-pick-icon">{c.icon}</span>
            <span>{c.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------
   Mini-Game 2: 一二三木头人 (Red Light / Green Light)
   --------------------------------------------------------- */
function MiniWoodmanGame({ onWin }) {
  const [phase, setPhase] = useState('go'); // 'go' | 'freeze'
  const [progress, setProgress] = useState(0);
  const [msg, setMsg] = useState('绿灯快点“跑呀跑”，红灯变木头人千万别点哦！');
  const [won, setWon] = useState(false);

  useEffect(() => {
    if (won) return undefined;
    const delay = phase === 'go' ? 2200 : 1900;
    const t = setTimeout(() => {
      setPhase((p) => (p === 'go' ? 'freeze' : 'go'));
    }, delay);
    return () => clearTimeout(t);
  }, [phase, won]);

  const handleStep = () => {
    if (won) return;
    if (phase === 'freeze') {
      playGentleNudge();
      setProgress((p) => Math.max(0, p - 1));
      setMsg('哎呀！小队长转过头看见你动啦，退回一小步，等绿灯再跑！');
      return;
    }
    playPop();
    const next = progress + 1;
    setProgress(next);
    if (next >= 5) {
      setWon(true);
      setMsg('太棒啦！你轻轻拍到小队长，学会一二三木头人啦！');
      playSuccess();
      onWin();
    } else {
      setMsg(`好快呀！已经往前跑了 ${next} / 5 步，注意看灯哦！`);
    }
  };

  return (
    <div className="game-mini-box">
      <div className="game-mini-title">🎯 动手试一试：听口令跑呀跑！</div>
      <div className={`woodman-signal ${phase === 'go' ? 'is-go' : 'is-freeze'}`}>
        <span>{phase === 'go' ? '🟢 小队长背过身：一、二、三！快跑！' : '🔴 木头人！小队长转身啦，别动！'}</span>
      </div>
      <div className="woodman-track">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div key={i} className={`woodman-cell ${i === progress ? 'is-here' : ''}`}>
            {i === progress ? '🏃' : i === 5 ? '🚩' : '·'}
          </div>
        ))}
      </div>
      <div className="game-mini-msg">{msg}</div>
      <div className="cmd-action-row">
        {!won ? (
          <button
            className={`cmd-primary-btn ready ${phase === 'freeze' ? 'woodman-warn' : ''}`}
            onClick={handleStep}
          >
            {phase === 'go' ? '🏃 往前跑一步！' : '🗿 木头人别点！'}
          </button>
        ) : (
          <button
            className="mini-filter-pill"
            onClick={() => {
              playPop();
              setProgress(0);
              setWon(false);
              setPhase('go');
              setMsg('再来玩一次！绿灯快跑，红灯定住！');
            }}
          >
            🔁 再玩一次
          </button>
        )}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------
   Mini-Game 3: 跳房子 (Hopscotch 1..6)
   --------------------------------------------------------- */
const HOP_ROWS = [
  { cells: [{ num: 6, foot: '双脚落稳！' }] },
  { cells: [{ num: 5, foot: '单脚跳！' }] },
  {
    cells: [
      { num: 3, foot: '双脚分开跳！' },
      { num: 4, foot: '双脚分开跳！' }
    ]
  },
  { cells: [{ num: 2, foot: '单脚跳！' }] },
  { cells: [{ num: 1, foot: '单脚跳！' }] }
];

function MiniHopscotchGame({ onWin }) {
  const [nextNum, setNextNum] = useState(1);
  const [msg, setMsg] = useState('从最下面的数字 1 开始，按顺序一直跳到数字 6 吧！');

  const handleHop = (cell) => {
    if (nextNum > 6) return;
    if (cell.num === nextNum) {
      playStarChime();
      const upcoming = nextNum + 1;
      setNextNum(upcoming);
      if (upcoming > 6) {
        setMsg('耶！像小兔子一样从 1 跳到 6，全部过关啦！');
        playSuccess();
        onWin();
      } else {
        setMsg(`跳进 ${cell.num} 号格子啦（${cell.foot}），下一个跳数字 ${upcoming}！`);
      }
    } else {
      playGentleNudge();
      setMsg(`要按顺序跳哦，现在先点数字 ${nextNum}！`);
    }
  };

  return (
    <div className="game-mini-box">
      <div className="game-mini-title">🎯 动手试一试：从 1 跳到 6！</div>
      <div className="hop-board">
        {HOP_ROWS.map((row, rIdx) => (
          <div key={rIdx} className="hop-row">
            {row.cells.map((cell) => {
              const done = cell.num < nextNum;
              const isTarget = cell.num === nextNum;
              return (
                <button
                  key={cell.num}
                  className={`hop-cell ${done ? 'is-done' : ''} ${isTarget ? 'is-target' : ''}`}
                  onClick={() => handleHop(cell)}
                >
                  <span className="hop-num">{cell.num}</span>
                  <span className="hop-foot">{done ? '🐰' : cell.foot.slice(0, 2)}</span>
                </button>
              );
            })}
          </div>
        ))}
      </div>
      <div className="game-mini-msg">{msg}</div>
      {nextNum > 6 && (
        <div className="cmd-action-row">
          <button
            className="mini-filter-pill"
            onClick={() => {
              playPop();
              setNextNum(1);
              setMsg('再来跳一遍，从数字 1 开始！');
            }}
          >
            🔁 再跳一遍
          </button>
        </div>
      )}
    </div>
  );
}

/* ---------------------------------------------------------
   Mini-Game 4: 井字棋 (Kid-Friendly 3x3 Tic-Tac-Toe)
   --------------------------------------------------------- */
const WIN_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

function checkTttWinner(board) {
  for (const line of WIN_LINES) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line };
    }
  }
  if (board.every(Boolean)) return { winner: 'draw', line: [] };
  return null;
}

function MiniTicTacToeGame({ onWin }) {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [result, setResult] = useState(null);
  const [msg, setMsg] = useState('宝宝画 ⭕，点任意空格子，把 3 个 ⭕ 连成一条线就赢！');
  const [wonOnce, setWonOnce] = useState(false);

  const handleCell = (idx) => {
    if (board[idx] || result) return;
    playPop();
    const next = [...board];
    next[idx] = '⭕';
    const check1 = checkTttWinner(next);
    if (check1) {
      setBoard(next);
      setResult(check1);
      if (check1.winner === '⭕') {
        setMsg('太棒啦！三个 ⭕ 连成一条直线，宝宝赢啦！');
        playSuccess();
        if (!wonOnce) {
          setWonOnce(true);
          onWin();
        }
      } else {
        setMsg('九个格子填满啦，握手平局，再来一局吧！');
      }
      return;
    }

    // Gentle friendly bot picks a random empty cell
    const empties = next.map((v, i) => (v ? -1 : i)).filter((i) => i !== -1);
    const botIdx = empties[Math.floor(Math.random() * empties.length)];
    next[botIdx] = '❌';
    const check2 = checkTttWinner(next);
    setBoard(next);
    if (check2) {
      setResult(check2);
      if (check2.winner === '❌') {
        setMsg('小星星连成一条线啦，没关系，点下面再来一局！');
        playGentleNudge();
      } else {
        setMsg('握手平局啦，再来一局吧！');
      }
    } else {
      setMsg('轮到宝宝画 ⭕ 啦，看看画在哪一格能连成一条线？');
    }
  };

  return (
    <div className="game-mini-box">
      <div className="game-mini-title">🎯 动手试一试：迷你井字棋！</div>
      <div className="ttt-grid">
        {board.map((val, idx) => {
          const isWinCell = result?.line?.includes(idx);
          return (
            <button
              key={idx}
              className={`ttt-cell ${isWinCell ? 'is-win' : ''}`}
              onClick={() => handleCell(idx)}
            >
              {val || ''}
            </button>
          );
        })}
      </div>
      <div className="game-mini-msg">{msg}</div>
      <div className="cmd-action-row">
        <button
          className="mini-filter-pill"
          onClick={() => {
            playPop();
            setBoard(Array(9).fill(null));
            setResult(null);
            setMsg('新的一局开始啦！宝宝先画 ⭕～');
          }}
        >
          🔄 重新开一局
        </button>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------
   Mini-Game 5: 老鹰捉小鸡 (Quick Rule Quiz)
   --------------------------------------------------------- */
function MiniEagleQuiz({ onWin }) {
  const [answered, setAnswered] = useState(false);
  const [wrongId, setWrongId] = useState(null);
  const [msg, setMsg] = useState('大老鹰跑过来啦！小鸡宝宝应该怎么做才安全？');

  const opts = [
    { id: 'hold', icon: '👕🐔', label: '拉紧衣角躲在鸡妈妈身后', ok: true },
    { id: 'alone', icon: '🏃💨', label: '松开手自己到处乱跑', ok: false },
    { id: 'push', icon: '🙅', label: '使劲推前面的小伙伴', ok: false }
  ];

  const pick = (o) => {
    if (answered) return;
    if (o.ok) {
      setAnswered(true);
      setWrongId(null);
      setMsg('答对啦！拉紧前面小伙伴的衣角跟着鸡妈妈躲，大老鹰就捉不到啦！');
      playSuccess();
      onWin();
    } else {
      setWrongId(o.id);
      setMsg('那样很容易摔倒或者被老鹰捉到哦，再选一次吧！');
      playGentleNudge();
      setTimeout(() => setWrongId(null), 600);
    }
  };

  return (
    <div className="game-mini-box">
      <div className="game-mini-title">🎯 规则小问答：保护小鸡！</div>
      <div className="game-mini-msg">{msg}</div>
      <div className="exp-options-grid">
        {opts.map((o) => (
          <button
            key={o.id}
            className={`exp-option-card ${answered && o.ok ? 'is-correct' : ''} ${
              wrongId === o.id ? 'is-wrong' : ''
            }`}
            onClick={() => pick(o)}
          >
            <span className="exp-option-icon">{o.icon}</span>
            <span className="exp-option-label">{o.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------
   Mini-Game 6: 丢手绢 (Spot the Handkerchief)
   --------------------------------------------------------- */
const CIRCLE_FRIENDS = [
  { id: 0, icon: '🐰', name: '小兔' },
  { id: 1, icon: '🐻', name: '小熊' },
  { id: 2, icon: '🐱', name: '小猫' },
  { id: 3, icon: '🐶', name: '小狗' },
  { id: 4, icon: '🐼', name: '熊猫' },
  { id: 5, icon: '🦊', name: '小狐狸' }
];

function MiniHandkerchiefGame({ onWin }) {
  const [hiddenAt, setHiddenAt] = useState(() => Math.floor(Math.random() * CIRCLE_FRIENDS.length));
  const [found, setFound] = useState(false);
  const [msg, setMsg] = useState('快看！小手绢 🧣 悄悄丢在哪个小伙伴身后啦？点一下找到它！');

  const pickFriend = (idx) => {
    if (found) return;
    if (idx === hiddenAt) {
      setFound(true);
      setMsg(`找到啦！手绢藏在${CIRCLE_FRIENDS[idx].name}后面，快拿起来追小伙伴吧！`);
      playSuccess();
      onWin();
    } else {
      playGentleNudge();
      setMsg(`${CIRCLE_FRIENDS[idx].name}后面没有手绢哦，仔细看看 🧣 在哪位小伙伴旁边？`);
    }
  };

  return (
    <div className="game-mini-box">
      <div className="game-mini-title">🎯 动手试一试：手绢丢在谁后面啦？</div>
      <div className="handkerchief-ring">
        {CIRCLE_FRIENDS.map((f, idx) => (
          <button
            key={f.id}
            className={`hk-friend-card ${found && idx === hiddenAt ? 'is-found' : ''}`}
            onClick={() => pickFriend(idx)}
          >
            <span className="hk-animal">{f.icon}</span>
            <span className="hk-name">{f.name}</span>
            {idx === hiddenAt && <span className="hk-cloth">🧣</span>}
          </button>
        ))}
      </div>
      <div className="game-mini-msg">{msg}</div>
      {found && (
        <div className="cmd-action-row">
          <button
            className="mini-filter-pill"
            onClick={() => {
              playPop();
              setHiddenAt(Math.floor(Math.random() * CIRCLE_FRIENDS.length));
              setFound(false);
              setMsg('手绢又藏好啦，这次在谁身后呢？');
            }}
          >
            🔁 再藏一次手绢
          </button>
        </div>
      )}
    </div>
  );
}

/* ---------------------------------------------------------
   Main GameGuideModule (Lobby + Per-Game Sub-Module View)
   --------------------------------------------------------- */
export function GameGuideModule({ onEarnStar }) {
  const [category, setCategory] = useState('all');
  const [activeGameId, setActiveGameId] = useState(null);
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);

  const activeGame = GAMES_CATALOG.find((g) => g.id === activeGameId) || null;
  const filteredGames =
    category === 'all'
      ? GAMES_CATALOG
      : GAMES_CATALOG.filter((g) => g.category === category);

  useEffect(() => () => stopSpeech(), []);

  // Preload next step voice while viewing a game sub-module
  useEffect(() => {
    if (!activeGame) return;
    const nextStep = activeGame.steps[activeStepIdx + 1];
    if (nextStep) preloadClip(nextStep.audio);
  }, [activeGame, activeStepIdx]);

  // Auto-play narration synced to actual speech end (never cuts off on iPad!)
  useEffect(() => {
    if (!autoPlay || !activeGame) return undefined;
    if (activeStepIdx >= activeGame.steps.length - 1) {
      if (isVoiceEnabled() && isSpeechPlaying()) {
        const unsub = onSpeechEnded(() => {
          unsub();
          setAutoPlay(false);
        });
        return () => unsub();
      }
      setAutoPlay(false);
      return undefined;
    }

    let timer = null;
    const advance = (delayMs) => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        timer = null;
        const nextIdx = activeStepIdx + 1;
        setActiveStepIdx(nextIdx);
        playClip(activeGame.steps[nextIdx].audio);
      }, delayMs);
    };

    if (isVoiceEnabled() && isSpeechPlaying()) {
      const unsub = onSpeechEnded(() => {
        unsub();
        advance(800);
      });
      return () => {
        unsub();
        if (timer) clearTimeout(timer);
      };
    }

    advance(isVoiceEnabled() ? 700 : 3500);
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [autoPlay, activeStepIdx, activeGame]);

  const handleOpenGame = (game) => {
    playPop();
    setActiveGameId(game.id);
    setActiveStepIdx(0);
    setAutoPlay(false);
    playClip(game.introAudio);
    if (game.steps[0]) preloadClip(game.steps[0].audio);
  };

  const handleWinMiniGame = () => {
    playClip('game_win');
    onEarnStar();
  };

  // Lobby View (Game Sub-Module Directory)
  if (!activeGame) {
    return (
      <section className="module-panel">
        <div className="module-toolbar">
          <h2 style={{ margin: 0, fontSize: '22px', fontWeight: 900 }}>
            🎮 游戏小课堂 · 学玩好玩的小游戏
          </h2>
          <span style={{ fontSize: '14px', fontWeight: 700, color: '#4b617a' }}>
            点开一个游戏，听一听怎么玩，还能动手试一试哦！
          </span>
        </div>

        <div className="compare-filter-bar">
          <div className="filter-pill-row">
            {GAME_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                className={`mini-filter-pill ${category === cat.id ? 'active' : ''}`}
                onClick={() => {
                  playPop();
                  setCategory(cat.id);
                }}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="game-lobby-grid">
          {filteredGames.map((game) => (
            <button
              key={game.id}
              className={`game-lobby-card ${game.palette}`}
              onClick={() => handleOpenGame(game)}
            >
              <div className="game-lobby-icon">{game.icon}</div>
              <h3 className="game-lobby-title">{game.title}</h3>
              <p className="game-lobby-desc">{game.shortDesc}</p>
              <div className="game-lobby-tags">
                <span>👥 {game.players}</span>
                <span>📍 {game.place}</span>
              </div>
              <span className="story-status-pill ready">▶️ 点我学怎么玩</span>
            </button>
          ))}
        </div>
      </section>
    );
  }

  // Detail View (Individual Game Sub-Module)
  return (
    <section className="module-panel">
      <div className="module-toolbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <button
            className="mini-filter-pill"
            onClick={() => {
              playPop();
              stopSpeech();
              setAutoPlay(false);
              setActiveGameId(null);
            }}
          >
            ← 返回游戏大厅
          </button>
          <span className="story-step-badge">
            {activeGame.badgeIcon} {activeGame.title}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <button
            className={`mini-choice-pill story-fixed-action ${autoPlay ? 'active' : ''}`}
            onClick={() => {
              playPop();
              if (!autoPlay) {
                setActiveStepIdx(0);
                playClip(activeGame.steps[0].audio);
                setAutoPlay(true);
              } else {
                setAutoPlay(false);
                stopSpeech();
              }
            }}
          >
            {autoPlay ? '⏸️ 暂停连播' : '▶️ 连播全部步骤'}
          </button>
        </div>
      </div>

      {/* Section 1: Game Intro Card */}
      <div className={`game-intro-banner ${activeGame.palette}`}>
        <div className="game-intro-left">
          <div className="game-intro-big-icon">{activeGame.icon}</div>
          <div>
            <h3 className="game-intro-title">{activeGame.title}</h3>
            <p className="game-intro-text">{activeGame.introText}</p>
            <div className="game-meta-chips">
              <span>👥 {activeGame.players}</span>
              <span>📍 {activeGame.place}</span>
              <span>🎒 {activeGame.props}</span>
            </div>
          </div>
        </div>
        <button
          className="speak-again-btn"
          onClick={() => {
            playPop();
            setAutoPlay(false);
            playClip(activeGame.introAudio);
          }}
        >
          🔊 听介绍
        </button>
      </div>

      {/* Section 2: 4-Step Illustrated Guide */}
      <div className="game-steps-header">🪜 怎么玩？（点任意一步都能听讲解哦）</div>
      <div className="game-steps-grid">
        {activeGame.steps.map((s, idx) => {
          const isCurrent = activeStepIdx === idx;
          return (
            <button
              key={s.num}
              className={`game-step-card ${isCurrent ? 'is-active' : ''}`}
              onClick={() => {
                playPop();
                setAutoPlay(false);
                setActiveStepIdx(idx);
                playClip(s.audio);
              }}
            >
              <span className="cmd-step-num">第 {s.num} 步</span>
              <span className="game-step-icon">{s.icon}</span>
              <strong className="game-step-title">{s.title}</strong>
              <p className="game-step-text">{s.text}</p>
              <span className="game-step-listen">🔊 点我听这一步</span>
            </button>
          );
        })}
      </div>

      {/* Section 3: Interactive Mini-Play */}
      {activeGame.id === 'rps' && <MiniRpsGame onWin={handleWinMiniGame} />}
      {activeGame.id === 'woodman' && <MiniWoodmanGame onWin={handleWinMiniGame} />}
      {activeGame.id === 'hopscotch' && <MiniHopscotchGame onWin={handleWinMiniGame} />}
      {activeGame.id === 'tictactoe' && <MiniTicTacToeGame onWin={handleWinMiniGame} />}
      {activeGame.id === 'eagle' && <MiniEagleQuiz onWin={handleWinMiniGame} />}
      {activeGame.id === 'handkerchief' && <MiniHandkerchiefGame onWin={handleWinMiniGame} />}

      {/* Section 4: Friendly Tip */}
      <div className="game-tip-bar">💡 {activeGame.tip}</div>
    </section>
  );
}
