// ============================================================
// ScalezixLogo — Vibrant Color Tech Emblem
// ============================================================

export default function ScalezixLogo({ className = 'h-12 w-12' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Scalezix Logo"
    >
      <defs>
        {/* Pink to Cyan Gradient */}
        <linearGradient id="szGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF007F" />
          <stop offset="50%" stopColor="#D946EF" />
          <stop offset="100%" stopColor="#00F5D4" />
        </linearGradient>

        {/* Violet to Gold Gradient */}
        <linearGradient id="szGradient2" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="50%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#FF007F" />
        </linearGradient>

        {/* Core Glow Filter */}
        <filter id="szGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* Outer Hexagonal Shield Frame */}
      <polygon
        points="50,6 88,27 88,73 50,94 12,73 12,27"
        stroke="url(#szGradient1)"
        strokeWidth="3.5"
        strokeLinejoin="round"
        fill="rgba(255, 0, 127, 0.08)"
        filter="url(#szGlow)"
      />

      {/* Inner Scalezix 'S' Geometric Bolt Path 1 */}
      <path
        d="M62 26 H36 C28 26 24 32 24 38 C24 46 32 48 48 50 C64 52 72 54 72 62 C72 68 68 74 60 74 H34"
        stroke="url(#szGradient1)"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Inner Scalezix 'S' Accent Path 2 */}
      <path
        d="M66 22 L74 30 L54 50 L76 72"
        stroke="url(#szGradient2)"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.85"
      />

      {/* Core Glowing Diamond Spark Dot */}
      <circle cx="50" cy="50" r="4.5" fill="#00F5D4" filter="url(#szGlow)" />
      <circle cx="26" cy="38" r="3" fill="#FF007F" />
      <circle cx="70" cy="62" r="3" fill="#38BDF8" />
    </svg>
  );
}
