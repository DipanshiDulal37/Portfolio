// ============================================================
// BackToTop — Floating scroll-to-top button (Blue/Purple theme)
// ============================================================

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          className="fixed right-3.5 sm:right-6 bottom-4 sm:bottom-6 z-50 flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-xl border border-pink-500/25 bg-gradient-to-br from-pink-500/15 to-purple-500/15 text-pink-400 shadow-lg shadow-pink-500/10 backdrop-blur-xl transition-all hover:border-pink-500/40 hover:from-pink-500/25 hover:to-purple-500/25 hover:shadow-pink-500/20 hover:text-pink-300"
          onClick={scrollToTop}
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          whileHover={{ scale: 1.08, y: -2 }}
          whileTap={{ scale: 0.92 }}
          aria-label="Scroll to top"
        >
          <ArrowUp size={17} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
