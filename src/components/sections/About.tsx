// ============================================================
// About — Cute & Funny Interactive Profile Section
// ============================================================

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { aboutData, aboutTimeline } from '../../data/portfolio';
import SectionTitle from '../ui/SectionTitle';
import GlassCard from '../ui/GlassCard';
import AnimatedCounter from '../ui/AnimatedCounter';

const funnyQuotes = [
  "Beep Boop! 🤖 Dipanshi codes in her sleep!",
  "Fun Fact: 99% Coffee ☕ + 100% Python 🐍 = Dipanshi!",
  "Click me! 💖 I give extra luck for coding projects!",
  "Hire Dipanshi! 🚀 Best decision ever made!",
  "Purrr... 🐾 React 19 & Supabase are awesome!",
  "Warning: Extreme level of creativity detected! ✨",
];

const cuteMascotFaces = ['🤖', '👾', '🐱', '🦊', '⚡'];

interface SparkleParticle {
  id: number;
  x: number;
  y: number;
  emoji: string;
}

export default function About() {
  const { ref, isVisible } = useScrollReveal();
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [faceIndex, setFaceIndex] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const [sparkles, setSparkles] = useState<SparkleParticle[]>([]);

  const handleMascotClick = (e: React.MouseEvent) => {
    setIsFlipping(true);
    setQuoteIndex((prev) => (prev + 1) % funnyQuotes.length);
    setFaceIndex((prev) => (prev + 1) % cuteMascotFaces.length);

    // Spawn cute sparkle burst
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    const emojiOptions = ['💖', '✨', '⭐', '🎉', '🚀', '☕', '🌟'];
    const newSparkles = Array.from({ length: 5 }, (_, i) => ({
      id: Date.now() + i,
      x: clickX + (Math.random() - 0.5) * 60,
      y: clickY + (Math.random() - 0.5) * 60,
      emoji: emojiOptions[Math.floor(Math.random() * emojiOptions.length)],
    }));

    setSparkles((prev) => [...prev, ...newSparkles]);
    setTimeout(() => {
      setSparkles((prev) => prev.filter((s) => !newSparkles.includes(s)));
    }, 1000);

    setTimeout(() => setIsFlipping(false), 600);
  };

  const stats = [
    { label: 'Projects Completed', value: 3, color: 'blue', icon: '🚀' },
    { label: 'Internship', value: 1, color: 'purple', icon: '💼' },
    { label: 'Team Projects', value: 1, color: 'green', icon: '👥' },
    { label: 'Solo Projects', value: 2, color: 'blue', icon: '⭐' },
  ] as const;

  const statGradients = {
    blue: 'from-[#FF007F] to-[#FF60B5]',
    purple: 'from-[#D946EF] to-[#E0115F]',
    green: 'from-[#00F5D4] to-[#38BDF8]',
  };

  return (
    <section id="about" className="relative bg-[var(--bg-color)] py-24 lg:py-32 transition-colors duration-400 overflow-hidden">
      {/* Floating Cute Emojis Ambient Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {['💖', '✨', '🤖', '☕', '🚀', '🌟'].map((emoji, idx) => (
          <motion.span
            key={idx}
            className="absolute text-xl opacity-20 select-none"
            style={{
              left: `${15 + idx * 16}%`,
              top: `${20 + (idx % 3) * 25}%`,
            }}
            animate={{
              y: [0, -18, 0],
              rotate: [0, 15, -15, 0],
              scale: [1, 1.15, 1],
            }}
            transition={{
              duration: 4 + idx,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: idx * 0.7,
            }}
          >
            {emoji}
          </motion.span>
        ))}
      </div>

      <div className="mx-auto max-w-7xl px-6 relative z-10">
        <SectionTitle title={aboutData.title} subtitle="// about.me" />

        {/* Funny Cute Mascot Companion */}
        <div className="mb-8 flex items-center justify-center lg:justify-start">
          <div className="relative inline-flex items-center gap-3 rounded-2xl border border-pink-500/30 bg-pink-500/10 px-4 py-2.5 backdrop-blur-md shadow-lg shadow-pink-500/10">
            {/* Mascot Button */}
            <motion.button
              onClick={handleMascotClick}
              className="relative text-3xl cursor-pointer select-none outline-none focus:ring-2 focus:ring-pink-400 rounded-full p-1"
              whileHover={{ scale: 1.25, rotate: 12 }}
              whileTap={{ scale: 0.85 }}
              animate={isFlipping ? { rotate: 360, scale: [1, 1.4, 1] } : { y: [0, -4, 0] }}
              transition={isFlipping ? { duration: 0.6 } : { duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              title="Click me for cute messages!"
            >
              {cuteMascotFaces[faceIndex]}

              {/* Sparkles Pop Animation */}
              <AnimatePresence>
                {sparkles.map((sp) => (
                  <motion.span
                    key={sp.id}
                    className="pointer-events-none absolute text-sm select-none"
                    initial={{ opacity: 1, scale: 0.5, x: sp.x, y: sp.y }}
                    animate={{ opacity: 0, scale: 1.4, y: sp.y - 40, x: sp.x + (Math.random() - 0.5) * 30 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8 }}
                  >
                    {sp.emoji}
                  </motion.span>
                ))}
              </AnimatePresence>
            </motion.button>

            {/* Speech Bubble */}
            <div className="min-w-[200px]">
              <p className="font-mono text-xs font-semibold text-pink-300 transition-all duration-300">
                {funnyQuotes[quoteIndex]}
              </p>
              <p className="text-[10px] text-slate-400 font-mono mt-0.5">👈 Click mascot to talk!</p>
            </div>
          </div>
        </div>

        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          {/* Bio */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="space-y-5">
              {aboutData.bio.map((paragraph, i) => (
                <motion.p
                  key={i}
                  className="text-base leading-relaxed text-[var(--text-secondary)]"
                  initial={{ opacity: 0, y: 15 }}
                  animate={isVisible ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.1 * i, duration: 0.5 }}
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            {/* Quick stats with cute squishy bounce */}
            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:gap-5">
              {stats.map((stat, i) => (
                <GlassCard key={stat.label} className="group p-4 text-center transition-all duration-300 hover:border-pink-500/40" tilt={false}>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    whileHover={{ scale: 1.12, rotate: i % 2 === 0 ? 3 : -3 }}
                  >
                    <div className="mb-1 text-sm transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12">
                      {stat.icon}
                    </div>
                    <p className={`bg-gradient-to-r ${statGradients[stat.color]} bg-clip-text font-['Space_Grotesk'] text-3xl font-bold text-transparent`}>
                      <AnimatedCounter end={stat.value} />+
                    </p>
                    <p className="mt-2 text-xs font-medium text-[var(--text-secondary)] leading-tight">{stat.label}</p>
                  </motion.div>
                </GlassCard>
              ))}
            </div>

            {/* Education badge */}
            <motion.div
              className="mt-8"
              initial={{ opacity: 0, y: 15 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 }}
            >
              <GlassCard className="flex items-center gap-4 p-5 transition-all duration-300 hover:border-pink-500/40" tilt={false}>
                <motion.div
                  className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-pink-500/20 to-purple-500/20 text-2xl"
                  whileHover={{ rotate: [0, -15, 15, -10, 10, 0], scale: 1.2 }}
                  transition={{ duration: 0.5 }}
                >
                  🎓
                </motion.div>
                <div>
                  <p className="text-xs font-mono text-[var(--text-secondary)] tracking-wider">EDUCATION</p>
                  <p className="mt-0.5 font-['Space_Grotesk'] font-semibold text-[var(--text-color)]">
                    Bachelor of Technology (B.Tech)
                  </p>
                  <p className="mt-0.5 text-sm text-pink-400 font-medium">Currently Pursuing</p>
                </div>
              </GlassCard>
            </motion.div>
          </motion.div>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical gradient line */}
            <div className="absolute top-0 bottom-0 left-6 w-px timeline-line" />

            <div className="space-y-8">
              {aboutTimeline.map((item, i) => (
                <TimelineEntry key={i} item={item} index={i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineEntry({ item, index }: { item: (typeof aboutTimeline)[0]; index: number }) {
  const { ref, isVisible } = useScrollReveal();

  return (
    <motion.div
      ref={ref}
      className="relative flex gap-6 pl-2"
      initial={{ opacity: 0, x: 20 }}
      animate={isVisible ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      {/* Cute Interactive Animated Timeline Icon */}
      <motion.div
        className="relative z-10 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-pink-500/40 bg-[var(--bg-color)] text-lg transition-colors duration-400 cursor-pointer"
        whileHover={{
          scale: 1.3,
          rotate: [0, -12, 12, -8, 8, 0],
          boxShadow: '0 0 25px rgba(255, 0, 127, 0.6)',
        }}
        whileTap={{ scale: 0.9 }}
      >
        {item.icon}
      </motion.div>

      <GlassCard className="flex-1 p-5 transition-all duration-300 hover:border-pink-500/40 hover:shadow-lg hover:shadow-pink-500/10" tilt={false}>
        <h3 className="font-['Space_Grotesk'] text-base font-semibold text-[var(--text-color)]">{item.title}</h3>
        {item.date && (
          <p className="mt-1 font-mono text-xs text-pink-400 font-medium">{item.date}</p>
        )}
        <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">{item.description}</p>
      </GlassCard>
    </motion.div>
  );
}
