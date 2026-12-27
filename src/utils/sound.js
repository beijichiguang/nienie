// Gentle Web Audio SFX + Native Neural TTS MP3 playback (zero robotic browser TTS)
// Uses Web Audio API (AudioContext + AudioBufferSourceNode) as the primary voice
// playback engine so iOS / iPadOS Safari never hits HTMLAudioElement src-reuse
// bugs (premature ended, silent stalls, or setTimeout autoplay blocks).

let audioCtx = null;
let audioCtxUnlocked = false;
let sfxEnabled = true;
let voiceEnabled = true;
let activeVoiceProfile = 'girl'; // 'boy' | 'girl' | 'adult' | 'adult_male'

let activeBufferSource = null;
let fallbackAudio = null;
let sequenceToken = 0;
let pendingTimer = null;
let speechPlaying = false;
const speechEndListeners = new Set();

const audioBufferCache = new Map();
const pendingFetchCache = new Map();
const MAX_BUFFER_CACHE = 80;

export const VOICE_PROFILES = [
  { id: 'boy', label: '小男孩', icon: '👦', desc: '可爱童声 · 云夏' },
  { id: 'girl', label: '小女生', icon: '👧', desc: '活泼童声 · 晓伊' },
  { id: 'adult', label: '大人女声', icon: '👩', desc: '温柔绘本 · 晓晓' },
  { id: 'adult_male', label: '大人男声', icon: '👨', desc: '阳光亲切 · 云希' }
];

function notifySpeechEnded() {
  speechPlaying = false;
  speechEndListeners.forEach((fn) => {
    try {
      fn();
    } catch {
      // ignore listener errors
    }
  });
}

export function isSpeechPlaying() {
  return speechPlaying;
}

export function isVoiceEnabled() {
  return voiceEnabled;
}

export function onSpeechEnded(listener) {
  speechEndListeners.add(listener);
  return () => speechEndListeners.delete(listener);
}

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) {
      audioCtx = new AudioCtx();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function unlockAudioOnGesture() {
  if (typeof window === 'undefined') return;

  // Prefer playback audio session on iOS 17+ so Web Audio is audible even in silent mode
  try {
    if (navigator.audioSession && navigator.audioSession.type !== 'playback') {
      navigator.audioSession.type = 'playback';
    }
  } catch {
    // ignore unsupported audioSession
  }

  const ctx = getAudioContext();
  if (!ctx) return;

  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }

  if (!audioCtxUnlocked) {
    audioCtxUnlocked = true;
    try {
      const silentBuf = ctx.createBuffer(1, 1, 22050);
      const src = ctx.createBufferSource();
      src.buffer = silentBuf;
      src.connect(ctx.destination);
      src.start(0);
    } catch {
      // ignore
    }
  }
}

if (typeof window !== 'undefined') {
  const gestureEvents = ['touchstart', 'pointerdown', 'click'];
  gestureEvents.forEach((evt) => {
    window.addEventListener(evt, unlockAudioOnGesture, { capture: true, passive: true });
  });
}

export function setAudioPreferences({ sfx, voice, voiceProfile }) {
  if (typeof sfx === 'boolean') sfxEnabled = sfx;
  if (
    typeof voiceProfile === 'string' &&
    ['boy', 'girl', 'adult', 'adult_male'].includes(voiceProfile)
  ) {
    activeVoiceProfile = voiceProfile;
  }
  if (typeof voice === 'boolean') {
    voiceEnabled = voice;
    if (!voice) stopSpeech();
  }
}

