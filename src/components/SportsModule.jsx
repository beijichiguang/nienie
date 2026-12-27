import React, { useState } from 'react';
import { playPop } from '../utils/sound';

// 运动天地：游戏卡片目录（具体玩法待家长确认后再逐个实现）
const SPORT_GAMES = [
  { id: 'one-leg-hop', title: '单脚跳', icon: '🦵', palette: 'sport-card-orange', ready: false },
  { id: 'jumping-jack', title: '开合跳', icon: '🤸', palette: 'sport-card-blue', ready: false }
];

export function SportsModule() {
  const [tipId, setTipId] = useState(null);

  return (
    <section className="module-panel">
      <div className="module-toolbar">
        <h2 style={{ margin: 0, fontSize: '22px', fontWeight: 900 }}>🏃 运动天地 · 动起来更快乐</h2>
        <span style={{ fontSize: '14px', fontWeight: 700, color: '#4b617a' }}>
          选一个游戏，跟着一起动一动！
        </span>
      </div>

      <div className="story-catalog-grid">
        {SPORT_GAMES.map((g) => (
          <button
            key={g.id}
            className={`story-catalog-card ${g.palette} ${g.ready ? '' : 'is-upcoming'}`}
            onClick={() => {
              playPop();
              setTipId(g.id);
            }}
          >
            <div className="story-catalog-icon">{g.icon}</div>
            <h3 className="story-catalog-title">{g.title}</h3>
            <p className="story-catalog-sub">
              {tipId === g.id ? '玩法马上就来，再等等哦～' : '玩法设计中'}
            </p>
            <span className="story-status-pill soon">✨ 敬请期待</span>
          </button>
        ))}
      </div>
    </section>
  );
}
