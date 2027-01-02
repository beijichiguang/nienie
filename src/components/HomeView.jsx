import React from 'react';
import { playClip, playPop } from '../utils/sound';

export function HomeView({ babyName, onOpenModule }) {
  const handleGreetingTap = () => {
    playPop();
    playClip(babyName === '小宝贝' ? 'welcome_default' : 'welcome_generic');
  };

  return (
    <main className="home-stage">
      <div
        className="home-greeting"
        onClick={handleGreetingTap}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && handleGreetingTap()}
        style={{ cursor: 'pointer' }}
        title="点一下听欢迎语音"
      >
        <h1 className="home-title">✨ 你好呀，{babyName}！</h1>
        <p className="home-subtitle">
          点一点空白星空会划过流星哦～ 今天想去哪颗小星球玩呀？
        </p>
      </div>

      <section className="planet-grid" aria-label="学习模块">
        <button
          className="planet-card planet-card-math"
          onClick={() => {
            playPop();
            playClip('go_math');
            onOpenModule('math');
          }}
        >
          <div className="planet-orb planet-orb-math">
            <span className="planet-ring" />
            <svg width="82" height="82" viewBox="0 0 100 100" aria-hidden="true">
              <text
                x="20"
                y="46"
                fontSize="30"
                fontWeight="900"
                fill="#FFFFFF"
              >
                1
              </text>
              <text
                x="52"
                y="62"
                fontSize="34"
                fontWeight="900"
                fill="#FFFDF5"
              >
                2
              </text>
              <text
                x="26"
                y="84"
                fontSize="28"
                fontWeight="900"
                fill="#FFF8DF"
              >
                3
              </text>
              <path
                d="M74 22 L77 30 L86 31 L79 36 L81 45 L74 40 L67 45 L69 36 L62 31 L71 30 Z"
                fill="#FFFDF5"
              />
            </svg>
          </div>
          <h2 className="planet-name">数学星球</h2>
          <p className="planet-desc">认数字 · 数一数 · 趣味比大小</p>
          <span className="planet-badge badge-warm">🌟 趣味数数</span>
        </button>

        <button
          className="planet-card planet-card-world"
          onClick={() => {
            playPop();
            playClip('go_recognition');
            onOpenModule('recognition');
          }}
        >
          <div className="planet-orb planet-orb-world">
            <span className="planet-ring" />
            <div
              style={{
                width: '90px',
                height: '90px',
                borderRadius: '50%',
                background: '#FFFFFF',
                padding: '6px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <img
                src="/images/watercolor/excavator.webp?v=3"
                alt="认知星球"
                style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: '50%' }}
              />
            </div>
          </div>
          <h2 className="planet-name">认知星球</h2>
          <p className="planet-desc">工程车 · 交通 · 水果 · 植物 · 摩天大楼</p>
          <span className="planet-badge badge-mint">🔤 中英双语绘本</span>
        </button>

        <button
          className="planet-card planet-card-zero"
          onClick={() => {
            playPop();
            onOpenModule('fromzero');
          }}
        >
          <div className="planet-orb planet-orb-zero">
            <span className="planet-ring" />
            <span style={{ fontSize: '50px', lineHeight: 1 }} aria-hidden="true">
              🏗️
            </span>
          </div>
          <h2 className="planet-name">从 0 到 1</h2>
          <p className="planet-desc">动画揭秘高楼大厦是怎么一步步建成的</p>
          <span className="planet-badge badge-purple">🎬 趣味建造动画</span>
        </button>

        <button
          className="planet-card planet-card-sport"
          onClick={() => {
            playPop();
            onOpenModule('sports');
          }}
        >
          <div className="planet-orb planet-orb-sport">
            <span className="planet-ring" />
            <span style={{ fontSize: '50px', lineHeight: 1 }} aria-hidden="true">
              🤸
            </span>
          </div>
          <h2 className="planet-name">运动天地</h2>
          <p className="planet-desc">单脚跳、开合跳，一起动起来</p>
          <span className="planet-badge badge-sport">🏃 趣味运动游戏</span>
        </button>

        <button
          className="planet-card planet-card-shadow"
          onClick={() => {
            playPop();
            onOpenModule('shadow');
          }}
        >
          <div className="planet-orb planet-orb-shadow">
            <span className="planet-ring" />
            <span style={{ fontSize: '50px', lineHeight: 1 }} aria-hidden="true">
              🧩
            </span>
          </div>
          <h2 className="planet-name">影子连连看</h2>
          <p className="planet-desc">观察剪影轮廓，猜猜藏着谁</p>
          <span className="planet-badge badge-shadow">🔍 观察力挑战</span>
        </button>

        <button
          className="planet-card planet-card-commander"
          onClick={() => {
            playPop();
            playClip('go_commander');
            onOpenModule('commander');
          }}
        >
          <div className="planet-orb planet-orb-commander">
            <span className="planet-ring" />
            <span style={{ fontSize: '50px', lineHeight: 1 }} aria-hidden="true">
              🧭
            </span>
          </div>
          <h2 className="planet-name">小小指挥官</h2>
          <p className="planet-desc">步骤排排看 · 指令寻路大挑战</p>
          <span className="planet-badge badge-commander">🚀 逻辑与编程启蒙</span>
        </button>

        <button
          className="planet-card planet-card-exp"
          onClick={() => {
            playPop();
            playClip('go_experiment');
            onOpenModule('experiment');
          }}
        >
          <div className="planet-orb planet-orb-exp">
            <span className="planet-ring" />
            <span style={{ fontSize: '50px', lineHeight: 1 }} aria-hidden="true">
              🧪
            </span>
          </div>
          <h2 className="planet-name">猜猜会怎样</h2>
          <p className="planet-desc">因果小实验 · 先猜想再动画揭秘</p>
          <span className="planet-badge badge-exp">🔬 科学探索启蒙</span>
        </button>

        <button
          className="planet-card planet-card-games"
          onClick={() => {
            playPop();
            playClip('go_games');
            onOpenModule('games');
          }}
        >
          <div className="planet-orb planet-orb-games">
            <span className="planet-ring" />
            <span style={{ fontSize: '50px', lineHeight: 1 }} aria-hidden="true">
              🎮
            </span>
          </div>
          <h2 className="planet-name">游戏小课堂</h2>
          <p className="planet-desc">6 个经典游戏图解 · 边听边试玩</p>
          <span className="planet-badge badge-games">🎲 3~5 岁玩法教学</span>
        </button>
      </section>
    </main>
  );
}
