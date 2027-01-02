import React, { Suspense, lazy, useEffect, useState } from 'react';
import { StarryBackground } from './components/StarryBackground';
import { HomeView } from './components/HomeView';
import { ParentSettingsModal } from './components/ParentSettingsModal';
import { ConfettiBurst } from './components/ConfettiBurst';
import { playPop, setAudioPreferences, stopSpeech } from './utils/sound';

const RecognitionModule = lazy(() =>
  import('./components/RecognitionModule').then((m) => ({ default: m.RecognitionModule }))
);
const MathModule = lazy(() =>
  import('./components/MathModule').then((m) => ({ default: m.MathModule }))
);
const FromZeroModule = lazy(() =>
  import('./components/FromZeroModule').then((m) => ({ default: m.FromZeroModule }))
);
const SportsModule = lazy(() =>
  import('./components/SportsModule').then((m) => ({ default: m.SportsModule }))
);
const ShadowMatchModule = lazy(() =>
  import('./components/ShadowMatchModule').then((m) => ({ default: m.ShadowMatchModule }))
);
const CommanderModule = lazy(() =>
  import('./components/CommanderModule').then((m) => ({ default: m.CommanderModule }))
);
const ExperimentModule = lazy(() =>
  import('./components/ExperimentModule').then((m) => ({ default: m.ExperimentModule }))
);
const GameGuideModule = lazy(() =>
  import('./components/GameGuideModule').then((m) => ({ default: m.GameGuideModule }))
);

function readStored(key, fallback) {
  try {
    const val = localStorage.getItem(key);
    return val !== null ? JSON.parse(val) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [view, setView] = useState('home'); // 'home' | 'math' | 'recognition' | ...
  const [babyName, setBabyName] = useState(() => readStored('starry_babyName', '小宝贝'));
  const [stars, setStars] = useState(() => readStored('starry_stars', 0));
  const [voiceProfile, setVoiceProfile] = useState(() =>
    readStored('starry_voiceProfile', 'girl')
  );
  const [sfxEnabled, setSfxEnabled] = useState(() => readStored('starry_sfx', true));
  const [voiceEnabled, setVoiceEnabled] = useState(() => readStored('starry_voice', true));

  const [settingsOpen, setSettingsOpen] = useState(false);
  const [confettiOn, setConfettiOn] = useState(false);
  const [starBump, setStarBump] = useState(false);

  useEffect(() => {
    localStorage.setItem('starry_babyName', JSON.stringify(babyName));
  }, [babyName]);

  useEffect(() => {
    localStorage.setItem('starry_stars', JSON.stringify(stars));
  }, [stars]);

  useEffect(() => {
    localStorage.setItem('starry_voiceProfile', JSON.stringify(voiceProfile));
    localStorage.setItem('starry_sfx', JSON.stringify(sfxEnabled));
    localStorage.setItem('starry_voice', JSON.stringify(voiceEnabled));
    setAudioPreferences({ sfx: sfxEnabled, voice: voiceEnabled, voiceProfile });
  }, [sfxEnabled, voiceEnabled, voiceProfile]);

  const handleEarnStar = () => {
    setStars((s) => s + 1);
    setConfettiOn(true);
    setStarBump(true);
    setTimeout(() => setStarBump(false), 600);
    setTimeout(() => setConfettiOn(false), 1680);
  };

  const handleGoHome = () => {
    playPop();
    stopSpeech();
    setView('home');
  };

  return (
    <div className="app-shell">
      <StarryBackground />
      <ConfettiBurst active={confettiOn} />

      <div className="app-content">
        <header className="top-bar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            {view !== 'home' ? (
              <button className="glass-pill" onClick={handleGoHome}>
                ← 回星空首页
              </button>
            ) : (
              <span className="glass-pill brand-pill" style={{ cursor: 'default' }}>
                🌈 小星空启蒙乐园
              </span>
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div className={`glass-pill star-jar-pill ${starBump ? 'bump' : ''}`}>
              <span>⭐</span>
              <span>{stars} 颗星星</span>
            </div>

            <button
              className="glass-pill settings-pill"
              onClick={() => {
                playPop();
                setSettingsOpen(true);
              }}
            >
              ⚙️ 家长设置
            </button>
          </div>
        </header>

        {view === 'home' && (
          <HomeView babyName={babyName} onOpenModule={(mod) => setView(mod)} />
        )}

        <Suspense
          fallback={
            <section className="module-panel" style={{ textAlign: 'center', padding: '48px 20px' }}>
              <div style={{ fontSize: '36px', marginBottom: '10px' }}>✨</div>
              <div style={{ fontSize: '16px', fontWeight: 800, color: '#4b617a' }}>
                正在飞往小星球...
              </div>
            </section>
          }
        >
          {view === 'recognition' && <RecognitionModule onEarnStar={handleEarnStar} />}

          {view === 'math' && <MathModule onEarnStar={handleEarnStar} />}

          {view === 'fromzero' && <FromZeroModule onEarnStar={handleEarnStar} />}

          {view === 'sports' && <SportsModule />}

          {view === 'shadow' && <ShadowMatchModule onEarnStar={handleEarnStar} />}

          {view === 'commander' && <CommanderModule onEarnStar={handleEarnStar} />}

          {view === 'experiment' && <ExperimentModule onEarnStar={handleEarnStar} />}

          {view === 'games' && <GameGuideModule onEarnStar={handleEarnStar} />}
        </Suspense>
      </div>

      <ParentSettingsModal
        open={settingsOpen}
        babyName={babyName}
        voiceProfile={voiceProfile}
        sfxEnabled={sfxEnabled}
        voiceEnabled={voiceEnabled}
        onSaveName={setBabyName}
        onChangeVoiceProfile={setVoiceProfile}
        onToggleSfx={() => setSfxEnabled((v) => !v)}
        onToggleVoice={() => setVoiceEnabled((v) => !v)}
        onResetStars={() => setStars(0)}
        onClose={() => setSettingsOpen(false)}
      />
    </div>
  );
}
