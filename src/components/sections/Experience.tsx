// ============================================================
// Experience — CV-style Experience section
// ============================================================

import { motion } from 'framer-motion';
import { Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { workExperiences } from '../../data/portfolio';
import SectionTitle from '../ui/SectionTitle';
import GlassCard from '../ui/GlassCard';

export default function Experience() {
  return (
    <section id="experience" className="relative bg-[var(--bg-color)] py-24 lg:py-32 transition-colors duration-400">
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle title="Work Experience" subtitle="// experience" />

        <div className="mx-auto max-w-4xl space-y-8">
          {workExperiences.map((exp, i) => (
            <WorkExperienceCard key={exp.company + exp.role} exp={exp} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function WorkExperienceCard({
  exp,
  index,
}: {
  exp: (typeof workExperiences)[0];
  index: number;
}) {
  const { ref, isVisible } = useScrollReveal();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
    >
      <GlassCard className="p-8 lg:p-10 transition-all duration-300 hover:border-blue-500/30">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-[var(--card-border)] pb-6 mb-6">
          <div>
            <div className="flex items-center gap-3">
              <h3 className="font-['Space_Grotesk'] text-2xl font-bold text-[var(--text-color)]">
                {exp.role}
              </h3>
              <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-0.5 text-xs font-medium text-blue-500">
                {exp.type}
              </span>
            </div>
            <p className="mt-1 font-['Space_Grotesk'] text-lg font-semibold text-blue-500">
              {exp.company}
            </p>
          </div>

          <div className="flex flex-col gap-1.5 text-xs text-[var(--text-secondary)] sm:text-right">
            <span className="flex items-center gap-1.5 sm:justify-end text-[var(--text-color)]">
              <Calendar size={14} className="text-blue-500" />
              {exp.duration}
            </span>
            {exp.location && (
              <span className="flex items-center gap-1.5 sm:justify-end text-[var(--text-secondary)]">
                <MapPin size={14} className="text-violet-500" />
                {exp.location}
              </span>
            )}
          </div>
        </div>

        {/* Bullet Points */}
        <div className="space-y-4 mb-6">
          {exp.bullets.map((bullet, i) => (
            <motion.div
              key={i}
              className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-secondary)]"
              initial={{ opacity: 0, x: -10 }}
              animate={isVisible ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: index * 0.15 + i * 0.08 }}
            >
              <CheckCircle2 size={16} className="mt-1 flex-shrink-0 text-blue-500" />
              <span>{bullet}</span>
            </motion.div>
          ))}
        </div>

        {/* Technologies */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[var(--card-border)]/50">
          <span className="text-xs font-mono text-slate-500 mr-2">TECH STACK:</span>
          {exp.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-[var(--card-border)] bg-[var(--text-color)]/[0.03] px-2.5 py-1 text-xs text-[var(--text-secondary)]"
            >
              {tech}
            </span>
          ))}
        </div>
      </GlassCard>
    </motion.div>
  );
}
