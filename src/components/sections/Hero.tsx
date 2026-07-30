// ============================================================
// Hero — Full viewport hero section (Blue/Purple theme)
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
  github: <FaGithub size={18} />,
  linkedin: <FaLinkedinIn size={18} />,
  mail: <Mail size={18} />,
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

      {/* Main content */}
      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center gap-12 px-6 pt-28 pb-16 lg:flex-row lg:gap-20 lg:pt-28">
        {/* Left — Text content */}
        <motion.div
          className="flex-1 text-center lg:text-left"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {/* Status badge */}
          <motion.div
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-1.5 backdrop-blur-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
            <span className="font-mono text-xs tracking-wider text-blue-400">Available for opportunities</span>
          </motion.div>

          {/* Greeting */}
          <motion.p
            className="mb-2 font-mono text-sm text-[var(--text-secondary)] tracking-widest"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            {heroData.greeting}
          </motion.p>

          {/* Name */}
          <motion.h1
            className="font-['Space_Grotesk'] text-4xl font-bold leading-tight text-[var(--text-color)] sm:text-5xl md:text-6xl lg:text-7xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <span className="bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#22C55E] bg-clip-text text-transparent">
              {heroData.name}
            </span>
          </motion.h1>

          {/* Subtitle line */}
          <motion.p
            className="mt-2 font-['Space_Grotesk'] text-lg font-semibold text-[var(--text-secondary)] sm:text-xl"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            AI &amp; Full Stack Developer &nbsp;·&nbsp; B.Tech Student
          </motion.p>

          {/* Typing animation */}
          <motion.div
            className="mt-4 h-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            <p className="font-mono text-base text-blue-400 md:text-lg">
              <span className="mr-1 text-purple-400 opacity-60">&gt;</span>
              {typedRole}
              <span className="ml-0.5 inline-block h-5 w-0.5 bg-blue-400 animate-cursor" />
            </p>
          </motion.div>

          {/* Description */}
          <motion.p
            className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-[var(--text-secondary)] lg:mx-0"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            Passionate about Artificial Intelligence, Full Stack Development, and Automation. I enjoy building AI-powered applications, modern websites, and user-focused digital experiences. During my internship at Scalezix, I worked on real-world AI and web development projects that strengthened my problem-solving and development skills.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:items-start"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
          >
            <Button
              variant="primary"
              size="md"
              onClick={scrollToProjects}
              icon={<Eye size={16} />}
            >
              View Projects
            </Button>
            <Button
              variant="secondary"
              size="md"
              onClick={scrollToContact}
              icon={<Send size={16} />}
            >
              Contact Me
            </Button>
          </motion.div>

          {/* Social Icons */}
          <motion.div
            className="mt-6 flex justify-center gap-3 lg:justify-start"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0 }}
          >
            {socialLinks.map((link, i) => (
              <motion.a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--card-border)] bg-white/[0.04] text-[var(--text-secondary)] backdrop-blur-sm transition-all duration-300 hover:border-blue-500/40 hover:bg-blue-500/10 hover:text-blue-400 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-500/10"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.0 + i * 0.1 }}
                aria-label={link.name}
              >
                {socialIcons[link.icon]}
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        {/* Right — Animated orbital illustration */}
        <motion.div
          className="relative hidden flex-1 items-center justify-center lg:flex"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          style={{
            transform: `translate(${mouse.normalizedX * 8}px, ${mouse.normalizedY * 8}px)`,
          }}
        >
          <div className="relative h-[440px] w-[440px]">
            {/* Outer glow ring */}
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background:
                  'conic-gradient(from 0deg, rgba(59,130,246,0.1), rgba(139,92,246,0.1), rgba(34,197,94,0.05), rgba(59,130,246,0.1))',
                filter: 'blur(40px)',
              }}
            />

            {/* Orbiting rings */}
            <motion.div
              className="absolute inset-0 rounded-full border border-blue-500/15"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div
              className="absolute inset-8 rounded-full border border-purple-500/15"
              animate={{ rotate: -360 }}
              transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div
              className="absolute inset-16 rounded-full border border-blue-400/10"
              animate={{ rotate: 360 }}
              transition={{ duration: 35, repeat: Infinity, ease: 'linear' }}
            />

            {/* Central orb */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                className="relative h-44 w-44 rounded-full"
                style={{
                  background:
                    'radial-gradient(circle at 35% 35%, rgba(59,130,246,0.5), rgba(139,92,246,0.35), rgba(15,23,42,0.8))',
                  boxShadow:
                    '0 0 60px rgba(59,130,246,0.25), 0 0 100px rgba(139,92,246,0.15), inset 0 0 40px rgba(59,130,246,0.1)',
                }}
                animate={{ scale: [1, 1.06, 1], opacity: [0.85, 1, 0.85] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                {/* Inner glow */}
                <div
                  className="absolute inset-4 rounded-full opacity-60"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(59,130,246,0.4), transparent)',
                  }}
                />

                {/* AI text inside orb */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span
                    className="font-['Space_Grotesk'] text-4xl font-bold"
                    style={{
                      background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      filter: 'drop-shadow(0 0 8px rgba(59,130,246,0.5))',
                    }}
                  >
                    AI
                  </span>
                </div>
              </motion.div>
            </div>

            {/* Orbiting tech dots */}
            {[
              { angle: 0, color: '#3B82F6', label: 'React', delay: 0 },
              { angle: 60, color: '#8B5CF6', label: 'AI', delay: 0.5 },
              { angle: 120, color: '#22C55E', label: 'Node', delay: 1 },
              { angle: 180, color: '#3B82F6', label: 'API', delay: 1.5 },
              { angle: 240, color: '#8B5CF6', label: 'DB', delay: 2 },
              { angle: 300, color: '#22C55E', label: 'Git', delay: 2.5 },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                className="absolute"
                style={{
                  top: '50%',
                  left: '50%',
                  marginTop: '-10px',
                  marginLeft: '-10px',
                }}
                animate={{
                  x: [
                    Math.cos(((item.angle + 0) * Math.PI) / 180) * 175,
                    Math.cos(((item.angle + 360) * Math.PI) / 180) * 175,
                  ],
                  y: [
                    Math.sin(((item.angle + 0) * Math.PI) / 180) * 175,
                    Math.sin(((item.angle + 360) * Math.PI) / 180) * 175,
                  ],
                }}
                transition={{
                  duration: 20 + i * 2,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              >
                <motion.div
                  className="flex h-8 w-8 items-center justify-center rounded-full border text-[10px] font-bold"
                  style={{
                    backgroundColor: `${item.color}18`,
                    borderColor: `${item.color}40`,
                    color: item.color,
                    boxShadow: `0 0 10px ${item.color}30`,
                  }}
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: item.delay }}
                >
                  {item.label}
                </motion.div>
              </motion.div>
            ))}

            {/* Floating code lines (decoration) */}
            {[
              { text: '{ }', top: '8%', right: '5%', color: 'rgba(59,130,246,0.4)' },
              { text: '</>', bottom: '12%', left: '2%', color: 'rgba(139,92,246,0.4)' },
              { text: '( )', top: '40%', right: '-2%', color: 'rgba(34,197,94,0.35)' },
            ].map((item, i) => (
              <motion.div
                key={i}
                className="absolute font-mono text-xs font-bold"
                style={{
                  top: item.top,
                  bottom: item.bottom,
                  left: item.left,
                  right: item.right,
                  color: item.color,
                }}
                animate={{ y: [0, -8, 0], opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 3 + i, repeat: Infinity, ease: 'easeInOut' }}
              >
                {item.text}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 md:flex"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <button
          onClick={() =>
            document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
          }
          className="flex flex-col items-center gap-2 text-slate-500 transition-colors hover:text-blue-400"
          aria-label="Scroll down"
        >
          <span className="font-mono text-[10px] tracking-[0.2em]">SCROLL</span>
          <ArrowDown size={14} />
        </button>
      </motion.div>
    </section>
  );
}
