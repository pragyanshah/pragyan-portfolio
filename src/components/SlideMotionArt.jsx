/**
 * Per-slide bespoke animated SVG motion graphics so every vertical slide
 * has unmistakable live visual movement tailored to its chapter or artifact.
 */

export function HeroBaguaOrbitArt() {
  return (
    <div className="hero-motion-ring" aria-hidden="true">
      <svg viewBox="0 0 420 420" width="100%" height="100%" fill="none">
        <circle
          cx="210"
          cy="210"
          r="192"
          stroke="#D4AF37"
          strokeOpacity="0.28"
          strokeWidth="1.4"
          strokeDasharray="10 8"
          className="spin-cw-slow"
        />
        <circle
          cx="210"
          cy="210"
          r="156"
          stroke="#34D399"
          strokeOpacity="0.34"
          strokeWidth="1.6"
          strokeDasharray="24 14"
          className="spin-ccw-slow"
        />
        <polygon
          points="210,36 333,87 384,210 333,333 210,384 87,333 36,210 87,87"
          stroke="#F5D061"
          strokeOpacity="0.22"
          strokeWidth="1.2"
          className="spin-cw-slow"
        />
        <circle cx="210" cy="18" r="4" fill="#F5D061" className="pulse-node" />
        <circle cx="210" cy="402" r="4" fill="#34D399" className="pulse-node" />
      </svg>
    </div>
  );
}

export function ChapterMotionCrest({ variant = 'lineage' }) {
  return (
    <div className="chapter-motion-crest" aria-hidden="true">
      <svg viewBox="0 0 120 120" width="94" height="94" fill="none">
        <circle
          cx="60"
          cy="60"
          r="52"
          stroke="#D4AF37"
          strokeOpacity="0.38"
          strokeWidth="1.3"
          strokeDasharray="6 6"
          className="spin-cw-slow"
        />
        <circle
          cx="60"
          cy="60"
          r="40"
          stroke="#34D399"
          strokeOpacity="0.48"
          strokeWidth="1.4"
          strokeDasharray="16 10"
          className="spin-ccw-slow"
        />
        {variant === 'lineage' && (
          <path
            d="M34 60 Q60 28 86 60 Q60 92 34 60 Z"
            stroke="#F5D061"
            strokeOpacity="0.6"
            strokeWidth="1.4"
            className="pulse-node"
          />
        )}
        {variant === 'mastery' && (
          <polygon
            points="60,22 92,60 60,98 28,60"
            stroke="#4EE1A8"
            strokeOpacity="0.65"
            strokeWidth="1.5"
            className="spin-cw-slow"
          />
        )}
        {variant === 'artifacts' && (
          <>
            <circle cx="60" cy="60" r="24" stroke="#F87171" strokeOpacity="0.65" strokeWidth="1.4" />
            <circle cx="60" cy="36" r="3.5" fill="#F5D061" className="spin-cw-slow" style={{ transformOrigin: '60px 60px' }} />
          </>
        )}
        {variant === 'honors' && (
          <g className="spin-cw-slow" style={{ transformOrigin: '60px 60px' }}>
            <line x1="60" y1="16" x2="60" y2="104" stroke="#F5D061" strokeOpacity="0.45" strokeWidth="1.2" />
            <line x1="16" y1="60" x2="104" y2="60" stroke="#F5D061" strokeOpacity="0.45" strokeWidth="1.2" />
            <line x1="29" y1="29" x2="91" y2="91" stroke="#34D399" strokeOpacity="0.4" strokeWidth="1.2" />
            <line x1="91" y1="29" x2="29" y2="91" stroke="#34D399" strokeOpacity="0.4" strokeWidth="1.2" />
          </g>
        )}
        {variant === 'summon' && (
          <>
            <circle cx="60" cy="60" r="14" stroke="#4EE1A8" strokeWidth="1.5" className="beacon-wave" />
            <circle cx="60" cy="60" r="26" stroke="#F5D061" strokeWidth="1.2" className="beacon-wave-delay" />
          </>
        )}
      </svg>
    </div>
  );
}

/**
 * Unique animated motion emblem inside each of the 3 Artifact project cards.
 */
export function ArtifactMotionGlyph({ projectId }) {
  if (projectId === 'rocketforge-3d') {
    return (
      <svg className="artifact-motion-svg" viewBox="0 0 88 88" width="76" height="76" fill="none" aria-hidden="true">
        <ellipse
          cx="44"
          cy="44"
          rx="36"
          ry="16"
          transform="rotate(-28 44 44)"
          stroke="#34D399"
          strokeOpacity="0.58"
          strokeWidth="1.4"
          strokeDasharray="6 4"
        />
        <ellipse
          cx="44"
          cy="44"
          rx="36"
          ry="16"
          transform="rotate(28 44 44)"
          stroke="#F5D061"
          strokeOpacity="0.58"
          strokeWidth="1.4"
        />
        <path d="M44 18 L51 42 L44 58 L37 42 Z" fill="#F5D061" fillOpacity="0.88" className="rocket-bob" />
        <path d="M40 56 L44 70 L48 56" stroke="#EF4444" strokeWidth="2.4" strokeLinecap="round" className="pulse-node" />
      </svg>
    );
  }

  if (projectId === 'rajshree-electronics') {
    return (
      <svg className="artifact-motion-svg" viewBox="0 0 88 88" width="76" height="76" fill="none" aria-hidden="true">
        <rect x="16" y="20" width="56" height="48" rx="6" stroke="#D4AF37" strokeOpacity="0.55" strokeWidth="1.4" />
        <path d="M24 52 L38 38 L50 46 L66 28" stroke="#34D399" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="draw-pulse" />
        <circle cx="24" cy="52" r="3" fill="#F5D061" />
        <circle cx="38" cy="38" r="3" fill="#34D399" />
        <circle cx="50" cy="46" r="3" fill="#F5D061" />
        <circle cx="66" cy="28" r="3.5" fill="#34D399" className="pulse-node" />
      </svg>
    );
  }

  // Smart Attendance System — Biometric Sonar Fingerprint Rings
  return (
    <svg className="artifact-motion-svg" viewBox="0 0 88 88" width="76" height="76" fill="none" aria-hidden="true">
      <circle cx="44" cy="44" r="34" stroke="#34D399" strokeOpacity="0.45" strokeWidth="1.2" className="beacon-wave" />
      <circle cx="44" cy="44" r="24" stroke="#F5D061" strokeOpacity="0.65" strokeWidth="1.4" strokeDasharray="8 5" className="spin-cw-slow" />
      <path d="M32 46 C32 34, 56 34, 56 46 C56 54, 50 60, 44 60" stroke="#34D399" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M38 46 C38 40, 50 40, 50 46 C50 52, 46 55, 42 55" stroke="#F5D061" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="20" y1="44" x2="68" y2="44" stroke="#EF4444" strokeOpacity="0.7" strokeWidth="1.5" className="scan-sweep" />
    </svg>
  );
}
