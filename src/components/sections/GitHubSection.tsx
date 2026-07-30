// ============================================================
// GitHubSection — GitHub profile & repos (Blue/Purple theme)
// ============================================================

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, GitFork, Users, ExternalLink, BookOpen, Check } from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { useGitHubData } from '../../hooks/useGitHubData';
import { githubUsernames } from '../../data/portfolio';
import SectionTitle from '../ui/SectionTitle';
import GlassCard from '../ui/GlassCard';
import AnimatedCounter from '../ui/AnimatedCounter';

const langColors: Record<string, string> = {
  TypeScript: '#3178C6',
  JavaScript: '#F7DF1E',
  Python: '#3572A5',
  HTML: '#E34F26',
  CSS: '#1572B6',
  Java: '#ED8B00',
  'C++': '#00599C',
  Rust: '#DEA584',
};

export default function GitHubSection() {
  const [activeUsername, setActiveUsername] = useState(githubUsernames[0]);
  const { user, repos, loading, error, languages, totalStars } =
    useGitHubData(activeUsername);

  return (
    <section id="github" className="relative bg-[var(--bg-color)] py-24 lg:py-32 transition-colors duration-400">
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle title="Open Source" subtitle="// github" />

        {/* Account Switcher */}
        {githubUsernames.length > 1 && (
          <div className="mb-10 flex flex-col sm:flex-row items-center justify-center gap-3">
            <span className="font-mono text-xs text-[var(--text-secondary)] tracking-wider">SELECT PROFILE:</span>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {githubUsernames.map((uname) => (
                <button
                  key={uname}
                  onClick={() => setActiveUsername(uname)}
                  className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-300 ${
                    activeUsername === uname
                      ? 'border border-blue-500/40 bg-gradient-to-r from-blue-500/15 to-purple-500/15 text-[var(--text-color)] shadow-lg shadow-blue-500/10'
                      : 'border border-[var(--card-border)] bg-[var(--text-color)]/[0.03] text-[var(--text-secondary)] hover:border-blue-500/20 hover:text-[var(--text-color)]'
                  }`}
                >
                  <FaGithub size={14} className={activeUsername === uname ? 'text-blue-400' : ''} />
                  @{uname}
                  {activeUsername === uname && <Check size={13} className="text-green-400" />}
                </button>
              ))}
            </div>
          </div>
        )}

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="relative">
              <div className="h-10 w-10 animate-spin rounded-full border-2 border-blue-500/20 border-t-blue-500" />
            </div>
          </div>
        ) : error ? (
          <div className="text-center py-12">
            <FaGithub size={32} className="mx-auto mb-4 text-[var(--text-secondary)]" />
            <p className="text-[var(--text-secondary)] mb-4">Unable to load GitHub data for @{activeUsername}.</p>
            <a
              href={`https://github.com/${activeUsername}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 font-semibold transition-colors"
            >
              <ExternalLink size={15} />
              View Profile @{activeUsername}
            </a>
          </div>
        ) : (
          <div className="space-y-12">
            {/* Stats */}
            <ProfileStats user={user!} totalStars={totalStars} />

            {/* Languages */}
            <LanguageBreakdown languages={languages} />

            {/* Repositories */}
            <div>
              <h3 className="mb-6 font-['Space_Grotesk'] text-xl font-semibold text-[var(--text-color)]">
                Latest Repositories
              </h3>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                {repos.slice(0, 6).map((repo, i) => (
                  <RepoCard key={repo.id} repo={repo} index={i} />
                ))}
              </div>
            </div>

            {/* Profile link */}
            <div className="text-center pt-2">
              <a
                href={`https://github.com/${activeUsername}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-blue-500/20 bg-blue-500/5 px-6 py-3 text-sm font-medium text-blue-400 transition-all hover:border-blue-500/40 hover:bg-blue-500/10 hover:shadow-lg hover:shadow-blue-500/10"
              >
                <FaGithub size={16} />
                View Full Profile (@{activeUsername})
                <ExternalLink size={13} />
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function ProfileStats({
  user,
  totalStars,
}: {
  user: import('../../types').GitHubUser;
  totalStars: number;
}) {
  const { ref, isVisible } = useScrollReveal();
  const stats = [
    { label: 'Repositories', value: user.public_repos, icon: <BookOpen size={20} />, color: 'blue' },
    { label: 'Followers', value: user.followers, icon: <Users size={20} />, color: 'purple' },
    { label: 'Following', value: user.following, icon: <Users size={20} />, color: 'blue' },
    { label: 'Stars', value: totalStars, icon: <Star size={20} />, color: 'purple' },
  ];

  const iconBg = {
    blue: 'bg-blue-500/10 text-blue-400',
    purple: 'bg-purple-500/10 text-purple-400',
  };

  return (
    <motion.div
      ref={ref}
      className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6"
      initial={{ opacity: 0, y: 20 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
    >
      {stats.map((stat, i) => (
        <GlassCard
          key={stat.label}
          className="p-5 text-center transition-all duration-300 hover:border-blue-500/25 hover:shadow-lg hover:shadow-blue-500/5"
          tilt={false}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={isVisible ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: i * 0.1 }}
          >
            <div className={`mb-3 flex justify-center`}>
              <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${iconBg[stat.color as keyof typeof iconBg]}`}>
                {stat.icon}
              </div>
            </div>
            <div className="font-['Space_Grotesk'] text-2xl font-bold text-[var(--text-color)]">
              <AnimatedCounter end={stat.value} />
            </div>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">{stat.label}</p>
          </motion.div>
        </GlassCard>
      ))}
    </motion.div>
  );
}

function LanguageBreakdown({ languages }: { languages: Record<string, number> }) {
  const { ref, isVisible } = useScrollReveal();
  const sortedLangs = Object.entries(languages).sort(([, a], [, b]) => b - a);
  const total = sortedLangs.reduce((sum, [, count]) => sum + count, 0);

  if (sortedLangs.length === 0) return null;

  return (
    <motion.div
      ref={ref}
      className="space-y-4"
      initial={{ opacity: 0, y: 20 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
    >
      <h3 className="font-['Space_Grotesk'] text-xl font-semibold text-[var(--text-color)]">Languages</h3>
      {/* Bar */}
      <div className="h-2.5 flex overflow-hidden rounded-full bg-white/[0.05]">
        {sortedLangs.map(([lang, count]) => (
          <motion.div
            key={lang}
            className="h-full"
            style={{
              backgroundColor: langColors[lang] || '#6B7280',
              width: `${(count / total) * 100}%`,
            }}
            initial={{ width: 0 }}
            animate={isVisible ? { width: `${(count / total) * 100}%` } : { width: 0 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
          />
        ))}
      </div>
      {/* Labels */}
      <div className="flex flex-wrap gap-4">
        {sortedLangs.map(([lang, count]) => (
          <div key={lang} className="flex items-center gap-2">
            <div
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: langColors[lang] || '#6B7280' }}
            />
            <span className="text-xs text-[var(--text-secondary)]">
              {lang}{' '}
              <span className="text-slate-500">({Math.round((count / total) * 100)}%)</span>
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

function RepoCard({
  repo,
  index,
}: {
  repo: import('../../types').GitHubRepo;
  index: number;
}) {
  const { ref, isVisible } = useScrollReveal();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.08 }}
    >
      <a
        href={repo.html_url}
        target="_blank"
        rel="noopener noreferrer"
        className="block h-full"
      >
        <GlassCard className="group h-full p-5 transition-all duration-300 hover:border-blue-500/25 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-500/5">
          <div className="mb-3 flex items-center gap-2">
            <BookOpen size={14} className="text-blue-400 flex-shrink-0" />
            <h4 className="truncate font-['Space_Grotesk'] text-sm font-semibold text-[var(--text-color)] transition-colors group-hover:text-blue-400">
              {repo.name}
            </h4>
          </div>
          <p className="mb-4 line-clamp-2 text-xs text-[var(--text-secondary)] leading-relaxed">
            {repo.description || 'No description available'}
          </p>
          <div className="flex items-center gap-4 text-[10px] text-slate-500">
            {repo.language && (
              <span className="flex items-center gap-1">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: langColors[repo.language] || '#6B7280' }}
                />
                {repo.language}
              </span>
            )}
            <span className="flex items-center gap-1">
              <Star size={11} />
              {repo.stargazers_count}
            </span>
            <span className="flex items-center gap-1">
              <GitFork size={11} />
              {repo.forks_count}
            </span>
          </div>
        </GlassCard>
      </a>
    </motion.div>
  );
}
