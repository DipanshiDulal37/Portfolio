// ============================================================
// Hero — Full viewport hero section
// ============================================================

import { motion } from 'framer-motion';
import { Mail, ArrowDown, Eye, Send } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { heroData, socialLinks } from '../../data/portfolio';
import { useTypingAnimation } from '../../hooks/useTypingAnimation';
import { useMouseParallax } from '../../hooks/useMouseParallax';
import AuroraBackground from '../effects/AuroraBackground';
import AnimatedGrid from '../effects/AnimatedGrid';
import Button from '../ui/Button';

const socialIcons: Record<string, React.ReactNode> = {
  github: <FaGithub size={20} />,
  linkedin: <FaLinkedinIn size={20} />,
  mail: <Mail size={20} />,
};

export default function Hero() {
  const typedRole = useTypingAnimation({ words: heroData.roles });
  const mouse = useMouseParallax();

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden bg-[var(--bg-color)] transition-colors duration-400"
    >
      {/* Background effects */}
      <AuroraBackground />
      <AnimatedGrid />

      {/* Spacious columns with noticeable gap */}
      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center gap-12 px-6 lg:flex-row lg:gap-20">
        {/* Left — Text content */}
        <motion.div
          className="flex-1 text-center lg:text-left"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.span
            className="mb-4 inline-block rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-1.5 font-mono text-xs tracking-wider text-blue-500"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            ● Available for opportunities
          </motion.span>

          <h1 className="mt-6 font-['Space_Grotesk'] text-4xl font-bold leading-tight text-[var(--text-color)] sm:text-5xl md:text-6xl lg:text-7xl">
            <span className="text-slate-400">{heroData.greeting}</span>
            <br />
            <span className="bg-gradient-to-r from-[#00F0FF] via-[#FF007F] to-[#00F0FF] bg-clip-text text-transparent">
              {heroData.name}
            </span>
          </h1>

          <div className="mt-6 h-8">
            <p className="font-mono text-lg text-blue-500 md:text-xl font-semibold">
              {typedRole}
              <span className="animate-pulse text-violet-500">|</span>
            </p>
          </div>

          <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-[var(--text-secondary)] lg:mx-0 lg:text-lg">
            {heroData.tagline}
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row flex-wrap justify-center gap-3 lg:justify-start">
            <div className="grid grid-cols-2 w-full sm:w-auto gap-3">
              <Button
                variant="primary"
                size="md"
                onClick={scrollToProjects}
                icon={<Eye size={16} />}
                className="w-full justify-center text-xs sm:text-sm px-3 py-3"
              >
                View Projects
              </Button>
              <Button
                variant="secondary"
                size="md"
                onClick={scrollToContact}
                icon={<Send size={16} />}
                className="w-full justify-center text-xs sm:text-sm px-3 py-3"
              >
                Contact Me
              </Button>
            </div>
          </div>

          {/* Social Icons */}
          <div className="mt-8 flex justify-center gap-4 lg:justify-start">
            {socialLinks.map((link, i) => (
              <motion.a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--card-border)] bg-[var(--text-color)]/[0.04] text-[var(--text-secondary)] transition-all duration-300 hover:border-blue-500/30 hover:bg-blue-500/10 hover:text-blue-500"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + i * 0.1 }}
                aria-label={link.name}
              >
                {socialIcons[link.icon]}
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Right — Animated abstract shape */}
        <motion.div
          className="relative hidden flex-1 items-center justify-center lg:flex"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          style={{
            transform: `translate(${mouse.normalizedX * 10}px, ${mouse.normalizedY * 10}px)`,
          }}
        >
          <div className="relative h-[400px] w-[400px]">
            {/* Orbiting rings */}
            <motion.div
              className="absolute inset-0 rounded-full border border-blue-500/20"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div
              className="absolute inset-6 rounded-full border border-violet-500/20"
              animate={{ rotate: -360 }}
              transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div
              className="absolute inset-12 rounded-full border border-cyan-500/15"
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            />

            {/* Central orb */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                className="h-40 w-40 rounded-full"
                style={{
                  background:
                    'radial-gradient(circle, rgba(59,130,246,0.3), rgba(139,92,246,0.2), transparent)',
                  boxShadow: '0 0 80px rgba(59,130,246,0.2), 0 0 120px rgba(139,92,246,0.1)',
                }}
                animate={{ scale: [1, 1.1, 1], opacity: [0.8, 1, 0.8] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>

            {/* Floating dots on orbit */}
            {[0, 60, 120, 180, 240, 300].map((angle, i) => (
              <motion.div
                key={angle}
                className="absolute h-2 w-2 rounded-full bg-blue-500/60"
                style={{
                  top: '50%',
                  left: '50%',
                }}
                animate={{
                  x: [
                    Math.cos(((angle + 0) * Math.PI) / 180) * 150,
                    Math.cos(((angle + 360) * Math.PI) / 180) * 150,
                  ],
                  y: [
                    Math.sin(((angle + 0) * Math.PI) / 180) * 150,
                    Math.sin(((angle + 360) * Math.PI) / 180) * 150,
                  ],
                }}
                transition={{
                  duration: 20 + i * 2,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              />
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="hidden md:flex absolute bottom-6 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <button
          onClick={() =>
            document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
          }
          className="flex flex-col items-center gap-2 text-slate-500 transition-colors hover:text-blue-500"
          aria-label="Scroll down"
        >
          <span className="text-xs tracking-widest">SCROLL</span>
          <ArrowDown size={16} />
        </button>
      </motion.div>
    </section>
  );
}
