// ============================================================
// About — System Profile section
// ============================================================

import { motion } from 'framer-motion';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { aboutData, aboutTimeline } from '../../data/portfolio';
import SectionTitle from '../ui/SectionTitle';
import GlassCard from '../ui/GlassCard';
import AnimatedCounter from '../ui/AnimatedCounter';

export default function About() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="about" className="relative bg-[var(--bg-color)] py-24 lg:py-32 transition-colors duration-400">
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle title={aboutData.title} subtitle="// about" />

        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          {/* Bio */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="space-y-6">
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
              {[
                { label: 'Projects Completed', value: 3 },
                { label: 'Internship', value: 1 },
                { label: 'Team Projects', value: 1 },
                { label: 'Solo Projects', value: 2 },
              ].map((stat, i) => (
                <GlassCard key={stat.label} className="p-4 text-center" tilt={false}>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.3 + i * 0.1 }}
                  >
                    <p className="bg-gradient-to-r from-[#00F0FF] to-[#FF007F] bg-clip-text font-['Space_Grotesk'] text-3xl font-bold text-transparent">
                      <AnimatedCounter end={stat.value} />
                    </p>
                    <p className="mt-2 text-xs font-medium text-[var(--text-secondary)] leading-tight">{stat.label}</p>
                  </motion.div>
                </GlassCard>
              ))}
            </div>
          </motion.div>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute top-0 bottom-0 left-6 w-px bg-gradient-to-b from-[#00F0FF]/40 via-[#FF007F]/40 to-transparent" />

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
      transition={{ duration: 0.5, delay: index * 0.08 }}
    >
      {/* Dot */}
      <div className="relative z-10 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-blue-500/30 bg-[var(--bg-color)] text-lg transition-colors duration-400">
        {item.icon}
      </div>

      <div className="pb-2">
        <h3 className="font-['Space_Grotesk'] text-lg font-semibold text-[var(--text-color)]">{item.title}</h3>
        <p className="mt-1.5 text-sm text-[var(--text-secondary)] leading-relaxed">{item.description}</p>
      </div>
    </motion.div>
  );
}
