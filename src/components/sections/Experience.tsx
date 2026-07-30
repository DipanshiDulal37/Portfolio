// ============================================================
// Experience — CV-style Experience section (Blue/Purple theme)
// ============================================================

import { motion } from 'framer-motion';
import { Calendar, MapPin, Briefcase } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { workExperiences } from '../../data/portfolio';
import SectionTitle from '../ui/SectionTitle';
import GlassCard from '../ui/GlassCard';

export default function Experience() {
  return (
    <section id="experience" className="relative bg-[var(--bg-color)] py-24 lg:py-32 transition-colors duration-400">
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle title="Work Experience" subtitle="// experience" />

        {/* Timeline */}
        <div className="mx-auto max-w-4xl">
          {/* Vertical line */}
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-px timeline-line hidden sm:block" />

            <div className="space-y-8">
              {workExperiences.map((exp, i) => (
                <WorkExperienceCard key={exp.company + exp.role} exp={exp} index={i} />
              ))}
            </div>
          </div>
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

  const dotColors = ['from-blue-500 to-purple-500', 'from-purple-500 to-blue-500'];
  const borderHover = index === 0 ? 'hover:border-blue-500/30 hover:shadow-blue-500/5' : 'hover:border-purple-500/30 hover:shadow-purple-500/5';

  return (
    <motion.div
      ref={ref}
      className="relative flex gap-6"
      initial={{ opacity: 0, y: 30 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
    >
      {/* Timeline dot */}
      <div className="relative hidden sm:flex flex-shrink-0 flex-col items-center">
        <motion.div
          className={`h-8 w-8 rounded-full bg-gradient-to-br ${dotColors[index % 2]} flex items-center justify-center shadow-lg z-10`}
          style={{
            boxShadow:
              index === 0
                ? '0 0 20px rgba(59,130,246,0.3)'
                : '0 0 20px rgba(139,92,246,0.3)',
          }}
          whileHover={{ scale: 1.1 }}
        >
          <Briefcase size={14} className="text-white" />
        </motion.div>
      </div>

      {/* Card */}
      <div className="flex-1 pb-8">
        <GlassCard className={`p-7 lg:p-9 transition-all duration-300 hover:shadow-xl ${borderHover}`}>
          {/* Gradient top line */}
          <div className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${dotColors[index % 2]} rounded-t-2xl`} />

          {/* Header */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between mb-6 pb-5 border-b border-[var(--card-border)]">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="font-['Space_Grotesk'] text-xl font-bold text-[var(--text-color)]">
                  {exp.role}
                </h3>
                <span
                  className={`rounded-full border px-3 py-0.5 text-xs font-semibold ${
                    index === 0
                      ? 'border-blue-500/30 bg-blue-500/10 text-blue-400'
                      : 'border-purple-500/30 bg-purple-500/10 text-purple-400'
                  }`}
                >
                  {exp.type}
                </span>
              </div>
              <p
                className={`mt-1 font-['Space_Grotesk'] text-base font-semibold ${
                  index === 0 ? 'text-blue-400' : 'text-purple-400'
                }`}
              >
                {exp.company}
              </p>
            </div>

            <div className="flex flex-col gap-1.5 text-xs text-[var(--text-secondary)] sm:text-right">
              <span className="flex items-center gap-1.5 sm:justify-end">
                <Calendar size={13} className={index === 0 ? 'text-blue-400' : 'text-purple-400'} />
                <span className="text-[var(--text-color)] font-medium">{exp.duration}</span>
              </span>
              {exp.location && (
                <span className="flex items-center gap-1.5 sm:justify-end">
                  <MapPin size={13} className="text-green-400" />
                  {exp.location}
                </span>
              )}
            </div>
          </div>

          {/* Bullet Points */}
          <div className="space-y-3.5 mb-6">
            {exp.bullets.map((bullet, i) => (
              <motion.div
                key={i}
                className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-secondary)]"
                initial={{ opacity: 0, x: -10 }}
                animate={isVisible ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: index * 0.15 + i * 0.07 }}
              >
                <span
                  className={`mt-2 h-1.5 w-1.5 rounded-full flex-shrink-0 ${
                    index === 0 ? 'bg-blue-400' : 'bg-purple-400'
                  }`}
                />
                <span>{bullet}</span>
              </motion.div>
            ))}
          </div>

          {/* Tech Stack */}
          <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-[var(--card-border)]/50">
            <span className="text-[10px] font-mono text-slate-500 mr-1 tracking-widest">TECH:</span>
            {exp.technologies.map((tech) => (
              <span
                key={tech}
                className={`rounded-md border px-2.5 py-1 text-xs transition-colors hover:text-[var(--text-color)] ${
                  index === 0
                    ? 'border-blue-500/15 bg-blue-500/5 text-blue-300/70 hover:border-blue-500/30'
                    : 'border-purple-500/15 bg-purple-500/5 text-purple-300/70 hover:border-purple-500/30'
                }`}
              >
                {tech}
              </span>
            ))}
          </div>
        </GlassCard>
      </div>
    </motion.div>
  );
}
