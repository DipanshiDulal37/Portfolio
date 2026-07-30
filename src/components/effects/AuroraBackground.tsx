// ============================================================
// AuroraBackground — Electric Neon Pink Aurora Engine
// ============================================================

import { motion } from 'framer-motion';

interface AuroraBackgroundProps {
  className?: string;
}

export default function AuroraBackground({ className = '' }: AuroraBackgroundProps) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {/* Primary Electric Neon Pink Glow */}
      <motion.div
        className="absolute -top-1/4 -left-1/4 h-[800px] w-[800px] rounded-full opacity-[0.32] blur-[130px]"
        style={{ background: 'radial-gradient(circle, #FF007F, #14020E 75%)' }}
        animate={{
          x: [0, 120, -80, 0],
          y: [0, -100, 80, 0],
          scale: [1, 1.3, 0.88, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Hot Neon Pink Flare */}
      <motion.div
        className="absolute top-1/4 -right-1/4 h-[720px] w-[720px] rounded-full opacity-[0.28] blur-[120px]"
        style={{ background: 'radial-gradient(circle, #FF1493, #1A0213 75%)' }}
        animate={{
          x: [0, -100, 70, 0],
          y: [0, 120, -60, 0],
          scale: [1, 0.85, 1.2, 1],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Deep Magenta & Rose Glow */}
      <motion.div
        className="absolute -bottom-1/4 left-1/4 h-[700px] w-[700px] rounded-full opacity-[0.30] blur-[130px]"
        style={{ background: 'radial-gradient(circle, #E0115F, #14020E 80%)' }}
        animate={{
          x: [0, 80, -100, 0],
          y: [0, -80, 60, 0],
          scale: [1, 1.25, 0.85, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Central Neon Pink Pulse */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full opacity-[0.22] blur-[140px]"
        style={{ background: 'radial-gradient(circle, #FF2D95 0%, #14020E 70%, transparent 100%)' }}
        animate={{
          scale: [1, 1.4, 1],
          opacity: [0.18, 0.28, 0.18],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  );
}
