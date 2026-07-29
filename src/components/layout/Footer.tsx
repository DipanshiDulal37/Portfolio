// ============================================================
// Footer — Minimal footer
// ============================================================

import { Heart } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--card-border)] bg-[var(--bg-color)] transition-colors duration-400">
      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="flex flex-col items-center justify-center gap-3 text-center">
          <p className="flex items-center gap-1.5 text-sm text-[var(--text-secondary)]">
            Designed & Developed by
            <span className="font-semibold text-[var(--text-color)]">Dipanshi Dulal</span>
          </p>
          <p className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
            Made with <Heart size={12} className="text-rose-500 animate-pulse" fill="currentColor" /> using
            React + Tailwind CSS
          </p>
          <p className="text-xs text-slate-500">© {year} All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
