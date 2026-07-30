// ============================================================
// Footer — Premium footer with social links (Blue/Purple theme)
// ============================================================

import { Heart, ArrowUp, Mail } from 'lucide-react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { contactInfo } from '../../data/portfolio';

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socials = [
    {
      icon: <FaGithub size={18} />,
      href: contactInfo.github,
      label: 'GitHub',
      hoverClass: 'hover:text-white hover:border-slate-400/40',
    },
    {
      icon: <FaLinkedinIn size={18} />,
      href: contactInfo.linkedin,
      label: 'LinkedIn',
      hoverClass: 'hover:text-blue-400 hover:border-blue-400/40',
    },
    {
      icon: <Mail size={18} />,
      href: `mailto:${contactInfo.email}`,
      label: 'Email',
      hoverClass: 'hover:text-purple-400 hover:border-purple-400/40',
    },
  ];

  return (
    <footer className="border-t border-[var(--card-border)] bg-[var(--bg-color)] transition-colors duration-400">
      {/* Gradient top border */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />

      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="flex flex-col items-center gap-6 text-center">
          {/* Logo */}
          <motion.div
            className="font-['Space_Grotesk'] text-xl font-bold"
            whileHover={{ scale: 1.03 }}
          >
            <span className="text-blue-500">&lt;</span>
            <span className="text-[var(--text-color)]">Dipanshi</span>
            <span className="text-purple-500">/</span>
            <span className="text-blue-500">&gt;</span>
          </motion.div>

          {/* Social links */}
          <div className="flex items-center gap-3">
            {socials.map((s) => (
              <motion.a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className={`flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--card-border)] bg-white/[0.04] text-[var(--text-secondary)] backdrop-blur-sm transition-all duration-300 ${s.hoverClass} hover:-translate-y-0.5 hover:shadow-lg`}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
              >
                {s.icon}
              </motion.a>
            ))}
          </div>

          {/* Made with love */}
          <p className="flex items-center gap-1.5 text-sm text-[var(--text-secondary)]">
            Made with{' '}
            <Heart size={13} className="text-rose-500 animate-pulse" fill="currentColor" />{' '}
            by{' '}
            <span className="font-semibold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Dipanshi Dulal
            </span>
          </p>

          {/* Tech stack & copyright */}
          <div className="flex flex-col items-center gap-1.5">
            <p className="flex items-center gap-1.5 text-xs text-slate-500">
              Built with{' '}
              <span className="rounded-md bg-blue-500/10 px-1.5 py-0.5 text-blue-400 font-mono">React</span>
              {' + '}
              <span className="rounded-md bg-cyan-500/10 px-1.5 py-0.5 text-cyan-400 font-mono">TypeScript</span>
              {' + '}
              <span className="rounded-md bg-purple-500/10 px-1.5 py-0.5 text-purple-400 font-mono">Tailwind CSS</span>
            </p>
            <p className="text-xs text-slate-600">© {year} Dipanshi Dulal · All rights reserved.</p>
          </div>
        </div>
      </div>

      {/* Back to top button */}
      <div className="pb-6 flex justify-center">
        <motion.button
          onClick={scrollToTop}
          className="flex items-center gap-2 rounded-xl border border-[var(--card-border)] bg-white/[0.04] px-5 py-2.5 text-xs font-medium text-[var(--text-secondary)] backdrop-blur-sm transition-all hover:border-blue-500/30 hover:bg-blue-500/10 hover:text-blue-400 hover:-translate-y-0.5"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          aria-label="Back to top"
        >
          <ArrowUp size={14} />
          Back to Top
        </motion.button>
      </div>
    </footer>
  );
}
