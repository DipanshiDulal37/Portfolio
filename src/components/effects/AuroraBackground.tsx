// ============================================================
// AuroraBackground — Animated gradient aurora effect
// ============================================================

import { motion } from 'framer-motion';

interface AuroraBackgroundProps {
  className?: string;
}

export default function AuroraBackground({ className = '' }: AuroraBackgroundProps) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {/* Primary neon blue blob */}
      <motion.div
        className="absolute -top-1/4 -left-1/4 h-[600px] w-[600px] rounded-full opacity-20 blur-[120px]"
        style={{ background: 'radial-gradient(circle, #00F0FF, transparent)' }}
        animate={{
          x: [0, 100, -50, 0],
          y: [0, -80, 60, 0],
          scale: [1, 1.2, 0.9, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Secondary neon pink blob */}
      <motion.div
        className="absolute top-1/3 -right-1/4 h-[500px] w-[500px] rounded-full opacity-15 blur-[120px]"
        style={{ background: 'radial-gradient(circle, #FF007F, transparent)' }}
        animate={{
          x: [0, -80, 50, 0],
          y: [0, 100, -40, 0],
          scale: [1, 0.8, 1.1, 1],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Accent neon blue/pink blend blob */}
      <motion.div
        className="absolute -bottom-1/4 left-1/3 h-[400px] w-[400px] rounded-full opacity-10 blur-[100px]"
        style={{ background: 'radial-gradient(circle, #FF007F, transparent)' }}
        animate={{
          x: [0, 60, -80, 0],
          y: [0, -60, 40, 0],
          scale: [1, 1.15, 0.85, 1],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  );
}
