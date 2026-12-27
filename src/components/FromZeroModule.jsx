import React, { useEffect, useState } from 'react';
import { SkyscraperStoryAnimation } from './SkyscraperStoryAnimation';
import {
  isSpeechPlaying,
  isVoiceEnabled,
  onSpeechEnded,
  playBuildStepSfx,
  playClip,
  playPop,
  playSuccess,
  preloadClip,
  stopSpeech
} from '../utils/sound';

const BUILDING_STEPS = [
  {
    step: 1,
    title: '画蓝图测地',
    icon: '📐',
    desc: '工程师叔叔阿姨先在公园草地上插好标杆，展开全息高楼设计蓝图！'
  },
  {
    step: 2,
    title: '围起安全工地',
    icon: '🚧',
    desc: '四周立起黄黑安全围挡和警示灯，摆好工地办公室，保证大家安全！'
  },
  {
    step: 3,
    title: '挖掘机挖基坑',
    icon: '🚜',
    desc: '两台大挖掘机挥动液压手臂分层挖出深基坑，翻斗车把泥土运走！'
  },
  {
    step: 4,
    title: '打桩机打深桩',
    icon: '🔨',
    desc: '高大的旋挖打桩机把一根根钢筋水泥深桩打进地底，像大树扎下深根！'
  },
  {
    step: 5,
    title: '搅拌车灌水泥',
    icon: '🚚',
    desc: '铺好密密麻麻的钢筋网，搅拌车和泵车把混凝土灌满基坑凝成厚底板！'
  },
  {
    step: 6,
    title: '竖起超高大塔吊',
    icon: '🏗️',
    desc: '坚固地基上竖起高耸入云的黄色大塔吊，准备好把沉重钢梁吊上天空！'
  },
  {
    step: 7,
    title: '吊装钢铁骨架',
    icon: '🪜',
    desc: '大塔吊把蓝银色钢铁横梁一根根吊装到位，焊出高楼结实的钢铁骨头！'
  },
  {
    step: 8,
    title: '一层层拔地而起',
    icon: '🧱',
    desc: '挂好安全防护网，混凝土楼板和钢铁骨架一层一层节节长高！'
  },
  {
    step: 9,
    title: '装玻璃幕墙封顶',
    icon: '🏢',
    desc: '拆掉防护网，大塔吊把最后一块透亮玻璃幕墙吊装到顶层，高楼主体封顶啦！'
  },
  {
    step: 10,
    title: '拆塔吊清工地完工！',
    icon: '✨',
    desc: '大塔吊、围挡和工地杂物全部清理干净，铺好广场与草坪，高楼正式完工啦！'
  }
];

const TOTAL_STEPS = BUILDING_STEPS.length;

const STORY_CATALOG = [
  {
    id: 'skyscraper',
    title: '高楼大厦',
    subtitle: '皮克斯 3D 写实连续演化 · 从公园草地到清场完工（10 幕）',
    icon: '🏢',
    ready: true,
    palette: 'story-card-blue'
  },
  {
    id: 'tree',
    title: '大树',
    subtitle: '一颗小种子如何长成参天大树',
    icon: '🌳',
    ready: false,
    palette: 'story-card-green'
  },
  {
    id: 'milk',
    title: '奶粉',
    subtitle: '从青青牧场到宝宝奶瓶的奇妙旅程',
    icon: '🍼',
    ready: false,
    palette: 'story-card-pink'
  }
];

