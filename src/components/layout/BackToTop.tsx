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
          className="fixed right-6 bottom-6 z-50 flex h-12 w-12 items-center justify-center rounded-xl border border-blue-500/25 bg-gradient-to-br from-blue-500/15 to-purple-500/15 text-blue-400 shadow-lg shadow-blue-500/10 backdrop-blur-xl transition-all hover:border-blue-500/40 hover:from-blue-500/25 hover:to-purple-500/25 hover:shadow-blue-500/20 hover:text-blue-300"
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
