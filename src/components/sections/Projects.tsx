// ============================================================
// Projects — Mission Logs with case study modals & filtering
// (Blue/Purple theme)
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

// Dynamic header gradient mapping for premium cards
const projectVisuals: Record<string, { gradient: string; icon: React.ReactNode; accent: string }> = {
  'local-ai-chatbot': {
    gradient: 'from-blue-600/25 via-indigo-600/20 to-purple-600/30',
    icon: <Sparkles size={44} className="text-blue-400 drop-shadow-[0_0_12px_rgba(59,130,246,0.6)]" />,
    accent: '#3B82F6',
  },
  'road-to-hybe': {
    gradient: 'from-purple-600/25 via-violet-600/20 to-pink-600/30',
    icon: <Music size={44} className="text-purple-400 drop-shadow-[0_0_12px_rgba(139,92,246,0.6)]" />,
    accent: '#8B5CF6',
  },
  'socialos': {
    gradient: 'from-emerald-600/25 via-teal-600/20 to-green-600/30',
    icon: <AppWindow size={44} className="text-emerald-400 drop-shadow-[0_0_12px_rgba(34,197,94,0.5)]" />,
    accent: '#22C55E',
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
              <Search size={15} />
            </span>
            <input
              type="text"
              id="project-search"
              placeholder="Search by title or tech stack..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-[var(--card-border)] bg-[var(--text-color)]/[0.03] pl-9 pr-10 py-2.5 text-sm text-[var(--text-color)] placeholder-slate-500 outline-none transition-all focus:border-blue-500/40 focus:ring-1 focus:ring-blue-500/15"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 right-3 flex items-center text-slate-500 hover:text-white"
              >
                <X size={13} />
              </button>
            )}
          </div>

          {/* Filter tabs */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-white/[0.03] border border-[var(--card-border)] w-full md:w-auto">
            {[
              { type: 'all', label: 'All Projects' },
              { type: 'solo', label: 'Solo' },
              { type: 'team', label: 'Team' },
            ].map((btn) => (
              <button
                key={btn.type}
                onClick={() => setFilterType(btn.type as 'all' | 'solo' | 'team')}
                className={`rounded-lg px-4 py-2 text-xs font-medium transition-all duration-300 flex-1 md:flex-none whitespace-nowrap ${
                  filterType === btn.type
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-md'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-color)]'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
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
              No projects found matching your search.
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
    icon: <AppWindow size={44} className="text-slate-400" />,
    accent: '#6B7280',
  };

  return (
    <motion.div
      ref={ref}
      layout
      initial={{ opacity: 0, y: 40 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      exit={{ opacity: 0, scale: 0.92 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="h-full"
    >
      <GlassCard
        className="group flex h-full flex-col overflow-hidden transition-all duration-300 hover:border-blue-500/30 hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/8"
        onClick={onClick}
      >
        {/* Visual header */}
        <div className={`relative flex h-44 w-full items-center justify-center bg-gradient-to-br ${visual.gradient} border-b border-[var(--card-border)] overflow-hidden`}>
          {/* Grid overlay */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:18px_18px]" />

          {/* Glow behind icon */}
          <div
            className="absolute h-24 w-24 rounded-full opacity-20 blur-xl"
            style={{ background: visual.accent }}
          />

          <motion.div
            className="relative z-10"
            animate={{ y: [0, -7, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            {visual.icon}
          </motion.div>

          {/* Featured badge */}
          {project.role === 'Featured Project' && (
            <div className="absolute top-3 right-3">
              <span className="rounded-full border border-blue-500/40 bg-blue-500/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-blue-400 backdrop-blur-sm">
                Featured
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 p-6 flex flex-col">
          {/* Badges */}
          <div className="mb-3 flex flex-wrap gap-2 items-center">
            <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-400">
              {project.role}
            </span>
            {project.teamSize ? (
              <span className="flex items-center gap-1 rounded-full bg-purple-500/10 px-3 py-1 text-xs font-medium text-purple-400">
                <Users size={11} />
                Team ({project.teamSize})
              </span>
            ) : (
              <span className="flex items-center gap-1 rounded-full bg-green-500/10 px-3 py-1 text-xs font-medium text-green-400">
                <User size={11} />
                Solo
              </span>
            )}
          </div>

          {/* Title */}
          <h3 className="mb-3 font-['Space_Grotesk'] text-xl font-bold text-[var(--text-color)] transition-colors group-hover:text-blue-400">
            {project.title}
          </h3>

          {/* Description */}
          <p className="mb-4 flex-1 text-sm leading-relaxed text-[var(--text-secondary)] line-clamp-3">
            {project.description}
          </p>

          {/* Tech Stack */}
          <div className="mb-4 flex flex-wrap gap-1.5">
            {project.techStack.slice(0, 5).map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-[var(--card-border)] bg-white/[0.03] px-2.5 py-1 text-xs text-[var(--text-secondary)] hover:border-blue-500/20 transition-colors"
              >
                {tech}
              </span>
            ))}
            {project.techStack.length > 5 && (
              <span className="rounded-md border border-[var(--card-border)] bg-white/[0.03] px-2.5 py-1 text-xs text-slate-500">
                +{project.techStack.length - 5}
              </span>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 border-t border-[var(--card-border)] pt-4 mt-auto">
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 transition-colors hover:text-blue-300"
              onClick={(e) => e.stopPropagation()}
            >
              <ExternalLink size={13} />
              Live Demo
            </a>
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-secondary)] transition-colors hover:text-[var(--text-color)]"
                onClick={(e) => e.stopPropagation()}
              >
                <FaGithub size={13} />
                GitHub
              </a>
            )}
            <button
              className="ml-auto inline-flex items-center gap-0.5 text-xs text-[var(--text-secondary)] transition-colors hover:text-blue-400"
              onClick={onClick}
            >
              Details
              <ChevronRight size={13} className="transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>
      </GlassCard>
    </motion.div>
  );
}

function CaseStudyModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const visual = projectVisuals[project.id] || {
    gradient: 'from-slate-600/20 to-slate-800/20',
    icon: null,
    accent: '#6B7280',
  };

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Backdrop */}
      <motion.div
        className="absolute inset-0 bg-black/80 backdrop-blur-md"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />

      {/* Modal */}
      <motion.div
        className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[var(--card-border)] bg-[var(--bg-color)] shadow-2xl"
        initial={{ opacity: 0, y: 50, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 40, scale: 0.96 }}
        transition={{ type: 'spring', damping: 28, stiffness: 320 }}
      >
        {/* Gradient header band */}
        <div className={`h-1.5 w-full bg-gradient-to-r ${visual.gradient} rounded-t-2xl`} />

        <div className="p-7 sm:p-9">
          {/* Close button */}
          <button
            className="absolute top-5 right-5 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-[var(--card-border)] bg-white/[0.04] text-[var(--text-secondary)] transition-all hover:bg-white/[0.08] hover:text-[var(--text-color)]"
            onClick={onClose}
            aria-label="Close case study"
          >
            <X size={15} />
          </button>

          {/* Header */}
          <div className="mb-7 pr-10">
            <span className="mb-2 inline-block rounded-full bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-400">
              {project.role}
            </span>
            <h2 className="mt-2 font-['Space_Grotesk'] text-3xl font-bold text-[var(--text-color)]">
              {project.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">{project.description}</p>
          </div>

          {/* Sections */}
          <div className="space-y-6">
            {project.myContribution && (
              <div>
                <h3 className="mb-3 font-['Space_Grotesk'] text-base font-semibold text-[var(--text-color)]">
                  My Contribution
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.myContribution.map((contribution) => (
                    <span
                      key={contribution}
                      className="rounded-lg bg-purple-500/10 border border-purple-500/20 px-3 py-1.5 text-sm font-medium text-purple-400"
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
              <h3 className="mb-3 font-['Space_Grotesk'] text-base font-semibold text-[var(--text-color)]">
                Features
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {project.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-2.5 rounded-lg bg-white/[0.03] border border-[var(--card-border)] px-3.5 py-2.5 text-sm text-[var(--text-secondary)]"
                  >
                    <div className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                    {feature}
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Stack */}
            <div>
              <h3 className="mb-3 font-['Space_Grotesk'] text-base font-semibold text-[var(--text-color)]">
                Tech Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-blue-500/20 bg-blue-500/5 px-3.5 py-1.5 text-sm text-blue-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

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
              icon={<ExternalLink size={15} />}
            >
              Live Demo
            </Button>
            {project.github && (
              <Button
                variant="secondary"
                href={project.github}
                icon={<FaGithub size={15} />}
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
      <h3 className="mb-2 font-['Space_Grotesk'] text-base font-semibold text-[var(--text-color)]">{title}</h3>
      <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{content}</p>
    </div>
  );
}

function CaseStudyList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="mb-2.5 font-['Space_Grotesk'] text-base font-semibold text-[var(--text-color)]">{title}</h3>
      <ul className="space-y-1.5">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-[var(--text-secondary)]">
            <ChevronRight size={13} className="mt-0.5 flex-shrink-0 text-blue-400" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
