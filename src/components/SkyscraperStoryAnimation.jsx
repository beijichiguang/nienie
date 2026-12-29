import React, { useEffect, useRef, useState } from 'react';

const STEP_IMAGES = Array.from(
  { length: 10 },
  (_, i) => `/images/fromzero/skyscraper/step-${i + 1}.webp?v=3`
);

// Bespoke cinematic camera choreography per construction stage
const CAMERA_MOTION = {
  1: 'cam-zoom-center',
  2: 'cam-pan-right',
  3: 'cam-dive-pit',
  4: 'cam-dive-center',
  5: 'cam-pan-left',
  6: 'cam-tilt-up',
  7: 'cam-tilt-up',
  8: 'cam-tilt-up-grand',
  9: 'cam-tilt-up-grand',
  10: 'cam-pull-wide'
};

// Live 60fps atmospheric particle & light effects matched to each construction phase
function useCinematicParticles(canvasRef, step) {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let rafId = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const w = canvas.clientWidth || 680;
      const h = canvas.clientHeight || 380;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    // Build particles tailored to current step (Step 9 is sunny glass glint sparkles)
    const particles = [];
    const count = step === 7 || step === 8 ? 32 : 24;

    const spawnParticle = (i, randomLife = true) => {
      const w = canvas.clientWidth || 680;
      const h = canvas.clientHeight || 380;

      if (step === 1) {
        // Holographic cyan blueprint sparkles rising in center
        return {
          x: w * (0.34 + Math.random() * 0.32),
          y: h * (0.2 + Math.random() * 0.65),
          vx: (Math.random() - 0.5) * 0.25,
          vy: -(0.35 + Math.random() * 0.65),
          r: 1.8 + Math.random() * 2.6,
          life: randomLife ? Math.random() : 0,
          speed: 0.008 + Math.random() * 0.008,
          color: Math.random() < 0.7 ? '#7CF0FF' : '#FFFFFF'
        };
      }

      if (step === 3 || step === 4 || step === 5) {
        // Warm sunlit dust motes rising gently from the excavation/foundation pit
        return {
          x: w * (0.28 + Math.random() * 0.44),
          y: h * (0.45 + Math.random() * 0.32),
          vx: (Math.random() - 0.45) * 0.65,
          vy: -(0.3 + Math.random() * 0.55),
          r: 2.2 + Math.random() * 4.5,
          life: randomLife ? Math.random() : 0,
          speed: 0.007 + Math.random() * 0.007,
          color: step === 5 ? 'rgba(235, 245, 255, 0.55)' : 'rgba(255, 224, 168, 0.55)'
        };
      }

      if (step === 6 || step === 7 || step === 8) {
        // Golden welding sparks & sunlit construction glints
        const isSpark = Math.random() < 0.65;
        return {
          x: w * (0.34 + Math.random() * 0.32),
          y: h * (0.24 + Math.random() * 0.4),
          vx: (Math.random() - 0.5) * (isSpark ? 1.8 : 0.35),
          vy: isSpark ? -0.8 + Math.random() * 1.9 : -(0.2 + Math.random() * 0.35),
          r: isSpark ? 1.5 + Math.random() * 1.8 : 2.5 + Math.random() * 2.5,
          life: randomLife ? Math.random() : 0,
          speed: isSpark ? 0.018 + Math.random() * 0.016 : 0.007,
          color: isSpark ? '#FFD84D' : '#FFF8DC',
          gravity: isSpark ? 0.045 : 0
        };
      }

      if (step === 9 || step === 10) {
        // Crisp sunny glass curtain-wall starlight glints
        return {
          x: w * (0.3 + Math.random() * 0.4),
          y: h * (0.18 + Math.random() * 0.56),
          vx: (Math.random() - 0.5) * 0.2,
          vy: -0.12,
          r: 2.2 + Math.random() * 2.6,
          life: randomLife ? Math.random() : 0,
          speed: 0.011 + Math.random() * 0.008,
          color: '#FFFFFF',
          star: true
        };
      }

      if (step === 10) {
        // Glowing cyan water & golden electricity energy streaks rising up the tower core
        const isWater = i % 2 === 0;
        return {
          x: w * (isWater ? 0.43 + Math.random() * 0.05 : 0.52 + Math.random() * 0.05),
          y: h * (0.22 + Math.random() * 0.6),
          vx: 0,
          vy: -(0.9 + Math.random() * 1.1),
          r: 2.5 + Math.random() * 2.2,
          life: randomLife ? Math.random() : 0,
          speed: 0.011 + Math.random() * 0.009,
          color: isWater ? '#40EAFF' : '#FFE047',
          streak: true
        };
      }

      if (step === 99) {
        // Reserved for optional fireworks mode
        const burstIdx = i % 3;
        const centers = [
          [0.24, 0.24],
          [0.74, 0.22],
          [0.54, 0.16]
        ];
        const [cx, cy] = centers[burstIdx];
        const angle = (i / count) * Math.PI * 6 + Math.random() * 0.5;
        const spd = 0.7 + Math.random() * 1.6;
        const fwColors = ['#FF5D9E', '#FFE047', '#3BFF8F', '#5CE1FF', '#C48AFF'];
        return {
          originX: w * cx,
          originY: h * cy,
          x: w * cx,
          y: h * cy,
          vx: Math.cos(angle) * spd,
          vy: Math.sin(angle) * spd,
          r: 1.8 + Math.random() * 2.2,
          life: (randomLife ? Math.random() : 0) + burstIdx * 0.33,
          speed: 0.012 + Math.random() * 0.005,
          color: fwColors[i % fwColors.length],
          firework: true
        };
      }

      // Default subtle sunlit atmosphere (Step 2)
      return {
        x: w * (0.15 + Math.random() * 0.7),
        y: h * (0.2 + Math.random() * 0.6),
        vx: 0.25 + Math.random() * 0.3,
        vy: -0.15,
        r: 2 + Math.random() * 2.5,
        life: randomLife ? Math.random() : 0,
        speed: 0.006,
        color: 'rgba(255, 240, 175, 0.55)'
      };
    };

    for (let i = 0; i < count; i++) {
      particles.push(spawnParticle(i, true));
    }

    const drawStar = (cx, cy, r, alpha) => {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.moveTo(cx, cy - r * 2.6);
      ctx.quadraticCurveTo(cx, cy, cx + r * 2.6, cy);
      ctx.quadraticCurveTo(cx, cy, cx, cy + r * 2.6);
      ctx.quadraticCurveTo(cx, cy, cx - r * 2.6, cy);
      ctx.quadraticCurveTo(cx, cy, cx, cy - r * 2.6);
      ctx.fill();
      ctx.restore();
    };

    const tick = () => {
      rafId = requestAnimationFrame(tick);
      const w = canvas.clientWidth || 680;
      const h = canvas.clientHeight || 380;
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.life += p.speed;

        if (p.firework) {
          const cycle = p.life % 1;
          const dist = Math.pow(cycle, 0.55) * 48;
          const px = p.originX + p.vx * dist;
          const py = p.originY + p.vy * dist + cycle * cycle * 24;
          const alpha = cycle < 0.2 ? cycle * 5 : Math.max(0, 1 - (cycle - 0.2) / 0.8);
          ctx.save();
          ctx.globalAlpha = alpha * 0.92;
          ctx.fillStyle = p.color;
          ctx.shadowBlur = 10;
          ctx.shadowColor = p.color;
          ctx.beginPath();
          ctx.arc(px, py, p.r * (1.1 - cycle * 0.5), 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
          continue;
        }

        if (p.life >= 1) {
          particles[i] = spawnParticle(i, false);
          continue;
        }

        p.x += p.vx;
        p.y += p.vy;
        if (p.gravity) p.vy += p.gravity;

        const alpha = Math.sin(p.life * Math.PI);

        if (p.star) {
          drawStar(p.x, p.y, p.r, alpha * 0.95);
        } else if (p.streak) {
          ctx.save();
          ctx.globalAlpha = alpha * 0.85;
          ctx.strokeStyle = p.color;
          ctx.lineWidth = p.r;
          ctx.lineCap = 'round';
          ctx.shadowBlur = 10;
          ctx.shadowColor = p.color;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x, p.y + 14);
          ctx.stroke();
          ctx.restore();
        } else {
          ctx.save();
          ctx.globalAlpha = alpha * 0.85;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [canvasRef, step]);
}

export function SkyscraperStoryAnimation({ step, replayKey }) {
  const [prevStep, setPrevStep] = useState(null);
  const currentRef = useRef(step);
  const canvasRef = useRef(null);

  useCinematicParticles(canvasRef, step);

  // Preload remaining lightweight WebP frames sequentially (one at a time)
  // so they never compete with the current frame or step-1 voice audio for bandwidth
  useEffect(() => {
    let cancelled = false;
    const queue = [
      step + 1,
      step + 2,
      ...Array.from({ length: 10 }, (_, i) => i + 1)
    ].filter((idx, i, arr) => idx >= 1 && idx <= 10 && idx !== step && arr.indexOf(idx) === i);

    const loadNext = (pos) => {
      if (cancelled || pos >= queue.length) return;
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => loadNext(pos + 1);
      img.onerror = () => loadNext(pos + 1);
      img.src = STEP_IMAGES[queue[pos] - 1];
    };

    const startTimer = setTimeout(() => loadNext(0), 450);
    return () => {
      cancelled = true;
      clearTimeout(startTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Smooth cross-dissolve layer tracking
  useEffect(() => {
    if (currentRef.current !== step) {
      const old = currentRef.current;
      currentRef.current = step;
      setPrevStep(old);
      const timer = setTimeout(() => setPrevStep(null), 650);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [step]);

  const motionClass = CAMERA_MOTION[step] || 'cam-zoom-center';

  return (
    <div className="story-stage-box">
      {/* Outgoing frame during smooth cinematic cross-dissolve */}
      {prevStep !== null && (
        <img
          src={STEP_IMAGES[prevStep - 1]}
          alt=""
          aria-hidden="true"
          className="cinema-frame cinema-frame-prev"
        />
      )}

      {/* Active Pixar-3D rendered frame with bespoke Ken Burns camera choreography */}
      <img
        key={`${step}-${replayKey}`}
        src={STEP_IMAGES[step - 1]}
        alt={`高楼建造第${step}步动画`}
        className={`cinema-frame cinema-frame-active ${motionClass}`}
      />

      {/* Subtle warm sunlight / transition shimmer sweep */}
      <div key={`sweep-${step}-${replayKey}`} className="cinema-light-sweep" aria-hidden="true" />

      {/* Live 60fps atmospheric dust / sparks / glass glint / energy / fireworks canvas */}
      <canvas ref={canvasRef} className="cinema-fx-canvas" aria-hidden="true" />
    </div>
  );
}
