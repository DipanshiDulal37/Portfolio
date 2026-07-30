// ============================================================
// Contact — Let's Connect Section (Blue/Purple theme)
// ============================================================

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, Copy, Check, ExternalLink, MessageSquare } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { contactInfo } from '../../data/portfolio';
import SectionTitle from '../ui/SectionTitle';
import GlassCard from '../ui/GlassCard';
import Button from '../ui/Button';

export default function Contact() {
  const { ref, isVisible } = useScrollReveal();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const mailtoLink = `mailto:${contactInfo.email}?subject=Portfolio Contact from ${formData.name}&body=${encodeURIComponent(formData.message)}%0A%0AFrom: ${formData.email}`;
    window.open(mailtoLink, '_blank');
    setTimeout(() => setIsSubmitting(false), 1500);
  };

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const contactLinks = [
    {
      icon: <Mail size={20} />,
      label: 'Email',
      value: contactInfo.email,
      href: `mailto:${contactInfo.email}`,
      copyValue: contactInfo.email,
      color: 'blue',
    },
    {
      icon: <FaGithub size={20} />,
      label: 'GitHub Profile',
      value: 'DipanshiDulal37',
      href: 'https://github.com/DipanshiDulal37',
      copyValue: 'https://github.com/DipanshiDulal37',
      color: 'purple',
    },
    {
      icon: <FaLinkedinIn size={20} />,
      label: 'LinkedIn',
      value: 'Dipanshi Dulal',
      href: contactInfo.linkedin,
      copyValue: contactInfo.linkedin,
      color: 'blue',
    },
  ];

  const iconBg: Record<string, string> = {
    blue: 'bg-blue-500/10 text-blue-400',
    purple: 'bg-purple-500/10 text-purple-400',
  };

  return (
    <section id="contact" className="relative bg-[var(--bg-color)] py-24 lg:py-32 transition-colors duration-400">
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle title="Let's Connect" subtitle="// contact" />

        <motion.div
          ref={ref}
          className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-2 lg:gap-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Contact Form */}
          <GlassCard className="p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 text-blue-400">
                <MessageSquare size={18} />
              </div>
              <h3 className="font-['Space_Grotesk'] text-xl font-semibold text-[var(--text-color)]">
                Send a Message
              </h3>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="contact-name" className="mb-2 block text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]">
                  Your Name
                </label>
                <input
                  type="text"
                  id="contact-name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full rounded-xl border border-[var(--card-border)] bg-[var(--text-color)]/[0.03] px-4 py-3 text-sm text-[var(--text-color)] placeholder-slate-500 outline-none transition-all focus:border-blue-500/50 focus:bg-blue-500/[0.03] focus:ring-1 focus:ring-blue-500/20"
                  placeholder="Dipanshi Dulal"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="mb-2 block text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]">
                  Email Address
                </label>
                <input
                  type="email"
                  id="contact-email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full rounded-xl border border-[var(--card-border)] bg-[var(--text-color)]/[0.03] px-4 py-3 text-sm text-[var(--text-color)] placeholder-slate-500 outline-none transition-all focus:border-blue-500/50 focus:bg-blue-500/[0.03] focus:ring-1 focus:ring-blue-500/20"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-2 block text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full resize-none rounded-xl border border-[var(--card-border)] bg-[var(--text-color)]/[0.03] px-4 py-3 text-sm text-[var(--text-color)] placeholder-slate-500 outline-none transition-all focus:border-blue-500/50 focus:bg-blue-500/[0.03] focus:ring-1 focus:ring-blue-500/20"
                  placeholder="Hi Dipanshi! I'd love to connect..."
                />
              </div>

              <Button
                variant="primary"
                className="w-full justify-center"
                icon={<Send size={16} />}
                type="submit"
              >
                {isSubmitting ? 'Opening Email...' : 'Send Message'}
              </Button>
            </form>
          </GlassCard>

          {/* Contact Info */}
          <div className="flex flex-col gap-5">
            <div className="mb-2">
              <h3 className="font-['Space_Grotesk'] text-xl font-semibold text-[var(--text-color)]">
                Direct Links
              </h3>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">
                Feel free to reach out through any platform. I respond within 24–48 hours.
              </p>
            </div>

            {contactLinks.map((link, i) => (
              <motion.div
                key={link.label}
                initial={{ opacity: 0, x: 20 }}
                animate={isVisible ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.12 }}
              >
                <GlassCard
                  className="flex items-center gap-4 p-5 transition-all duration-300 hover:border-blue-500/25"
                  tilt={false}
                >
                  <div className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl ${iconBg[link.color]}`}>
                    {link.icon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-mono text-slate-500 tracking-wider">{link.label}</p>
                    <p className="truncate text-sm font-semibold text-[var(--text-color)] mt-0.5">{link.value}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => copyToClipboard(link.copyValue, link.label)}
                      className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--text-color)]/[0.04] border border-[var(--card-border)] text-slate-500 transition-all hover:bg-blue-500/10 hover:border-blue-500/30 hover:text-blue-400"
                      aria-label={`Copy ${link.label}`}
                    >
                      {copiedField === link.label ? (
                        <Check size={14} className="text-green-400" />
                      ) : (
                        <Copy size={14} />
                      )}
                    </button>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--text-color)]/[0.04] border border-[var(--card-border)] text-slate-500 transition-all hover:bg-purple-500/10 hover:border-purple-500/30 hover:text-purple-400"
                      aria-label={`Open ${link.label}`}
                    >
                      <ExternalLink size={14} />
                    </a>
                  </div>
                </GlassCard>
              </motion.div>
            ))}

            {/* Availability card */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 }}
            >
              <GlassCard className="p-5" tilt={false}>
                <div className="flex items-center gap-3">
                  <span className="h-3 w-3 animate-pulse rounded-full bg-green-400 shadow-lg shadow-green-400/50" />
                  <p className="text-sm font-semibold text-[var(--text-color)]">
                    Available for Opportunities
                  </p>
                </div>
                <p className="mt-2 text-xs text-[var(--text-secondary)] leading-relaxed">
                  Open to internships, collaborations, and full-time roles in AI & web development.
                </p>
              </GlassCard>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
