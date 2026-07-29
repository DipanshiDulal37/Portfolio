// ============================================================
// SectionTitle — Consistent section heading with animation
// ============================================================

import { motion } from 'framer-motion';
import { useScrollReveal } from '../../hooks/useScrollReveal';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  className?: string;
}

export default function SectionTitle({ title, subtitle, className = '' }: SectionTitleProps) {
  const { ref, isVisible } = useScrollReveal();

  return (
    <motion.div
      ref={ref}
      className={`mb-16 text-center ${className}`}
      initial={{ opacity: 0, y: 30 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      {subtitle && (
        <span className="mb-3 inline-block rounded-full border border-[#00F0FF]/20 bg-[#00F0FF]/10 px-4 py-1.5 font-mono text-xs tracking-wider text-[#00F0FF]">
          {subtitle}
        </span>
      )}
      <h2 className="mt-4 bg-gradient-to-r from-white via-white to-slate-400 bg-clip-text font-['Space_Grotesk'] text-4xl font-bold text-transparent md:text-5xl">
        {title}
      </h2>
      <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-gradient-to-r from-[#00F0FF] to-[#FF007F]" />
    </motion.div>
  );
}
