import { useEffect, useMemo, useRef } from 'react';
import { X } from 'lucide-react';
import { windField } from '../utils/windPhysics';

/**
 * Zero-re-render parallax backdrop updated directly by the camera rAF loop via imperative refs.
 */
export function ParallaxStageBackdrop({ activeAtmosphere, sunRef, moonRef, farRidgeRef, midRidgeRef }) {
  return (
    <>
      <div
        className="stage-sky"
        aria-hidden="true"
        style={{ background: activeAtmosphere.skyGradient }}
      />

      <div ref={sunRef} className="celestial-sun" aria-hidden="true" />
      <div ref={moonRef} className="celestial-moon" aria-hidden="true" />

      <div className="shan-shui-backdrop" aria-hidden="true">
        <svg viewBox="0 0 1440 360" preserveAspectRatio="none" width="100%" height="100%" fill="none">
          <defs>
            <linearGradient id="farRidge" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10B981" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#060F0D" stopOpacity="0.92" />
            </linearGradient>
            <linearGradient id="midRidge" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#122B24" stopOpacity="0.84" />
              <stop offset="100%" stopColor="#050C0A" stopOpacity="0.98" />
            </linearGradient>
            <linearGradient id="goldPeakLine" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#E2BC4A" stopOpacity="0" />
              <stop offset="35%" stopColor="#E2BC4A" stopOpacity="0.48" />
              <stop offset="70%" stopColor="#4EE1A8" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#E2BC4A" stopOpacity="0" />
            </linearGradient>
          </defs>

          <g ref={farRidgeRef}>
            <path
              d="M0 230 Q 170 95, 340 190 T 680 115 T 1010 180 T 1280 95 L 1440 175 L 1440 380 L 0 380 Z"
              fill="url(#farRidge)"
            />
            <path
              d="M0 230 Q 170 95, 340 190 T 680 115 T 1010 180 T 1280 95 L 1440 175"
              stroke="url(#goldPeakLine)"
              strokeWidth="1.4"
            />
          </g>

          <g ref={midRidgeRef}>
            <path
              d="M0 285 Q 210 195, 420 265 T 830 205 T 1180 255 T 1440 218 L 1440 380 L 0 380 Z"
              fill="url(#midRidge)"
            />
          </g>
        </svg>
      </div>
    </>
  );
}

/**
 * Hanging Mastery Slip with zero-reflow spring-pendulum physics reacting to scroll jolts & wind.
 */
export function HangingMasterySlip({ children, index = 0 }) {
  const slipRef = useRef(null);

  useEffect(() => {
    const el = slipRef.current;
    if (!el) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    let angle = 0;
    let vel = 0;
    const w0 = 3.2 + (index % 3) * 0.35;
    const damping = 0.25;
    const sampleX = 240 + (index % 2) * 460;
    const sampleY = 260 + Math.floor(index / 2) * 220;
    let lastTime = performance.now();
    let rafId = 0;

    const step = (now) => {
      const dt = Math.min(0.032, (now - lastTime) / 1000);
      lastTime = now;

      const wind = windField.sampleAt(sampleX, sampleY);
      const target = Math.max(-0.06, Math.min(0.06, wind * 0.02));
      const acc = -w0 * w0 * (angle - target) - 2 * damping * w0 * vel - windField.jolt * 0.000014;
      vel += acc * dt;
      angle = Math.max(-0.08, Math.min(0.08, angle + vel * dt));

      el.style.transform = `rotate(${(angle * 57.296).toFixed(2)}deg)`;
      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [index]);

  return (
    <div ref={slipRef} className="hanging-slip">
      <div className="slip-rod" aria-hidden="true">
        <span className="slip-knot" />
      </div>
      <div className="slip-paper">{children}</div>
      <div className="slip-bottom-bar" aria-hidden="true" />
    </div>
  );
}

/**
 * Interactive 3D perspective tilt + cursor spotlight + deckle-edge card.
 */
export function DeckleArtifactCard({ children, seed = 0, className = '' }) {
  const cardRef = useRef(null);

  const clipPoly = useMemo(() => {
    let s = (seed + 1) * 97;
    const rand = () => {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
    const pts = [];
    for (let i = 0; i <= 10; i += 1) {
      pts.push(`${(i * 10).toFixed(1)}% ${(rand() * 2.4).toFixed(1)}px`);
    }
    for (let i = 1; i < 10; i += 1) {
      pts.push(`calc(100% - ${(rand() * 2.4).toFixed(1)}px) ${(i * 10).toFixed(1)}%`);
    }
    for (let i = 10; i >= 0; i -= 1) {
      pts.push(`${(i * 10).toFixed(1)}% calc(100% - ${(rand() * 2.4).toFixed(1)}px)`);
    }
    for (let i = 9; i >= 1; i -= 1) {
      pts.push(`${(rand() * 2.4).toFixed(1)}px ${(i * 10).toFixed(1)}%`);
    }
    return `polygon(${pts.join(', ')})`;
  }, [seed]);

  const handleMove = (e) => {
    if (e.pointerType !== 'mouse' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    cardRef.current.style.setProperty('--tilt-x', `${((0.5 - py) * 4.5).toFixed(2)}deg`);
    cardRef.current.style.setProperty('--tilt-y', `${((px - 0.5) * 5.5).toFixed(2)}deg`);
    cardRef.current.style.setProperty('--mx', `${Math.round(px * 100)}%`);
    cardRef.current.style.setProperty('--my', `${Math.round(py * 100)}%`);
  };

  const handleLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.setProperty('--tilt-x', '0deg');
    cardRef.current.style.setProperty('--tilt-y', '0deg');
  };

  return (
    <div
      ref={cardRef}
      className={`scroll-card tilt-card deckle-card ${className}`.trim()}
      style={{ clipPath: clipPoly }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      {children}
    </div>
  );
}

export function TopScrollRoller({ cylRef }) {
  return (
    <div className="stage-roller stage-roller-top" aria-hidden="true">
      <div ref={cylRef} className="roller-cyl" />
    </div>
  );
}

export function BottomScrollRoller({ cylRef }) {
  return (
    <div className="stage-roller stage-roller-bottom" aria-hidden="true">
      <div ref={cylRef} className="roller-cyl" />
    </div>
  );
}

export function IndexPopDrawer({ open, chapters, activeChapterId, onSelectChapter, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Scroll Index" onClick={onClose}>
      <div className="index-pop-panel" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close index">
          <X size={18} />
        </button>
        <span className="honor-kicker">目录 · SCROLL INDEX</span>
        <h2 className="artifact-title" style={{ marginBottom: '1rem' }}>
          Glide to Scene
        </h2>
        <div className="index-list">
          {chapters.map((ch) => (
            <button
              key={ch.id}
              type="button"
              className={`index-item-btn ${activeChapterId === ch.id ? 'is-current' : ''}`}
              onClick={() => {
                onSelectChapter(ch.id);
                onClose();
              }}
            >
              <span className="index-item-cn">{ch.cn}</span>
              <span className="index-item-meta">
                <strong>{ch.title}</strong>
                <small>{ch.sub} · {ch.atmosphereName}</small>
              </span>
              <span className="index-item-arrow">↓</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
