// ============================================================
// Internship — Scalezix internship section (Blue/Purple theme)
// ============================================================

import { motion } from 'framer-motion';
import { Calendar, Briefcase, CheckCircle2, MapPin, Zap } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { internshipData } from '../../data/portfolio';
import SectionTitle from '../ui/SectionTitle';
import GlassCard from '../ui/GlassCard';
import ScalezixLogo from '../ui/ScalezixLogo';

export default function Internship() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="internship" className="relative bg-[var(--bg-color)] py-24 lg:py-32 transition-colors duration-400">
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle title="Internship Experience" subtitle="// internship" />

        <motion.div
          ref={ref}
          className="mx-auto max-w-4xl"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <GlassCard className="overflow-hidden transition-all duration-300 hover:border-pink-500/30 hover:shadow-xl hover:shadow-pink-500/10">
            {/* Header gradient bar */}
            <div className="h-1 w-full bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-400" />

            <div className="p-8 lg:p-10">
              {/* Company Header */}
              <div className="mb-8 flex flex-wrap items-start gap-6">
                {/* Scalezix Color Logo Badge */}
                <motion.div
                  className="flex h-20 w-20 items-center justify-center rounded-2xl border border-pink-500/30 bg-gradient-to-br from-pink-500/15 via-purple-500/15 to-cyan-500/15 p-3 shadow-lg shadow-pink-500/20 backdrop-blur-xl"
                  whileHover={{ scale: 1.08, rotate: 3 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                >
                  <ScalezixLogo className="h-14 w-14" />
                </motion.div>

                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-['Space_Grotesk'] text-2xl font-bold text-[var(--text-color)]">
                      {internshipData.company}
                    </h3>
                    <span className="rounded-full border border-green-500/30 bg-green-500/10 px-3 py-1 text-xs font-semibold text-green-400 shadow-sm shadow-green-500/20">
                      ✓ Completed
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-5 text-sm text-[var(--text-secondary)]">
                    <span className="flex items-center gap-1.5">
                      <Briefcase size={14} className="text-pink-400" />
                      <span className="font-medium text-[var(--text-color)]">{internshipData.role}</span>
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Calendar size={14} className="text-purple-400" />
                      {internshipData.duration}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin size={14} className="text-green-400" />
                      Remote
                    </span>
                  </div>
                </div>
              </div>

              {/* Timeline of highlights */}
              <div className="mb-8">
                <h4 className="mb-5 flex items-center gap-2 font-['Space_Grotesk'] text-lg font-semibold text-[var(--text-color)]">
                  <Zap size={18} className="text-pink-400" />
                  Key Highlights &amp; Responsibilities
                </h4>

                <div className="relative pl-6">
                  {/* Vertical line */}
                  <div className="absolute left-0 top-2 bottom-2 w-px bg-gradient-to-b from-pink-500/50 via-purple-500/50 to-transparent" />

                  <div className="space-y-4">
                    {internshipData.highlights.map((highlight, i) => (
                      <motion.div
                        key={i}
                        className="relative flex items-start gap-3"
                        initial={{ opacity: 0, x: -15 }}
                        animate={isVisible ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: 0.2 + i * 0.09 }}
                      >
                        {/* Colorful Timeline dot */}
                        <div className="absolute -left-[27px] top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-pink-500/60 bg-gradient-to-r from-pink-500/30 to-purple-500/30 shadow-sm shadow-pink-500/30">
                          <span className="h-1.5 w-1.5 rounded-full bg-pink-400" />
                        </div>

                        <CheckCircle2 size={15} className="mt-0.5 flex-shrink-0 text-green-400" />
                        <span className="text-sm leading-relaxed text-[var(--text-secondary)]">{highlight}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Technologies */}
              <div>
                <h4 className="mb-4 font-['Space_Grotesk'] text-base font-semibold text-[var(--text-color)]">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {internshipData.technologies.map((tech, i) => (
                    <motion.span
                      key={tech}
                      className="rounded-lg border border-blue-500/20 bg-blue-500/5 px-3 py-1.5 text-sm font-medium text-blue-300 transition-all hover:border-blue-500/40 hover:bg-blue-500/10"
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: 0.5 + i * 0.05 }}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
