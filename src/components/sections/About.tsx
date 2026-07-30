// ============================================================
// About — System Profile section (Blue/Purple theme)
// ============================================================

import { motion } from 'framer-motion';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { aboutData, aboutTimeline } from '../../data/portfolio';
import SectionTitle from '../ui/SectionTitle';
import GlassCard from '../ui/GlassCard';
import AnimatedCounter from '../ui/AnimatedCounter';

export default function About() {
  const { ref, isVisible } = useScrollReveal();

  const stats = [
    { label: 'Projects Completed', value: 3, color: 'blue' },
    { label: 'Internship', value: 1, color: 'purple' },
    { label: 'Team Projects', value: 1, color: 'green' },
    { label: 'Solo Projects', value: 2, color: 'blue' },
  ] as const;

  const statGradients = {
    blue: 'from-[#3B82F6] to-[#60A5FA]',
    purple: 'from-[#8B5CF6] to-[#A78BFA]',
    green: 'from-[#22C55E] to-[#4ADE80]',
  };

  return (
    <section id="about" className="relative bg-[var(--bg-color)] py-24 lg:py-32 transition-colors duration-400">
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle title={aboutData.title} subtitle="// about.me" />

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

            {/* Quick stats */}
            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:gap-5">
              {stats.map((stat, i) => (
                <GlassCard key={stat.label} className="p-4 text-center" tilt={false}>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.3 + i * 0.1 }}
                  >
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
              <GlassCard className="flex items-center gap-4 p-5" tilt={false}>
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 text-2xl">
                  🎓
                </div>
                <div>
                  <p className="text-xs font-mono text-[var(--text-secondary)] tracking-wider">EDUCATION</p>
                  <p className="mt-0.5 font-['Space_Grotesk'] font-semibold text-[var(--text-color)]">
                    Bachelor of Technology (B.Tech)
                  </p>
                  <p className="mt-0.5 text-sm text-blue-400">Currently Pursuing</p>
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
      {/* Dot */}
      <motion.div
        className="relative z-10 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-blue-500/30 bg-[var(--bg-color)] text-lg transition-colors duration-400"
        whileHover={{
          scale: 1.1,
          boxShadow: '0 0 20px rgba(59, 130, 246, 0.3)',
        }}
      >
        {item.icon}
      </motion.div>

      <GlassCard className="flex-1 p-5" tilt={false}>
        <h3 className="font-['Space_Grotesk'] text-base font-semibold text-[var(--text-color)]">{item.title}</h3>
        {item.date && (
          <p className="mt-1 font-mono text-xs text-blue-400">{item.date}</p>
        )}
        <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">{item.description}</p>
      </GlassCard>
    </motion.div>
  );
}
