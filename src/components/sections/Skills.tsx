// ============================================================
// Skills — Animated skill cards by category
// ============================================================

import { motion } from 'framer-motion';
import {
  Code2, Layout, Server, Database, Brain, Wrench,
} from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { skillCategories } from '../../data/portfolio';
import SectionTitle from '../ui/SectionTitle';
import GlassCard from '../ui/GlassCard';

const categoryIcons: Record<string, React.ReactNode> = {
  code: <Code2 size={22} />,
  layout: <Layout size={22} />,
  server: <Server size={22} />,
  database: <Database size={22} />,
  brain: <Brain size={22} />,
  wrench: <Wrench size={22} />,
};

export default function Skills() {
  return (
    <section id="skills" className="relative bg-[var(--bg-color)] py-24 lg:py-32 transition-colors duration-400">
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle title="Tech Arsenal" subtitle="// skills" />

        {/* Spacious grid alignment with noticeable gap */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {skillCategories.map((category, catIdx) => (
            <SkillCategoryCard key={category.title} category={category} index={catIdx} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillCategoryCard({
  category,
  index,
}: {
  category: (typeof skillCategories)[0];
  index: number;
}) {
  const { ref, isVisible } = useScrollReveal();

  return (
    <motion.div
      ref={ref}
      className="h-full"
      initial={{ opacity: 0, y: 30 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <GlassCard className="group flex h-full flex-col p-6 transition-all duration-300 hover:border-blue-500/20">
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400 transition-colors group-hover:bg-blue-500/20">
            {categoryIcons[category.icon] || <Code2 size={22} />}
          </div>
          <h3 className="font-['Space_Grotesk'] text-lg font-semibold text-[var(--text-color)]">
            {category.title}
          </h3>
        </div>

        <div className="space-y-5">
          {category.skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              className="group/skill"
              initial={{ opacity: 0, x: -10 }}
              animate={isVisible ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: index * 0.1 + i * 0.05 }}
            >
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm text-[var(--text-secondary)] transition-colors group-hover/skill:text-[var(--text-color)]">
                  {skill.name}
                </span>
                <span className="font-mono text-xs text-slate-500">{skill.level}%</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-[#00F0FF] to-[#FF007F]"
                  initial={{ width: 0 }}
                  animate={isVisible ? { width: `${skill.level}%` } : { width: 0 }}
                  transition={{ duration: 1, delay: index * 0.1 + i * 0.08, ease: 'easeOut' }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </GlassCard>
    </motion.div>
  );
}
