// ============================================================
// Projects — Mission Logs with case study modals & filtering
// ============================================================

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, X, ChevronRight, Users, User, Search, Sparkles, Music, AppWindow } from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { projects } from '../../data/portfolio';
import type { Project } from '../../types';
import SectionTitle from '../ui/SectionTitle';
import GlassCard from '../ui/GlassCard';
import Button from '../ui/Button';

// Dynamic header gradient mapping for visual premium cards
const projectVisuals: Record<string, { gradient: string; icon: React.ReactNode }> = {
  'local-ai-chatbot': {
    gradient: 'from-blue-600/20 via-indigo-600/20 to-purple-600/30',
    icon: <Sparkles size={40} className="text-blue-400 drop-shadow-[0_0_10px_rgba(59,130,246,0.5)]" />,
  },
  'road-to-hybe': {
    gradient: 'from-purple-600/20 via-pink-600/20 to-rose-600/30',
    icon: <Music size={40} className="text-pink-400 drop-shadow-[0_0_10px_rgba(244,63,94,0.5)]" />,
  },
  'socialos': {
    gradient: 'from-cyan-600/20 via-teal-600/20 to-emerald-600/30',
    icon: <AppWindow size={40} className="text-teal-400 drop-shadow-[0_0_10px_rgba(20,184,166,0.5)]" />,
  },
};

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'solo' | 'team'>('all');

  const filteredProjects = projects.filter((project) => {
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.techStack.some((tech) => tech.toLowerCase().includes(searchQuery.toLowerCase()));

    const isSolo = !project.teamSize;
    const matchesFilter =
      filterType === 'all' ||
      (filterType === 'solo' && isSolo) ||
      (filterType === 'team' && !isSolo);

    return matchesSearch && matchesFilter;
  });

  return (
    <section id="projects" className="relative bg-[var(--bg-color)] py-24 lg:py-32 transition-colors duration-400">
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle title="Projects" subtitle="// portfolio" />

        {/* Filter Controls */}
        <div className="mb-12 flex flex-col md:flex-row gap-4 items-center justify-between">
          {/* Search bar */}
          <div className="relative w-full md:w-80">
            <span className="absolute inset-y-0 left-3 flex items-center text-slate-500">
              <Search size={16} />
            </span>
            <input
              type="text"
              placeholder="Search title or tech stack..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-[var(--card-border)] bg-[var(--text-color)]/[0.03] pl-10 pr-4 py-2.5 text-sm text-[var(--text-color)] placeholder-slate-500 outline-none transition-colors focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/20"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 right-3 flex items-center text-slate-500 hover:text-white"
              >
                <X size={14} />
              </button>
            )}
          </div>

          {/* Filter tabs */}
          <div className="flex items-center gap-2 p-1 rounded-xl bg-[var(--text-color)]/[0.03] border border-[var(--card-border)] w-full md:w-auto overflow-x-auto">
            {[
              { type: 'all', label: 'All Projects' },
              { type: 'solo', label: 'Solo Projects' },
              { type: 'team', label: 'Team Projects' },
            ].map((btn) => (
              <button
                key={btn.type}
                onClick={() => setFilterType(btn.type as 'all' | 'solo' | 'team')}
                className={`rounded-lg px-4 py-1.5 text-xs font-medium transition-all duration-300 w-full md:w-auto whitespace-nowrap ${
                  filterType === btn.type
                    ? 'bg-blue-500 text-white shadow-md'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-color)]'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid with generous spacing */}
        <AnimatePresence mode="popLayout">
          {filteredProjects.length > 0 ? (
            <motion.div
              layout
              className="grid gap-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-12"
            >
              {filteredProjects.map((project, i) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={i}
                  onClick={() => setSelectedProject(project)}
                />
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-16 text-center text-slate-500"
            >
              No projects found matching the criteria.
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <CaseStudyModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

function ProjectCard({
  project,
  index,
  onClick,
}: {
  project: Project;
  index: number;
  onClick: () => void;
}) {
  const { ref, isVisible } = useScrollReveal();
  const visual = projectVisuals[project.id] || {
    gradient: 'from-slate-600/20 to-slate-800/20',
    icon: <AppWindow size={40} className="text-slate-400" />,
  };

  return (
    <motion.div
      ref={ref}
      layout
      initial={{ opacity: 0, y: 40 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="h-full"
    >
      <GlassCard
        className="group flex h-full flex-col overflow-hidden transition-all duration-300 hover:border-blue-500/35 hover:-translate-y-1.5"
        onClick={onClick}
      >
        {/* visual header */}
        <div className={`relative flex h-40 w-full items-center justify-center bg-gradient-to-br ${visual.gradient} border-b border-[var(--card-border)] overflow-hidden`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:16px_16px] opacity-40" />
          <motion.div
            className="relative z-10"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            {visual.icon}
          </motion.div>
        </div>

        {/* Content pad */}
        <div className="flex-1 p-6 flex flex-col">
          {/* Header badges */}
          <div className="mb-4 flex flex-wrap gap-2 items-center">
            <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-500">
              {project.role}
            </span>
            {project.teamSize ? (
              <span className="flex items-center gap-1 rounded-full bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-500">
                <Users size={12} />
                Team ({project.teamSize})
              </span>
            ) : (
              <span className="flex items-center gap-1 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-500">
                <User size={12} />
                Solo
              </span>
            )}
          </div>

          {/* Title */}
          <h3 className="mb-3 font-['Space_Grotesk'] text-2xl font-bold text-[var(--text-color)] transition-colors group-hover:text-blue-500">
            {project.title}
          </h3>

          {/* Description */}
          <p className="mb-5 flex-1 text-sm leading-relaxed text-[var(--text-secondary)] line-clamp-3">
            {project.description}
          </p>

          {/* Tech Stack */}
          <div className="mb-5 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-[var(--card-border)] bg-[var(--text-color)]/[0.03] px-2.5 py-1 text-xs text-[var(--text-secondary)]"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 border-t border-[var(--card-border)] pt-4 mt-auto">
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-500 transition-colors hover:text-blue-400"
              onClick={(e) => e.stopPropagation()}
            >
              <ExternalLink size={14} />
              Live Demo
            </a>
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--text-secondary)] transition-colors hover:text-[var(--text-color)]"
                onClick={(e) => e.stopPropagation()}
              >
                <FaGithub size={14} />
                GitHub
              </a>
            )}
            <button
              className="ml-auto inline-flex items-center gap-1 text-sm text-[var(--text-secondary)] transition-colors group-hover:text-[var(--text-color)]"
              onClick={onClick}
            >
              Details
              <ChevronRight size={14} className="transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>
      </GlassCard>
    </motion.div>
  );
}

function CaseStudyModal({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Backdrop */}
      <motion.div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />

      {/* Modal */}
      <motion.div
        className="relative max-h-[85vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[var(--card-border)] bg-[var(--bg-color)] shadow-2xl p-6 sm:p-8"
        initial={{ opacity: 0, y: 50, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 50, scale: 0.95 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
      >
        {/* Close button */}
        <button
          className="absolute top-4 right-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-[var(--text-color)]/[0.04] border border-[var(--card-border)] text-[var(--text-secondary)] transition-colors hover:bg-[var(--text-color)]/[0.08] hover:text-[var(--text-color)]"
          onClick={onClose}
          aria-label="Close case study"
        >
          <X size={16} />
        </button>

        <div>
          {/* Header */}
          <div className="mb-6 pr-8">
            <span className="mb-2 inline-block rounded-full bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-500">
              {project.role}
            </span>
            <h2 className="mt-3 font-['Space_Grotesk'] text-3xl font-bold text-[var(--text-color)]">
              {project.title}
            </h2>
            <p className="mt-3 text-[var(--text-secondary)] leading-relaxed">{project.description}</p>
          </div>

          {/* Sections */}
          <div className="space-y-6">
            {project.myContribution && (
              <div>
                <h3 className="mb-2.5 font-['Space_Grotesk'] text-lg font-semibold text-[var(--text-color)]">
                  My Contribution
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.myContribution.map((contribution) => (
                    <span
                      key={contribution}
                      className="rounded-lg bg-violet-500/10 px-3 py-1.5 text-sm font-medium text-violet-500"
                    >
                      {contribution}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <CaseStudySection title="Problem Statement" content={project.problemStatement} />
            <CaseStudySection title="Solution" content={project.solution} />
            <CaseStudySection title="Architecture" content={project.architecture} />

            {/* Features */}
            <div>
              <h3 className="mb-3 font-['Space_Grotesk'] text-lg font-semibold text-[var(--text-color)]">
                Features
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {project.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-2.5 rounded-lg bg-[var(--text-color)]/[0.03] px-3.5 py-2 text-sm text-[var(--text-secondary)] border border-[var(--card-border)]"
                  >
                    <div className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                    {feature}
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Stack */}
            <div>
              <h3 className="mb-3 font-['Space_Grotesk'] text-lg font-semibold text-[var(--text-color)]">
                Tech Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[var(--card-border)] bg-[var(--text-color)]/[0.03] px-3.5 py-1.5 text-sm text-[var(--text-secondary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Challenges */}
            <CaseStudyList title="Challenges" items={project.challenges} />
            <CaseStudyList title="Key Learnings" items={project.learnings} />
            {project.futureScope && (
              <CaseStudyList title="Future Scope" items={project.futureScope} />
            )}
          </div>

          {/* Actions */}
          <div className="mt-8 flex flex-wrap gap-3 border-t border-[var(--card-border)] pt-6">
            <Button
              variant="primary"
              href={project.liveDemo}
              icon={<ExternalLink size={16} />}
            >
              Live Demo
            </Button>
            {project.github && (
              <Button
                variant="secondary"
                href={project.github}
                icon={<FaGithub size={16} />}
              >
                View Code
              </Button>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function CaseStudySection({ title, content }: { title: string; content: string }) {
  return (
    <div>
      <h3 className="mb-2 font-['Space_Grotesk'] text-lg font-semibold text-[var(--text-color)]">{title}</h3>
      <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{content}</p>
    </div>
  );
}

function CaseStudyList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="mb-2.5 font-['Space_Grotesk'] text-lg font-semibold text-[var(--text-color)]">{title}</h3>
      <ul className="space-y-1.5">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-[var(--text-secondary)]">
            <ChevronRight size={14} className="mt-0.5 flex-shrink-0 text-blue-500" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
