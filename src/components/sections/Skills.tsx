// ============================================================
// Skills — Animated skill cards with Blue/Purple theme
// ============================================================

import { motion } from 'framer-motion';
import {
  Code2, Layout, Server, Brain, Wrench,
  Database, Cpu, Bot, Sparkles, GitBranch,
  Globe, Zap, Terminal, Layers,
} from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { skillCategories } from '../../data/portfolio';
import SectionTitle from '../ui/SectionTitle';
import GlassCard from '../ui/GlassCard';

// Category icon mapping
const categoryIcons: Record<string, React.ReactNode> = {
  code: <Code2 size={22} />,
  layout: <Layout size={22} />,
  server: <Server size={22} />,
  database: <Database size={22} />,
  brain: <Brain size={22} />,
  wrench: <Wrench size={22} />,
};

// Skill icon mapping with React icons/lucide
const skillIcons: Record<string, React.ReactNode> = {
  python: <span className="text-lg">🐍</span>,
  javascript: <span className="text-lg">JS</span>,
  html: <span className="text-lg">H5</span>,
  css: <span className="text-lg">C3</span>,
  react: <span className="text-lg">⚛</span>,
  tailwind: <span className="text-lg">TW</span>,
  supabase: <Database size={16} />,
  postgres: <Database size={16} />,
  openai: <Bot size={16} />,
  bot: <Bot size={16} />,
  sparkles: <Sparkles size={16} />,
  cpu: <Cpu size={16} />,
  github: <GitBranch size={16} />,
  vercel: <Globe size={16} />,
  vscode: <Terminal size={16} />,
  workflow: <Layers size={16} />,
  layout: <Layout size={16} />,
  zap: <Zap size={16} />,
};

// Gradient per category (index-based)
const categoryGradients = [
  'from-blue-500 to-blue-400',          // Languages
  'from-purple-500 to-violet-400',       // Frontend
  'from-emerald-500 to-green-400',       // Backend
  'from-orange-500 to-amber-400',        // AI
  'from-slate-500 to-slate-400',         // Tools
];

// Progress bar gradient per category
const progressGradients = [
  'from-blue-500 to-blue-400',
  'from-purple-500 to-violet-400',
  'from-emerald-500 to-green-400',
  'from-orange-500 to-amber-400',
  'from-slate-500 to-slate-400',
];

export default function Skills() {
  return (
    <section id="skills" className="relative bg-[var(--bg-color)] py-24 lg:py-32 transition-colors duration-400">
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle title="Tech Arsenal" subtitle="// skills" />

        {/* Skill category grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {skillCategories.map((category, catIdx) => (
            <SkillCategoryCard
              key={category.title}
              category={category}
              index={catIdx}
              iconGradient={categoryGradients[catIdx] || categoryGradients[0]}
              progressGradient={progressGradients[catIdx] || progressGradients[0]}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillCategoryCard({
  category,
  index,
  iconGradient,
  progressGradient,
}: {
  category: (typeof skillCategories)[0];
  index: number;
  iconGradient: string;
  progressGradient: string;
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
      <GlassCard className="group flex h-full flex-col p-6 transition-all duration-300 hover:border-blue-500/20 hover:shadow-xl hover:shadow-blue-500/5">
        {/* Category header */}
        <div className="mb-6 flex items-center gap-3">
          <div
            className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${iconGradient} text-white shadow-lg`}
          >
            {categoryIcons[category.icon] || <Code2 size={22} />}
          </div>
          <div>
            <h3 className="font-['Space_Grotesk'] text-base font-semibold text-[var(--text-color)]">
              {category.title}
            </h3>
            <p className="text-xs text-[var(--text-secondary)]">{category.skills.length} skills</p>
          </div>
        </div>

        {/* Skills list */}
        <div className="space-y-4 flex-1">
          {category.skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              className="group/skill"
              initial={{ opacity: 0, x: -10 }}
              animate={isVisible ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: index * 0.1 + i * 0.06 }}
            >
              <div className="mb-2 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center text-[var(--text-secondary)] font-mono text-xs font-bold">
                    {skillIcons[skill.icon] || <Code2 size={14} />}
                  </span>
                  <span className="text-sm text-[var(--text-secondary)] transition-colors group-hover/skill:text-[var(--text-color)]">
                    {skill.name}
                  </span>
                </div>
                <span className="font-mono text-xs text-slate-500">{skill.level}%</span>
              </div>

              {/* Progress bar */}
              <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                <motion.div
                  className={`h-full rounded-full bg-gradient-to-r ${progressGradient}`}
                  initial={{ width: 0 }}
                  animate={isVisible ? { width: `${skill.level}%` } : { width: 0 }}
                  transition={{
                    duration: 1.2,
                    delay: index * 0.1 + i * 0.08,
                    ease: 'easeOut',
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </GlassCard>
    </motion.div>
  );
}
