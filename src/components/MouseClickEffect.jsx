import { useEffect, useRef } from 'react';
import { wuxiaAudio } from '../utils/wuxiaAudio';
import { windField } from '../utils/windPhysics';

/**
 * Lean high-FPS Wuxia Cursor Graphics Engine (zero shadowBlur lag):
 * - Instant diamond tip + trailing Bagua reticle
 * - Smooth calligraphy Qi ribbon trail
 * - Expanding 8-petal Bagua Mandala + triple shockwave + sparks on click
 */
export default function MouseClickEffect({ onQiPulse }) {
  const canvasRef = useRef(null);
  const reticleRef = useRef(null);
  const tipRef = useRef(null);
  const pulseCallbackRef = useRef(onQiPulse);
  pulseCallbackRef.current = onQiPulse;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const bursts = [];
    const sparks = [];
    const trail = [];

    const mouse = { x: width / 2, y: height / 2, rx: width / 2, ry: height / 2, active: false, hovering: false };
    let lastSparkTime = 0;
    let rafId = 0;

    const spawnBurst = (x, y) => {
      bursts.push({ x, y, r: 6, maxR: 62, alpha: 0.95, rot: 0, isMandala: true });
      bursts.push({ x, y, r: 4, maxR: 92, alpha: 0.9, color: '#10B981', lineWidth: 2.2 });
      bursts.push({ x, y, r: 2, maxR: 58, alpha: 0.9, color: '#F5D061', lineWidth: 1.7 });

      const count = 14;
      for (let i = 0; i < count; i += 1) {
        const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.25;
        const speed = 2.2 + Math.random() * 4.0;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 2.0 + Math.random() * 2.4,
          alpha: 1,
          decay: 0.025 + Math.random() * 0.02,
          color: i % 3 === 0 ? '#EF4444' : i % 2 === 0 ? '#4EE1A8' : '#F7DF8D',
        });
      }
    };

    const drawMandala = (b) => {
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(b.rot);
      ctx.globalAlpha = b.alpha;
      ctx.strokeStyle = '#F7DF8D';
      ctx.lineWidth = 1.25;

      for (let i = 0; i < 8; i += 1) {
        const a = (i / 8) * Math.PI * 2;
        const px = Math.cos(a) * b.r;
        const py = Math.sin(a) * b.r;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * (b.r * 0.35), Math.sin(a) * (b.r * 0.35));
        ctx.lineTo(px, py);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(px, py, 2.1, 0, Math.PI * 2);
        ctx.fillStyle = i % 2 === 0 ? '#4EE1A8' : '#F7DF8D';
        ctx.fill();
      }

      ctx.strokeStyle = '#4EE1A8';
      ctx.beginPath();
      for (let i = 0; i <= 8; i += 1) {
        const a = (i / 8) * Math.PI * 2;
        const x = Math.cos(a) * (b.r * 0.72);
        const y = Math.sin(a) * (b.r * 0.72);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();
    };

    const onPointerDown = (e) => {
      spawnBurst(e.clientX, e.clientY);
      wuxiaAudio.playChime(0.08);
      if (pulseCallbackRef.current) pulseCallbackRef.current();
    };

    const onPointerMove = (e) => {
      if (e.pointerType !== 'mouse') return;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;

      const target = e.target;
      mouse.hovering = Boolean(
        target &&
          target.closest &&
          target.closest('a, button, [role="button"], .scroll-card, .tech-pill, .honor-seal-badge')
      );

      if (tipRef.current) {
        tipRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) rotate(45deg) scale(${mouse.hovering ? 1.35 : 1})`;
        tipRef.current.style.opacity = '1';
      }

      trail.push({ x: e.clientX, y: e.clientY, life: 1 });
      if (trail.length > 16) trail.shift();

      const now = performance.now();
      if (now - lastSparkTime > 48) {
        lastSparkTime = now;
        const vx = e.movementX || (Math.random() - 0.5) * 4;
        windField.addPuff(e.clientX, e.clientY, vx);
        sparks.push({
          x: e.clientX + (Math.random() - 0.5) * 10,
          y: e.clientY + (Math.random() - 0.5) * 10,
          vx: (Math.random() - 0.5) * 0.9,
          vy: -0.5 - Math.random() * 1.0,
          size: 1.5 + Math.random() * 1.6,
          alpha: 0.75,
          decay: 0.036,
          color: Math.random() > 0.45 ? '#4EE1A8' : '#F7DF8D',
        });
      }
    };

    const onPointerLeave = () => {
      mouse.active = false;
      if (reticleRef.current) reticleRef.current.style.opacity = '0';
      if (tipRef.current) tipRef.current.style.opacity = '0';
    };

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const loop = () => {
      ctx.clearRect(0, 0, width, height);

      if (mouse.active && reticleRef.current) {
        mouse.rx += (mouse.x - mouse.rx) * 0.25;
        mouse.ry += (mouse.y - mouse.ry) * 0.25;
        const scale = mouse.hovering ? 1.4 : 1;
        reticleRef.current.style.opacity = '1';
        reticleRef.current.style.transform = `translate3d(${mouse.rx}px, ${mouse.ry}px, 0) scale(${scale})`;
        reticleRef.current.classList.toggle('is-locked', mouse.hovering);
      }

      if (trail.length > 2) {
        for (let i = 1; i < trail.length; i += 1) {
          const p0 = trail[i - 1];
          const p1 = trail[i];
          const t = i / trail.length;
          ctx.globalAlpha = Math.max(0, p1.life * 0.5 * t);
          ctx.strokeStyle = i > trail.length * 0.6 ? '#F7DF8D' : '#10B981';
          ctx.lineWidth = Math.max(1, t * 4.2);
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
        for (let i = trail.length - 1; i >= 0; i -= 1) {
          trail[i].life -= 0.065;
          if (trail[i].life <= 0) trail.splice(i, 1);
        }
      }

      for (let i = bursts.length - 1; i >= 0; i -= 1) {
        const b = bursts[i];
        b.r += (b.maxR - b.r) * 0.14;
        b.alpha -= 0.028;
        if (b.isMandala) b.rot += 0.045;

        if (b.alpha <= 0.02) {
          bursts.splice(i, 1);
          continue;
        }

        if (b.isMandala) {
          drawMandala(b);
        } else {
          ctx.save();
          ctx.globalAlpha = b.alpha;
          ctx.strokeStyle = b.color;
          ctx.lineWidth = b.lineWidth;
          ctx.beginPath();
          ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
      }

      for (let i = sparks.length - 1; i >= 0; i -= 1) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.94;
        s.vy *= 0.94;
        s.alpha -= s.decay;

        if (s.alpha <= 0.02) {
          sparks.splice(i, 1);
          continue;
        }

        ctx.globalAlpha = s.alpha;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      rafId = window.requestAnimationFrame(loop);
    };

    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('resize', onResize);
    loop();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <>
      <div ref={reticleRef} className="qi-cursor-reticle" aria-hidden="true">
        <span className="reticle-ring" />
      </div>
      <div ref={tipRef} className="qi-cursor-tip" aria-hidden="true" />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 120,
        }}
      />
    </>
  );
}
