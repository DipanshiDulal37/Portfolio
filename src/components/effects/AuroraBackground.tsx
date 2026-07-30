// ============================================================
// AuroraBackground — Animated gradient aurora (Blue/Purple theme)
// ============================================================

import { motion } from 'framer-motion';

interface AuroraBackgroundProps {
  className?: string;
}

export default function AuroraBackground({ className = '' }: AuroraBackgroundProps) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {/* Primary blue aurora blob */}
      <motion.div
        className="absolute -top-1/4 -left-1/4 h-[700px] w-[700px] rounded-full opacity-[0.18] blur-[130px]"
        style={{ background: 'radial-gradient(circle, #3B82F6, transparent)' }}
        animate={{
          x: [0, 100, -60, 0],
          y: [0, -80, 60, 0],
          scale: [1, 1.2, 0.9, 1],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Secondary purple aurora blob */}
      <motion.div
        className="absolute top-1/4 -right-1/4 h-[600px] w-[600px] rounded-full opacity-[0.15] blur-[120px]"
        style={{ background: 'radial-gradient(circle, #8B5CF6, transparent)' }}
        animate={{
          x: [0, -80, 50, 0],
          y: [0, 100, -40, 0],
          scale: [1, 0.85, 1.1, 1],
        }}
        transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Accent green blob (subtle) */}
      <motion.div
        className="absolute -bottom-1/4 left-1/3 h-[450px] w-[450px] rounded-full opacity-[0.08] blur-[110px]"
        style={{ background: 'radial-gradient(circle, #22C55E, transparent)' }}
        animate={{
          x: [0, 60, -80, 0],
          y: [0, -60, 40, 0],
          scale: [1, 1.15, 0.85, 1],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Central soft glow */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full opacity-[0.06] blur-[150px]"
        style={{ background: 'radial-gradient(circle, #6366F1, transparent)' }}
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.06, 0.1, 0.06],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  );
}
