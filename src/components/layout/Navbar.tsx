// ============================================================
// Navbar — Sticky navigation (Blue/Purple theme)
// ============================================================

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Download, Eye, Sun, Moon } from 'lucide-react';
import { navItems, heroData } from '../../data/portfolio';
import { useTheme } from '../../hooks/useTheme';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Track active section via IntersectionObserver
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3, rootMargin: '-80px 0px 0px 0px' }
    );

    navItems.forEach((item) => {
      const el = document.getElementById(item.href);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (href: string) => {
    const el = document.getElementById(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setIsMobileOpen(false);
    }
  };

  return (
    <>
      <motion.nav
        className={`fixed top-0 right-0 left-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'border-b border-[var(--card-border)] bg-[var(--nav-bg)] backdrop-blur-2xl shadow-lg shadow-blue-900/5'
            : 'border-b border-[var(--card-border)]/40 bg-[var(--bg-color)]/70 backdrop-blur-xl'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-3.5 sm:px-6 py-3 sm:py-4 w-full">
          {/* Logo */}
          <button
            onClick={() => scrollToSection('hero')}
            className="flex-shrink-0 font-['Space_Grotesk'] text-lg sm:text-xl font-bold text-[var(--text-color)] transition-colors hover:opacity-80"
          >
            <span className="text-pink-500">&lt;</span>
            Dipanshi
            <span className="text-purple-500">/</span>
            <span className="text-pink-500">&gt;</span>
          </button>

          {/* Desktop Menu */}
          <div className="hidden items-center gap-0.5 md:flex">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => scrollToSection(item.href)}
                className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-all duration-300 ${
                  activeSection === item.href
                    ? 'text-[var(--text-color)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-color)]'
                }`}
              >
                {activeSection === item.href && (
                  <motion.div
                    layoutId="activeSection"
                    className="absolute inset-0 rounded-lg bg-pink-500/10 border border-pink-500/20"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            ))}

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="ml-2 mr-1 flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--card-border)] bg-[var(--text-color)]/[0.04] text-[var(--text-color)] transition-all hover:bg-pink-500/10 hover:border-pink-500/30"
              aria-label="Toggle theme mode"
            >
              {theme === 'dark' ? <Sun size={16} className="text-amber-400" /> : <Moon size={16} className="text-pink-500" />}
            </button>

            {/* Resume buttons */}
            <a
              href={heroData.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 inline-flex items-center gap-1.5 rounded-lg border border-[var(--card-border)] bg-[var(--text-color)]/[0.04] px-3.5 py-2 text-sm font-medium text-[var(--text-secondary)] transition-all duration-300 hover:border-pink-500/30 hover:bg-pink-500/10 hover:text-pink-400"
            >
              <Eye size={14} />
              Resume
            </a>
            <a
              href={heroData.resumeUrl}
              download
              className="ml-1.5 inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-pink-500 to-purple-500 px-3.5 py-2 text-sm font-bold text-white transition-all duration-300 hover:shadow-lg hover:shadow-pink-500/25 hover:brightness-110"
            >
              <Download size={14} />
              Download
            </a>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex flex-shrink-0 items-center gap-2 sm:gap-3 md:hidden">
            {/* Theme Toggle (Mobile) */}
            <button
              onClick={toggleTheme}
              className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg border border-[var(--card-border)] bg-[var(--text-color)]/[0.04] text-[var(--text-color)] transition-all"
              aria-label="Toggle theme mode"
            >
              {theme === 'dark' ? <Sun size={16} className="text-amber-400" /> : <Moon size={16} className="text-pink-500" />}
            </button>

            {/* Mobile Menu Button */}
            <button
              className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg border border-[var(--card-border)] bg-[var(--text-color)]/[0.04] text-[var(--text-color)] transition-all"
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              aria-label="Toggle navigation menu"
            >
              {isMobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-6 bg-[var(--bg-color)]/98 backdrop-blur-2xl md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {navItems.map((item, i) => (
              <motion.button
                key={item.href}
                onClick={() => scrollToSection(item.href)}
                className={`text-2xl font-['Space_Grotesk'] font-semibold transition-colors ${
                  activeSection === item.href
                    ? 'bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-color)]'
                }`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                {item.label}
              </motion.button>
            ))}
            <div className="mt-4 flex flex-col gap-3 w-64">
              <a
                href={heroData.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--card-border)] bg-[var(--text-color)]/[0.04] px-6 py-3 text-sm font-medium text-[var(--text-color)]"
              >
                <Eye size={16} />
                View Resume
              </a>
              <a
                href={heroData.resumeUrl}
                download
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-500/20"
              >
                <Download size={16} />
                Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
