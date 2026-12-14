import { useEffect, useRef } from 'react';
import { windField } from '../utils/windPhysics';

/**
 * High-FPS 2D Atmospheric Motion Canvas (zero shadowBlur bottlenecks):
 * - Glowing Qi silk ribbons (layered crisp strokes)
 * - Gliding ink-silhouette crane flocks
 * - Wind-swept jade/gold petals & warm drifting sky lanterns
 */
export default function MotionGraphicsCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const petals = Array.from({ length: width < 768 ? 14 : 26 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 3.5 + Math.random() * 4.8,
      vx: (Math.random() - 0.35) * 0.45,
      vy: 0.38 + Math.random() * 0.6,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.03,
      phase: Math.random() * Math.PI * 2,
      tone:
        Math.random() > 0.45
          ? 'rgba(247, 223, 141, 0.56)'
          : Math.random() > 0.25
            ? 'rgba(78, 225, 168, 0.5)'
            : 'rgba(248, 113, 113, 0.42)',
    }));

    const lanterns = Array.from({ length: 5 }, (_, i) => ({
      x: width * (0.08 + i * 0.21),
      y: height * (0.2 + Math.random() * 0.8),
      vy: -0.24 - Math.random() * 0.2,
      phase: Math.random() * Math.PI * 2,
      scale: 0.65 + (i % 3) * 0.16,
    }));

    const flocks = [];
    let nextFlockAt = 1000;

    const spawnFlock = (now) => {
      const dir = Math.random() > 0.35 ? 1 : -1;
      const count = 2 + Math.floor(Math.random() * 3);
      const baseY = height * (0.14 + Math.random() * 0.24);
      const scale = 0.72 + Math.random() * 0.4;
      const birds = Array.from({ length: count }, (_, idx) => ({
        ox: -idx * 24 * dir,
        oy: (idx % 2 === 0 ? 1 : -1) * Math.ceil(idx / 2) * 12,
        phase: Math.random() * Math.PI * 2,
      }));
      flocks.push({
        x: dir > 0 ? -70 : width + 70,
        y: baseY,
        dir,
        speed: (0.85 + Math.random() * 0.5) * dir,
        scale,
        alpha: 0.4 + Math.random() * 0.2,
        birds,
      });
      nextFlockAt = now + 9500 + Math.random() * 10000;
    };

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const drawRibbon = (yBase, amp, freq, phaseOffset, color, glowColor, lw, t) => {
      ctx.beginPath();
      const windPush = windField.drag * 12;
      for (let x = 0; x <= width; x += 36) {
        const y =
          yBase +
          Math.sin(x * freq + t + phaseOffset) * (amp + Math.abs(windPush)) +
          Math.cos(x * freq * 0.55 - t * 0.8) * (amp * 0.42);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = glowColor;
      ctx.lineWidth = lw * 3.2;
      ctx.stroke();

      ctx.strokeStyle = color;
      ctx.lineWidth = lw;
      ctx.stroke();
    };

    const drawBird = (x, y, scale, dir, flap, alpha) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(dir * scale, scale);
      ctx.strokeStyle = `rgba(247, 223, 141, ${alpha})`;
      ctx.lineWidth = 1.7;
      ctx.lineCap = 'round';
      const wingY = Math.sin(flap) * 7;
      ctx.beginPath();
      ctx.moveTo(-10, wingY);
      ctx.quadraticCurveTo(-4, -3, 0, 0);
      ctx.quadraticCurveTo(4, -3, 10, wingY * 0.85);
      ctx.stroke();
      ctx.restore();
    };

    let rafId = 0;
    let t = 0;

    const loop = (now) => {
      ctx.clearRect(0, 0, width, height);
      t += 0.015 * windField.energy;

      // Fast layered Qi ribbons (zero shadowBlur!)
      drawRibbon(height * 0.25, 22, 0.0036, 0, 'rgba(78, 225, 168, 0.22)', 'rgba(16, 185, 129, 0.06)', 1.6, t);
      drawRibbon(height * 0.54, 26, 0.003, 1.8, 'rgba(247, 223, 141, 0.2)', 'rgba(226, 188, 74, 0.05)', 1.4, t);
      drawRibbon(height * 0.78, 18, 0.0042, 3.4, 'rgba(248, 113, 113, 0.14)', 'rgba(239, 68, 68, 0.04)', 1.2, t);

      // Sky lanterns drawn directly in canvas
      for (let i = 0; i < lanterns.length; i += 1) {
        const l = lanterns[i];
        l.phase += 0.015;
        l.y += l.vy;
        const lx = l.x + Math.sin(l.phase) * 12;
        if (l.y < -50) l.y = height + 40;

        ctx.save();
        ctx.translate(lx, l.y);
        ctx.scale(l.scale, l.scale);
        ctx.fillStyle = 'rgba(245, 158, 11, 0.14)';
        ctx.beginPath();
        ctx.arc(0, 0, 26, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = 'rgba(220, 68, 38, 0.72)';
        ctx.strokeStyle = 'rgba(253, 224, 71, 0.6)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(-9, -13, 18, 24, 4);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#fef08a';
        ctx.beginPath();
        ctx.arc(0, 7, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Crane Flocks
      if (now > nextFlockAt && flocks.length < 2) {
        spawnFlock(now);
      }
      for (let i = flocks.length - 1; i >= 0; i -= 1) {
        const f = flocks[i];
        f.x += f.speed;
        f.y += Math.sin(now * 0.0008 + i) * 0.14;
        for (let b = 0; b < f.birds.length; b += 1) {
          const bird = f.birds[b];
          bird.phase += 0.11;
          drawBird(f.x + bird.ox, f.y + bird.oy, f.scale, f.dir, bird.phase, f.alpha);
        }
        if (f.x < -180 || f.x > width + 180) {
          flocks.splice(i, 1);
        }
      }

      // Wind-swept Blossom & Spirit Petals
      for (let i = 0; i < petals.length; i += 1) {
        const p = petals[i];
        const wind = windField.sampleAt(p.x, p.y);
        p.phase += 0.024;
        p.x += p.vx + wind * 1.45 + Math.sin(p.phase) * 0.45;
        p.y += p.vy * windField.energy + Math.abs(wind) * 0.22;
        p.rot += p.rotSpeed + wind * 0.015;

        if (p.y > height + 24) {
          p.y = -18;
          p.x = Math.random() * width;
        } else if (p.y < -30) {
          p.y = height + 18;
        }
        if (p.x > width + 24) p.x = -18;
        if (p.x < -24) p.x = width + 18;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.tone;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.48, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      rafId = window.requestAnimationFrame(loop);
    };

    window.addEventListener('resize', onResize);
    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 5,
      }}
    />
  );
}
