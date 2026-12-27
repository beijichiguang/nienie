// Gentle Web Audio SFX + Native Neural TTS MP3 playback (zero robotic browser TTS)

let audioCtx = null;
let sfxEnabled = true;
let voiceEnabled = true;
let activeVoiceProfile = 'girl'; // 'boy' | 'girl' | 'adult'

let currentAudio = null;
let sequenceToken = 0;
let pendingTimer = null;

export const VOICE_PROFILES = [
  { id: 'boy', label: '小男孩', icon: '👦', desc: '可爱童声 · 云夏' },
  { id: 'girl', label: '小女生', icon: '👧', desc: '活泼童声 · 晓伊' },
  { id: 'adult', label: '大人女声', icon: '👩', desc: '温柔绘本 · 晓晓' },
  { id: 'adult_male', label: '大人男声', icon: '👨', desc: '阳光亲切 · 云希' }
];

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
  if (pendingTimer) {
    clearTimeout(pendingTimer);
    pendingTimer = null;
  }
  if (currentAudio) {
    try {
      currentAudio.pause();
      currentAudio.currentTime = 0;
    } catch {
      // ignore
    }
    currentAudio = null;
  }
}

export function playClip(clipId, profileOverride) {
  if (!voiceEnabled || typeof window === 'undefined') return;
  stopSpeech();
  const profile = profileOverride || activeVoiceProfile;
  const token = sequenceToken;
  const audio = new Audio(`/audio/${profile}/${clipId}.mp3?v=2`);
  audio.preload = 'auto';
  currentAudio = audio;
  audio.play().catch(() => {
    if (token === sequenceToken && currentAudio === audio) {
      currentAudio = null;
    }
  });
}

export function playClipSequence(clipIds, gapMs = 260, profileOverride) {
  if (!voiceEnabled || typeof window === 'undefined' || !clipIds.length) return;
  stopSpeech();
  const profile = profileOverride || activeVoiceProfile;
  const token = sequenceToken;

  const playAt = (index) => {
    if (token !== sequenceToken || index >= clipIds.length) return;
    const audio = new Audio(`/audio/${profile}/${clipIds[index]}.mp3`);
    audio.preload = 'auto';
    currentAudio = audio;

    audio.onended = () => {
      if (token !== sequenceToken) return;
      if (index + 1 < clipIds.length) {
        pendingTimer = setTimeout(() => {
          pendingTimer = null;
          playAt(index + 1);
        }, gapMs);
      }
    };

    audio.onerror = () => {
      if (token !== sequenceToken) return;
      if (index + 1 < clipIds.length) {
        playAt(index + 1);
      }
    };

    audio.play().catch(() => {});
  };

  playAt(0);
}
