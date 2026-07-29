// ============================================================
// Internship — Scalezix internship section
// ============================================================

import { motion } from 'framer-motion';
import { Building2, Calendar, Briefcase, CheckCircle2 } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { internshipData } from '../../data/portfolio';
import SectionTitle from '../ui/SectionTitle';
import GlassCard from '../ui/GlassCard';

export default function Internship() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="internship" className="relative bg-[var(--bg-color)] py-24 lg:py-32 transition-colors duration-400">
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle title="Internship Experience" subtitle="// internship" />

        <motion.div
          ref={ref}
          className="mx-auto max-w-3xl"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <GlassCard className="p-8 lg:p-10 transition-all duration-300 hover:border-[#FF007F]/30">
            {/* Header */}
            <div className="mb-8 flex flex-wrap items-start gap-6">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#00F0FF]/20 to-[#FF007F]/20 text-[#00F0FF]">
                <Building2 size={28} />
              </div>
              <div className="flex-1">
                <h3 className="font-['Space_Grotesk'] text-2xl font-bold text-[var(--text-color)]">
                  {internshipData.company}
                </h3>
                <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-[var(--text-secondary)]">
                  <span className="flex items-center gap-1.5">
                    <Briefcase size={14} className="text-blue-500" />
                    {internshipData.role}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Calendar size={14} className="text-violet-500" />
                    {internshipData.duration}
                  </span>
                </div>
              </div>
            </div>

            {/* Highlights */}
            <div className="mb-8">
              <h4 className="mb-4 font-['Space_Grotesk'] text-lg font-semibold text-[var(--text-color)]">
                Key Highlights & Responsibilities
              </h4>
              <div className="space-y-3">
                {internshipData.highlights.map((highlight, i) => (
                  <motion.div
                    key={i}
                    className="flex items-start gap-3 rounded-xl bg-[var(--text-color)]/[0.02] border border-[var(--card-border)]/50 p-3"
                    initial={{ opacity: 0, x: -10 }}
                    animate={isVisible ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.2 + i * 0.1 }}
                  >
                    <CheckCircle2 size={16} className="mt-0.5 flex-shrink-0 text-emerald-500" />
                    <span className="text-sm text-[var(--text-secondary)]">{highlight}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Technologies */}
            <div>
              <h4 className="mb-3 font-['Space_Grotesk'] text-lg font-semibold text-[var(--text-color)]">
                Technologies Used
              </h4>
              <div className="flex flex-wrap gap-2">
                {internshipData.technologies.map((tech, i) => (
                  <motion.span
                    key={tech}
                    className="rounded-lg border border-[var(--card-border)] bg-[var(--text-color)]/[0.03] px-3 py-1.5 text-sm text-[var(--text-secondary)]"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.4 + i * 0.05 }}
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
