import { useEffect, useRef } from 'react';

/**
 * Lightweight 60fps interactive constellation & telemetry particle canvas.
 * Connects nearby nodes subtly and reacts gently to pointer position (zero shadowBlur).
 */
export default function AmbientMotionCanvas({ theme = 'dark' }) {
  const canvasRef = useRef(null);
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const nodeCount = width < 768 ? 20 : 34;
    const nodes = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.42,
      vy: (Math.random() - 0.5) * 0.42,
      r: 1.4 + Math.random() * 1.8,
      accent: Math.random() > 0.38,
    }));

    const pointer = { x: -9999, y: -9999 };
    const onMove = (e) => {
      if (e.pointerType === 'mouse') {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
      }
    };
    const onLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };
    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerleave', onLeave);
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const loop = () => {
      ctx.clearRect(0, 0, width, height);
      const isLight = themeRef.current === 'light';
      const primaryRgb = isLight ? '225, 77, 42' : '255, 107, 53';
      const goldRgb = isLight ? '180, 118, 28' : '245, 194, 122';

      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        // Soft magnetic attraction near pointer
        const pdx = pointer.x - n.x;
        const pdy = pointer.y - n.y;
        const pdist = Math.hypot(pdx, pdy);
        if (pdist < 160 && pdist > 1) {
          ctx.strokeStyle = `rgba(${primaryRgb}, ${((1 - pdist / 160) * 0.24).toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }

        // Connect neighboring nodes
        for (let j = i + 1; j < nodes.length; j += 1) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130) {
            ctx.strokeStyle = `rgba(${goldRgb}, ${((1 - dist / 130) * (isLight ? 0.14 : 0.12)).toFixed(3)})`;
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = n.accent
          ? `rgba(${primaryRgb}, ${isLight ? 0.42 : 0.55})`
          : `rgba(${goldRgb}, ${isLight ? 0.36 : 0.48})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(loop);
    };

    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerleave', onLeave);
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
        zIndex: 0,
      }}
    />
  );
}
