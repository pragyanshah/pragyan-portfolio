/**
 * Chinese Guochao / Wuxia visual ornaments:
 * - Shan-Shui ink mountain silhouettes
 * - Xiangyun auspicious cloud-knot corners
 * - Bagua emblem crest
 * - Imperial honor seal medallions
 */

export function InkMountainsBackdrop() {
  return (
    <div className="shan-shui-backdrop" aria-hidden="true">
      <svg
        viewBox="0 0 1440 340"
        preserveAspectRatio="none"
        width="100%"
        height="100%"
        fill="none"
      >
        <defs>
          <linearGradient id="farRidge" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#10B981" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#08110F" stopOpacity="0.88" />
          </linearGradient>
          <linearGradient id="midRidge" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#132A24" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#070E0D" stopOpacity="0.98" />
          </linearGradient>
          <linearGradient id="goldPeakLine" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#D4AF37" stopOpacity="0" />
            <stop offset="35%" stopColor="#D4AF37" stopOpacity="0.45" />
            <stop offset="70%" stopColor="#10B981" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Distant Misty Shan-Shui Peaks */}
        <path
          d="M0 245 Q 160 120, 320 205 T 640 135 T 960 190 T 1260 110 L 1440 185 L 1440 340 L 0 340 Z"
          fill="url(#farRidge)"
        />
        <path
          d="M0 245 Q 160 120, 320 205 T 640 135 T 960 190 T 1260 110 L 1440 185"
          stroke="url(#goldPeakLine)"
          strokeWidth="1.4"
        />

        {/* Foreground Ink Ridges */}
        <path
          d="M0 285 Q 210 195, 410 265 T 820 205 T 1180 255 T 1440 220 L 1440 340 L 0 340 Z"
          fill="url(#midRidge)"
        />
      </svg>
    </div>
  );
}

/**
 * Auspicious Chinese Cloud-Knot (祥云) Corner Ornaments in Antique Gold.
 */
export function CloudCorners() {
  const cornerSvg = (
    <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path
        d="M2 2 H22 M2 2 V22 M6 6 H16 C18 6, 18 10, 15 10 H10 C8 10, 8 14, 11 14 M6 6 V16 C6 18, 10 18, 10 15"
        stroke="#D4AF37"
        strokeOpacity="0.68"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );

  return (
    <>
      <span className="cloud-corner corner-tl" aria-hidden="true">{cornerSvg}</span>
      <span className="cloud-corner corner-tr" aria-hidden="true">{cornerSvg}</span>
      <span className="cloud-corner corner-bl" aria-hidden="true">{cornerSvg}</span>
      <span className="cloud-corner corner-br" aria-hidden="true">{cornerSvg}</span>
    </>
  );
}

/**
 * Rotating Bagua / Jade Medallion crest for brand logo & transitions.
 */
export function BaguaCrest({ size = 40 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className="bagua-crest-svg"
      aria-hidden="true"
    >
      <polygon
        points="32,4 52,12 60,32 52,52 32,60 12,52 4,32 12,12"
        stroke="#D4AF37"
        strokeWidth="1.8"
        fill="rgba(16, 185, 129, 0.1)"
      />
      <circle cx="32" cy="32" r="19" stroke="#10B981" strokeOpacity="0.72" strokeWidth="1.3" />
      <circle cx="32" cy="32" r="11" stroke="#D4AF37" strokeOpacity="0.65" strokeWidth="1" strokeDasharray="3 3" />
      <text
        x="32"
        y="37"
        textAnchor="middle"
        fill="#F5D061"
        fontFamily="Noto Serif SC, serif"
        fontSize="15"
        fontWeight="700"
      >
        印
      </text>
    </svg>
  );
}

/**
 * Imperial Honor Seal Medallion (vermilion or gold) for achievements.
 */
export function HonorSealBadge({ char = '十强', tone = 'vermilion' }) {
  const isVermilion = tone === 'vermilion';
  const ring = isVermilion ? '#EF4444' : '#D4AF37';
  const bg = isVermilion ? 'rgba(185, 28, 28, 0.22)' : 'rgba(212, 175, 55, 0.16)';
  const text = isVermilion ? '#FCA5A5' : '#F5D061';

  return (
    <div
      className="honor-seal-badge"
      style={{
        borderColor: ring,
        background: bg,
        boxShadow: `0 0 22px -6px ${ring}`,
      }}
      aria-hidden="true"
    >
      <div className="honor-seal-inner" style={{ borderColor: ring, color: text }}>
        <span>{char}</span>
      </div>
    </div>
  );
}

/**
 * Jade & Gold ornamental divider between vertical scroll cards.
 */
export function WuxiaDivider({ label }) {
  return (
    <div className="wuxia-divider" aria-hidden="true">
      <span className="wuxia-divider-line" />
      <span className="wuxia-divider-gem">◆ {label ? `${label} · ` : ''}❖</span>
      <span className="wuxia-divider-line" />
    </div>
  );
}
