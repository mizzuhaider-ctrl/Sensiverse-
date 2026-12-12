import React from 'react';
import { AlertTriangle, Home, Smartphone, BookOpen, FileText } from 'lucide-react';
import { playCyberClick } from '../utils/sound';

interface NotFoundPageProps {
  onNavigate?: (path: string, hash?: string) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ onNavigate }) => {
  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: string
  ) => {
    if (!onNavigate) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    playCyberClick('click');
    onNavigate(path);
  };

  return (
    <section
      aria-labelledby="not-found-heading"
      className="w-full max-w-3xl mx-auto px-4 sm:px-6 py-16 sm:py-24 text-center"
    >
      <div className="bg-[#08100b]/95 border border-zinc-800 rounded-2xl p-6 sm:p-10 shadow-xl space-y-6">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
          <AlertTriangle className="w-7 h-7" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-mono-code tracking-widest uppercase text-[#00FF66]">
            ERROR 404
          </span>
          <h1
            id="not-found-heading"
            className="text-2xl sm:text-4xl font-black font-cyber text-white"
          >
            Page Not Found
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed max-w-lg mx-auto">
            The Free Fire sensitivity page you requested does not exist or may have moved. Use the links below to jump back to our live calculator, phone directory, or guides.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 max-w-xl mx-auto">
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#00FF66] hover:bg-[#00cc52] text-black font-bold text-xs font-cyber uppercase transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>Sensitivity Generator</span>
          </a>
          <a
            href="/phones"
            onClick={(e) => handleLinkClick(e, '/phones')}
            className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 hover:border-[#00FF66]/50 text-zinc-200 hover:text-[#00FF66] font-semibold text-xs font-mono-code transition-colors"
          >
            <Smartphone className="w-4 h-4 text-[#00FF66]" />
            <span>Browse 1,089 Phones</span>
          </a>
          <a
            href="/free-fire-sensitivity-settings"
            onClick={(e) => handleLinkClick(e, '/free-fire-sensitivity-settings')}
            className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 hover:border-[#00FF66]/50 text-zinc-200 hover:text-[#00FF66] font-semibold text-xs font-mono-code transition-colors"
          >
            <BookOpen className="w-4 h-4 text-[#00FF66]" />
            <span>2026 Sensitivity Guide</span>
          </a>
          <a
            href="/blog"
            onClick={(e) => handleLinkClick(e, '/blog')}
            className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 hover:border-[#00FF66]/50 text-zinc-200 hover:text-[#00FF66] font-semibold text-xs font-mono-code transition-colors"
          >
            <FileText className="w-4 h-4 text-[#00FF66]" />
            <span>Free Fire Blog</span>
          </a>
        </div>
      </div>
    </section>
  );
};