export function FromZeroModule({ onEarnStar }) {
  const [activeStory, setActiveStory] = useState(null); // null | 'skyscraper'
  const [step, setStep] = useState(1);
  const [replayKey, setReplayKey] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);

  const currentInfo = BUILDING_STEPS[step - 1];

  const goToStep = (nextStep, triggerReward = true) => {
    const clamped = Math.max(1, Math.min(TOTAL_STEPS, nextStep));
    setStep(clamped);
    setReplayKey((k) => k + 1);
    if (clamped === TOTAL_STEPS) {
      playSuccess();
      if (triggerReward) onEarnStar();
      setAutoPlay(false);
    } else {
      playBuildStepSfx(clamped);
    }
    playClip(`fromzero_sky_${clamped}`);
  };

  useEffect(() => () => stopSpeech(), []);

  useEffect(() => {
    if (activeStory === 'skyscraper' && step < TOTAL_STEPS) {
      preloadClip(`fromzero_sky_${step + 1}`);
    }
  }, [activeStory, step]);

  useEffect(() => {
    if (!autoPlay || activeStory !== 'skyscraper') return undefined;
    if (step >= TOTAL_STEPS) {
      setAutoPlay(false);
      return undefined;
    }

    let pauseTimer = null;
    const scheduleNext = (delayMs) => {
      if (pauseTimer) clearTimeout(pauseTimer);
      pauseTimer = setTimeout(() => {
        pauseTimer = null;
        goToStep(step + 1, true);
      }, delayMs);
    };

    if (isVoiceEnabled() && isSpeechPlaying()) {
      const unsubscribe = onSpeechEnded(() => {
        unsubscribe();
        scheduleNext(900);
      });
      return () => {
        unsubscribe();
        if (pauseTimer) clearTimeout(pauseTimer);
      };
    }

    // Voice disabled or current step narration already finished before toggling autoPlay
    scheduleNext(isVoiceEnabled() ? 800 : 3800);
    return () => {
      if (pauseTimer) clearTimeout(pauseTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoPlay, step, activeStory]);

  if (!activeStory) {
    return (
      <section className="module-panel">
        <div className="module-toolbar">
          <h2 style={{ margin: 0, fontSize: '22px', fontWeight: 900 }}>
            🌱 从 0 到 1 · 看看世界是怎么变出来的
          </h2>
          <span style={{ fontSize: '14px', fontWeight: 700, color: '#4b617a' }}>
            点开一个名字，看电影级 3D 画面演示它的诞生过程！
          </span>
        </div>

        <div className="story-catalog-grid">
          {STORY_CATALOG.map((item) => (
            <button
              key={item.id}
              className={`story-catalog-card ${item.palette} ${
                item.ready ? '' : 'is-upcoming'
              }`}
              onClick={() => {
                if (!item.ready) {
                  playPop();
                  return;
                }
                playBuildStepSfx(1);
                playClip('fromzero_sky_1');
                setStep(1);
                setReplayKey(0);
                setAutoPlay(false);
                setActiveStory(item.id);
              }}
            >
              <div className="story-catalog-icon">{item.icon}</div>
              <h3 className="story-catalog-title">{item.title}</h3>
              <p className="story-catalog-sub">{item.subtitle}</p>
              <span className={`story-status-pill ${item.ready ? 'ready' : 'soon'}`}>
                {item.ready ? '▶️ 点我开始看动画' : '✨ 敬请期待'}
              </span>
            </button>
          ))}
        </div>
      </section>
    );
  }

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
              setActiveStory(null);
            }}
          >
            ← 返回目录
          </button>
          <span className="story-step-badge">
            {currentInfo.icon} 第 {step} / {TOTAL_STEPS} 步 · {currentInfo.title}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <button
            className={`mini-choice-pill story-fixed-action ${autoPlay ? 'active' : ''}`}
            onClick={() => {
              playPop();
              if (!autoPlay && step === TOTAL_STEPS) {
                goToStep(1, false);
                setAutoPlay(true);
              } else {
                setAutoPlay((v) => !v);
              }
            }}
          >
            {autoPlay ? '⏸️ 暂停连播' : '▶️ 自动连播'}
          </button>
          <button
            className="mini-filter-pill story-fixed-replay"
            onClick={() => {
              playBuildStepSfx(step);
              playClip(`fromzero_sky_${step}`);
              setReplayKey((k) => k + 1);
            }}
          >
            🔁 重播本步
          </button>
        </div>
      </div>

      {/* 1..9 interactive progress timeline */}
      <div className="story-timeline" role="tablist" aria-label="建造步骤">
        {BUILDING_STEPS.map((s) => (
          <button
            key={s.step}
            className={`timeline-dot ${
              s.step === step ? 'active' : s.step < step ? 'passed' : ''
            }`}
            title={`第${s.step}步：${s.title}`}
            onClick={() => {
              setAutoPlay(false);
              goToStep(s.step, s.step === TOTAL_STEPS);
            }}
          >
            {s.step}
          </button>
        ))}
      </div>

      {/* Pixar-3D Cinema Stage with Live Motion & Particle FX */}
      <SkyscraperStoryAnimation step={step} replayKey={replayKey} />

      {/* Caption & Rock-Solid Fixed Controls */}
      <div className="story-footer-bar">
        <p className="story-caption">
          <strong>
            {currentInfo.icon} {currentInfo.title}：
          </strong>
          {currentInfo.desc}
        </p>

        <div className="story-controls">
          <button
            className="story-ctrl-btn ctrl-prev"
            disabled={step === 1}
            onClick={() => {
              setAutoPlay(false);
              goToStep(step - 1, false);
            }}
          >
            ⬅️ 上一步
          </button>

          <button
            className="story-ctrl-btn ctrl-next"
            onClick={() => {
              setAutoPlay(false);
              if (step < TOTAL_STEPS) {
                goToStep(step + 1, true);
              } else {
                goToStep(1, false);
              }
            }}
          >
            {step < TOTAL_STEPS ? '下一步 👉' : '🔄 重盖一遍'}
          </button>
        </div>
      </div>
    </section>
  );
}
