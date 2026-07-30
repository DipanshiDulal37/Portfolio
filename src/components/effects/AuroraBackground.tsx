// ============================================================
// AuroraBackground — Navy Blue, Neon Pink, Magenta & Cyber Neon Black Aurora
// ============================================================

import { motion } from 'framer-motion';

interface AuroraBackgroundProps {
  className?: string;
}

export default function AuroraBackground({ className = '' }: AuroraBackgroundProps) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {/* Primary Electric Neon Pink Blob */}
      <motion.div
        className="absolute -top-1/4 -left-1/4 h-[750px] w-[750px] rounded-full opacity-[0.22] blur-[130px]"
        style={{ background: 'radial-gradient(circle, #FF007F, #080C1D 70%)' }}
        animate={{
          x: [0, 110, -70, 0],
          y: [0, -90, 70, 0],
          scale: [1, 1.25, 0.9, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Secondary Vibrant Magenta Blob */}
      <motion.div
        className="absolute top-1/4 -right-1/4 h-[680px] w-[680px] rounded-full opacity-[0.20] blur-[120px]"
        style={{ background: 'radial-gradient(circle, #D946EF, #050508 75%)' }}
        animate={{
          x: [0, -90, 60, 0],
          y: [0, 110, -50, 0],
          scale: [1, 0.85, 1.15, 1],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Deep Navy Blue Central Blob */}
      <motion.div
        className="absolute -bottom-1/4 left-1/4 h-[650px] w-[650px] rounded-full opacity-[0.35] blur-[120px]"
        style={{ background: 'radial-gradient(circle, #0D1738, #000000 80%)' }}
        animate={{
          x: [0, 70, -90, 0],
          y: [0, -70, 50, 0],
          scale: [1, 1.2, 0.85, 1],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Neon Black / Cyber Obsidian Center Shadow Layer */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[550px] w-[550px] rounded-full opacity-[0.15] blur-[140px]"
        style={{ background: 'radial-gradient(circle, #FF00A0 0%, #050508 60%, transparent 100%)' }}
        animate={{
          scale: [1, 1.35, 1],
          opacity: [0.12, 0.20, 0.12],
        }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  );
}
