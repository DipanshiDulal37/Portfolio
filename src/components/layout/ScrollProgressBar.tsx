// ============================================================
// ScrollProgressBar — Thin gradient progress indicator
// ============================================================

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.div
      className="fixed top-0 right-0 left-0 z-[60] h-[2px]"
      style={{
        background: 'linear-gradient(90deg, #3B82F6, #8B5CF6, #06B6D4)',
        width: `${progress}%`,
      }}
      aria-hidden="true"
    />
  );
}
