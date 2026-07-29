// ============================================================
// Contact — Let's Connect Section
// ============================================================

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, Copy, Check, ExternalLink } from 'lucide-react';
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoLink = `mailto:${contactInfo.email}?subject=Portfolio Contact from ${formData.name}&body=${encodeURIComponent(formData.message)}%0A%0AFrom: ${formData.email}`;
    window.open(mailtoLink, '_blank');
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
    },
    {
      icon: <FaGithub size={20} />,
      label: 'GitHub Profile (Primary)',
      value: 'DipanshiDulal37',
      href: 'https://github.com/DipanshiDulal37',
      copyValue: 'https://github.com/DipanshiDulal37',
    },
    {
      icon: <FaGithub size={20} />,
      label: 'GitHub Profile (Collaborative)',
      value: 'jainpranav17',
      href: 'https://github.com/jainpranav17',
      copyValue: 'https://github.com/jainpranav17',
    },
    {
      icon: <FaLinkedinIn size={20} />,
      label: 'LinkedIn',
      value: 'Dipanshi Dulal',
      href: contactInfo.linkedin,
      copyValue: contactInfo.linkedin,
    },
  ];

  return (
    <section id="contact" className="relative bg-[var(--bg-color)] py-24 lg:py-32 transition-colors duration-400">
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle title="Let's Connect" subtitle="// contact" />

        {/* Spacious grid with expanded column spacing */}
        <motion.div
          ref={ref}
          className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-2 lg:gap-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Form */}
          <GlassCard className="p-8">
            <h3 className="mb-6 font-['Space_Grotesk'] text-xl font-semibold text-[var(--text-color)]">
              Send a Message
            </h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm text-[var(--text-secondary)]">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full rounded-xl border border-[var(--card-border)] bg-[var(--text-color)]/[0.03] px-4 py-3 text-sm text-[var(--text-color)] placeholder-slate-500 outline-none transition-colors focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/20"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block text-sm text-[var(--text-secondary)]">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full rounded-xl border border-[var(--card-border)] bg-[var(--text-color)]/[0.03] px-4 py-3 text-sm text-[var(--text-color)] placeholder-slate-500 outline-none transition-colors focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/20"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="mb-2 block text-sm text-[var(--text-secondary)]">
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full resize-none rounded-xl border border-[var(--card-border)] bg-[var(--text-color)]/[0.03] px-4 py-3 text-sm text-[var(--text-color)] placeholder-slate-500 outline-none transition-colors focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/20"
                  placeholder="Your message..."
                />
              </div>
              <Button
                variant="primary"
                className="w-full justify-center"
                icon={<Send size={16} />}
              >
                Send Message
              </Button>
            </form>
          </GlassCard>

          {/* Contact Info */}
          <div className="space-y-5">
            <h3 className="mb-6 font-['Space_Grotesk'] text-xl font-semibold text-[var(--text-color)]">
              Direct Links
            </h3>
            {contactLinks.map((link, i) => (
              <motion.div
                key={link.label}
                initial={{ opacity: 0, x: 20 }}
                animate={isVisible ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.1 }}
              >
                <GlassCard className="flex items-center gap-4 p-5 transition-all duration-300 hover:border-blue-500/25" tilt={false}>
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-500">
                    {link.icon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-[var(--text-secondary)]">{link.label}</p>
                    <p className="truncate text-sm font-semibold text-[var(--text-color)] mt-0.5">{link.value}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => copyToClipboard(link.copyValue, link.label)}
                      className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--text-color)]/[0.04] border border-[var(--card-border)] text-slate-500 transition-colors hover:bg-[var(--text-color)]/[0.08] hover:text-[var(--text-color)]"
                      aria-label={`Copy ${link.label}`}
                    >
                      {copiedField === link.label ? (
                        <Check size={14} className="text-green-500" />
                      ) : (
                        <Copy size={14} />
                      )}
                    </button>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--text-color)]/[0.04] border border-[var(--card-border)] text-slate-500 transition-colors hover:bg-[var(--text-color)]/[0.08] hover:text-[var(--text-color)]"
                      aria-label={`Open ${link.label}`}
                    >
                      <ExternalLink size={14} />
                    </a>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