function playTone(freq, startOffset = 0, duration = 0.24, type = 'sine', volume = 0.1) {
  if (!sfxEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

const PENTATONIC = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];

export function playStarChime() {
  const note = PENTATONIC[Math.floor(Math.random() * PENTATONIC.length)];
  playTone(note, 0, 0.38, 'sine', 0.1);
  playTone(note * 2, 0.02, 0.2, 'triangle', 0.035);
}

export function playPop() {
  playTone(500, 0, 0.08, 'sine', 0.08);
  playTone(660, 0.04, 0.09, 'sine', 0.07);
}

export function playSuccess() {
  playTone(523.25, 0, 0.16, 'triangle', 0.1);
  playTone(659.25, 0.09, 0.16, 'triangle', 0.1);
  playTone(783.99, 0.18, 0.2, 'triangle', 0.11);
  playTone(1046.5, 0.27, 0.36, 'sine', 0.12);
}

export function playGentleNudge() {
  playTone(392.0, 0, 0.16, 'sine', 0.08);
  playTone(349.23, 0.12, 0.2, 'sine', 0.07);
}

// Instant playful rising construction SFX (zero TTS latency!)
const BUILD_SCALE = [
  392.0, 440.0, 493.88, 523.25, 587.33, 659.25,
  698.46, 783.99, 880.0, 987.77, 1046.5, 1174.66
];

export function playBuildStepSfx(stepNum) {
  const idx = Math.max(0, Math.min(BUILD_SCALE.length - 1, stepNum - 1));
  const freq = BUILD_SCALE[idx];
  if (stepNum === 4) {
    // Rhythmic pile-driver thumps
    playTone(180, 0, 0.12, 'triangle', 0.14);
    playTone(180, 0.18, 0.12, 'triangle', 0.14);
    playTone(180, 0.36, 0.14, 'triangle', 0.14);
    return;
  }
  if (stepNum === 8) {
    // Rising 8-floor building block arpeggio!
    [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5].forEach((n, i) => {
      playTone(n, i * 0.11, 0.16, 'triangle', 0.1);
    });
    return;
  }
  playTone(freq, 0, 0.14, 'triangle', 0.11);
  playTone(freq * 1.25, 0.09, 0.2, 'sine', 0.1);
}

export function stopSpeech() {
  sequenceToken += 1;
  speechPlaying = false;
  if (pendingTimer) {
    clearTimeout(pendingTimer);
    pendingTimer = null;
  }
  if (activeBufferSource) {
    try {
      activeBufferSource.onended = null;
      activeBufferSource.stop();
      activeBufferSource.disconnect();
    } catch {
      // ignore
    }
    activeBufferSource = null;
  }
  if (fallbackAudio) {
    try {
      fallbackAudio.onended = null;
      fallbackAudio.onerror = null;
      fallbackAudio.pause();
      fallbackAudio.currentTime = 0;
    } catch {
      // ignore
    }
    fallbackAudio = null;
  }
}

function decodeAudio(ctx, arrayBuffer) {
  return new Promise((resolve, reject) => {
    const copy = arrayBuffer.slice(0);
    const maybePromise = ctx.decodeAudioData(copy, resolve, reject);
    if (maybePromise && typeof maybePromise.then === 'function') {
      maybePromise.then(resolve, reject);
    }
  });
}

function loadAudioBuffer(ctx, url) {
  const cached = audioBufferCache.get(url);
  if (cached) return Promise.resolve(cached);

  const inflight = pendingFetchCache.get(url);
  if (inflight) return inflight;

  const promise = fetch(url)
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.arrayBuffer();
    })
    .then((arrayBuf) => decodeAudio(ctx, arrayBuf))
    .then((decoded) => {
      if (audioBufferCache.size >= MAX_BUFFER_CACHE) {
        const oldestKey = audioBufferCache.keys().next().value;
        audioBufferCache.delete(oldestKey);
      }
      audioBufferCache.set(url, decoded);
      pendingFetchCache.delete(url);
      return decoded;
    })
    .catch((err) => {
      pendingFetchCache.delete(url);
      throw err;
    });

  pendingFetchCache.set(url, promise);
  return promise;
}

export function preloadClip(clipId, profileOverride) {
  if (!voiceEnabled || typeof window === 'undefined') return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const profile = profileOverride || activeVoiceProfile;
  const url = `/audio/${profile}/${clipId}.mp3?v=3`;
  loadAudioBuffer(ctx, url).catch(() => {});
}

function playViaFallbackElement(url, token, onEnded, onError) {
  if (token !== sequenceToken) return;
  const audio = new Audio(url);
  audio.preload = 'auto';
  audio.playsInline = true;
  fallbackAudio = audio;

  audio.onended = () => {
    if (token !== sequenceToken) return;
    if (fallbackAudio === audio) fallbackAudio = null;
    if (onEnded) onEnded();
  };

  audio.onerror = () => {
    if (token !== sequenceToken) return;
    if (fallbackAudio === audio) fallbackAudio = null;
    if (onError) onError();
  };

  audio.play().catch(() => {
    if (token !== sequenceToken) return;
    if (fallbackAudio === audio) fallbackAudio = null;
    if (onError) onError();
  });
}

async function playAudioUrl(url, token, onEnded, onError) {
  const ctx = getAudioContext();
  if (!ctx) {
    playViaFallbackElement(url, token, onEnded, onError);
    return;
  }

  try {
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }
    if (token !== sequenceToken) return;

    const buffer = await loadAudioBuffer(ctx, url);
    if (token !== sequenceToken) return;

    if (ctx.state === 'suspended') {
      await ctx.resume();
    }
    if (token !== sequenceToken) return;

    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(ctx.destination);
    activeBufferSource = source;

    source.onended = () => {
      if (activeBufferSource === source) {
        activeBufferSource = null;
      }
      if (token === sequenceToken && onEnded) onEnded();
    };

    source.start(0);
  } catch {
    if (token !== sequenceToken) return;
    playViaFallbackElement(url, token, onEnded, onError);
  }
}

export function playClip(clipId, profileOverride) {
  if (!voiceEnabled || typeof window === 'undefined') return;
  stopSpeech();
  const profile = profileOverride || activeVoiceProfile;
  const token = sequenceToken;
  const url = `/audio/${profile}/${clipId}.mp3?v=3`;
  speechPlaying = true;
  const finish = () => {
    if (token === sequenceToken) notifySpeechEnded();
  };
  playAudioUrl(url, token, finish, finish);
}

export function playClipSequence(clipIds, gapMs = 260, profileOverride) {
  if (!voiceEnabled || typeof window === 'undefined' || !clipIds.length) return;
  stopSpeech();
  const profile = profileOverride || activeVoiceProfile;
  const token = sequenceToken;
  speechPlaying = true;

  const playAt = (index) => {
    if (token !== sequenceToken || index >= clipIds.length) return;
    const url = `/audio/${profile}/${clipIds[index]}.mp3?v=3`;

    const advance = () => {
      if (token !== sequenceToken) return;
      if (index + 1 < clipIds.length) {
        pendingTimer = setTimeout(() => {
          pendingTimer = null;
          playAt(index + 1);
        }, gapMs);
      } else {
        notifySpeechEnded();
      }
    };

    const skipOnError = () => {
      if (token !== sequenceToken) return;
      if (index + 1 < clipIds.length) {
        playAt(index + 1);
      } else {
        notifySpeechEnded();
      }
    };

    playAudioUrl(url, token, advance, skipOnError);
  };

  playAt(0);
}
