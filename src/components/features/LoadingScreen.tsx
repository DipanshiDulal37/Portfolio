// ============================================================
// LoadingScreen — Animated boot sequence (Blue/Purple theme)
// ============================================================

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { loadingMessages } from '../../data/portfolio';

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [currentMessage, setCurrentMessage] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    const totalDuration = 3200;
    const messageInterval = totalDuration / loadingMessages.length;

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 1;
      });
    }, totalDuration / 100);

    const messageTimer = setInterval(() => {
      setCurrentMessage((prev) => {
        if (prev >= loadingMessages.length - 1) {
          clearInterval(messageTimer);
          return prev;
        }
        return prev + 1;
      });
    }, messageInterval);

    const completeTimer = setTimeout(() => {
      setIsComplete(true);
      setTimeout(onComplete, 600);
    }, totalDuration + 400);

    return () => {
      clearInterval(progressInterval);
      clearInterval(messageTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isComplete && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0A0F1E]"
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        >
          {/* Background glow */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(59,130,246,0.06) 0%, transparent 70%)',
            }}
          />

          {/* Logo */}
          <motion.div
            className="mb-12 text-center"
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Spinning ring behind logo */}
            <div className="relative inline-flex">
              <motion.div
                className="absolute inset-0 rounded-full border border-blue-500/20"
                style={{ margin: '-16px' }}
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              />
              <motion.div
                className="absolute inset-0 rounded-full border border-purple-500/10"
                style={{ margin: '-32px' }}
                animate={{ rotate: -360 }}
                transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
              />

              <div className="font-['Space_Grotesk'] text-3xl font-bold text-white">
                <span className="text-blue-400">&lt;</span>
                DipanshiOS
                <span className="text-purple-400">/</span>
                <span className="text-blue-400">&gt;</span>
              </div>
            </div>

            <p className="mt-3 font-mono text-xs text-slate-500 tracking-widest">
              AI · DEVELOPER · PORTFOLIO
            </p>
          </motion.div>

          {/* Messages */}
          <div className="mb-8 h-6">
            <AnimatePresence mode="wait">
              <motion.p
                key={currentMessage}
                className="font-mono text-xs text-slate-400"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
              >
                <span className="mr-1.5 text-blue-500">&gt;</span>
                {loadingMessages[currentMessage]}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Progress Bar */}
          <div className="w-64">
            <div className="h-0.5 overflow-hidden rounded-full bg-white/[0.05]">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-blue-400"
                style={{ width: `${progress}%` }}
                transition={{ ease: 'easeOut' }}
              />
            </div>
            <div className="mt-3 flex items-center justify-between">
              <span className="font-mono text-[10px] text-slate-600">{progress}%</span>
              <span className="font-mono text-[10px] text-slate-600">
                {progress < 100 ? 'Loading...' : 'Ready'}
              </span>
            </div>
          </div>

          {/* Decorative dots */}
          <div className="mt-10 flex gap-2">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="h-1.5 w-1.5 rounded-full"
                style={{
                  background: i === 0 ? '#3B82F6' : i === 1 ? '#8B5CF6' : '#22C55E',
                }}
                animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1.2, 0.8] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: i * 0.25,
                }}
              />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
