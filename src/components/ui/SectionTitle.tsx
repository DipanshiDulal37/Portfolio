// ============================================================
// SectionTitle — Consistent section heading (Blue/Purple theme)
// ============================================================

import { motion } from 'framer-motion';
import { useScrollReveal } from '../../hooks/useScrollReveal';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  className?: string;
  align?: 'left' | 'center';
}

export default function SectionTitle({
  title,
  subtitle,
  className = '',
  align = 'center',
}: SectionTitleProps) {
  const { ref, isVisible } = useScrollReveal();

  const alignClass = align === 'left' ? 'text-left' : 'text-center';
  const lineAlign = align === 'left' ? 'mr-auto' : 'mx-auto';

  return (
    <motion.div
      ref={ref}
      className={`mb-16 ${alignClass} ${className}`}
      initial={{ opacity: 0, y: 30 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      {subtitle && (
        <motion.span
          className="mb-3 inline-block rounded-full border border-blue-500/25 bg-blue-500/10 px-4 py-1.5 font-mono text-xs tracking-wider text-blue-400"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isVisible ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.1 }}
        >
          {subtitle}
        </motion.span>
      )}
      <h2
        className="mt-4 font-['Space_Grotesk'] text-4xl font-bold md:text-5xl"
        style={{
          background: 'linear-gradient(135deg, #FFFFFF 0%, #CBD5E1 60%, #94A3B8 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}
      >
        {title}
      </h2>

      {/* Gradient underline */}
      <div
        className={`mt-5 h-[3px] w-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 ${lineAlign}`}
      />
    </motion.div>
  );
}
