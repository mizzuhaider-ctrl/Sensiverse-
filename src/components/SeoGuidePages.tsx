import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronRight,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  INDEPENDENT_DISCLAIMER_TEXT,
  SEO_GUIDE_PAGES,
  SeoGuidePageData,
} from '../data/seoContent';
import { playCyberClick } from '../utils/sound';

interface SeoGuidePagesProps {
  guide: SeoGuidePageData;
  onNavigate: (path: string, hash?: string) => void;
}

export const SeoGuidePages: React.FC<SeoGuidePagesProps> = ({ guide, onNavigate }) => {
  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: string,
    hash?: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    playCyberClick('click');
    onNavigate(path, hash);
  };

  return (
    <article className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
      {/* Visible Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs font-mono-code text-zinc-400">
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="hover:text-[#00FF66] transition-colors"
        >
          Home
        </a>
        <ChevronRight className="w-3.5 h-3.5 text-zinc-600" aria-hidden="true" />
        <span className="text-zinc-200" aria-current="page">
          {guide.navLabel}
        </span>
      </nav>

      {/* Main Content Card */}
      <div className="bg-[#08100b]/95 border border-zinc-800 rounded-2xl p-5 sm:p-8 shadow-xl space-y-7">
        {/* Header */}
        <header className="border-b border-zinc-800/80 pb-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-[#00FF66]/50 text-xs font-mono-code text-zinc-200 hover:text-[#00FF66] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#00FF66]" />
              <span>Open Live Calculator</span>
            </a>

            <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono-code text-zinc-400">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/60 border border-zinc-800">
                <Calendar className="w-3 h-3 text-[#00FF66]" />
                Published: <time dateTime={guide.publishedDate}>{guide.displayPublished}</time>
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#00FF66]/10 border border-[#00FF66]/30 text-[#00FF66]">
                Updated: <time dateTime={guide.updatedDate}>{guide.displayUpdated}</time>
              </span>
            </div>
          </div>

          <div className="flex items-start gap-3.5 pt-1">
            <div className="w-11 h-11 rounded-xl bg-[#00FF66]/10 border border-[#00FF66]/30 flex items-center justify-center text-[#00FF66] shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
            <div className="space-y-1.5">
              <span className="text-[10px] font-mono-code uppercase tracking-widest text-[#00FF66] block">
                {guide.badge}
              </span>
              <h1 className="text-2xl sm:text-3xl font-black font-cyber text-white tracking-tight">
                {guide.h1}
              </h1>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed max-w-3xl">
                {guide.subtitle}
              </p>
            </div>
          </div>

          {/* Starting Recommendation Notice */}
          <div className="p-3.5 rounded-xl bg-[#00FF66]/5 border border-[#00FF66]/25 text-xs text-zinc-300 flex items-start gap-2.5">
            <Sparkles className="w-4 h-4 text-[#00FF66] shrink-0 mt-0.5" />
            <span>
              <strong className="text-white">Personalized Starting Recommendations:</strong> All sensitivity values and ranges on SensiVerse are hardware-based starting baselines designed for Training Ground fine-tuning—not invented lab test results or guaranteed headshots.
            </span>
          </div>

          {/* Guide Navigation Pills */}
          <nav
            aria-label="Free Fire SEO Guides"
            className="flex flex-wrap items-center gap-2 pt-1"
          >
            {SEO_GUIDE_PAGES.map((item) => {
              const active = item.path === guide.path;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleLinkClick(e, item.path)}
                  aria-current={active ? 'page' : undefined}
                  className={`px-2.5 py-1.5 rounded-lg text-[11px] font-mono-code transition-colors border ${
                    active
                      ? 'bg-[#00FF66] text-black font-bold border-[#00FF66]'
                      : 'bg-black/60 text-zinc-300 border-zinc-800 hover:border-[#00FF66]/40 hover:text-[#00FF66]'
                  }`}
                >
                  {item.navLabel}
                </a>
              );
            })}
          </nav>
        </header>

        {/* Sections */}
        <div className="space-y-8">
          {guide.sections.map((section, idx) => (
            <section key={idx} className="space-y-3">
              <h2 className="text-lg sm:text-xl font-bold font-cyber text-white">
                {section.heading}
              </h2>
              {section.paragraphs.map((p, pIdx) => (
                <p key={pIdx} className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                  {p}
                </p>
              ))}
              {section.bullets && (
                <ul className="space-y-2 pl-4 list-disc text-xs sm:text-sm text-zinc-300 leading-relaxed marker:text-[#00FF66]">
                  {section.bullets.map((b, bIdx) => (
                    <li key={bIdx}>{b}</li>
                  ))}
                </ul>
              )}
              {section.table && (
                <div className="overflow-x-auto rounded-xl border border-zinc-800 bg-black/50 mt-3">
                  <table className="w-full text-left border-collapse text-xs">
                    <caption className="text-left px-4 py-2.5 text-[11px] font-mono-code text-zinc-400 border-b border-zinc-800 bg-zinc-950/80">
                      {section.table.caption}
                    </caption>
                    <thead>
                      <tr className="border-b border-zinc-800 text-[#00FF66] font-mono-code">
                        {section.table.headers.map((h, hIdx) => (
                          <th key={hIdx} className="px-4 py-2.5 whitespace-nowrap font-semibold">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-800/70 text-zinc-300">
                      {section.table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-zinc-900/40">
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-4 py-2.5 whitespace-nowrap ${
                                cIdx === 0 ? 'font-semibold text-white' : 'font-mono-code'
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Related Links */}
        <section className="pt-6 border-t border-zinc-800/80 space-y-4">
          <h2 className="text-base sm:text-lg font-bold font-cyber text-white">
            Related Free Fire Guides &amp; Tools
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {guide.relatedLinks.map((link) => (
              <a
                key={link.path}
                href={link.path}
                onClick={(e) => handleLinkClick(e, link.path)}
                className="group p-4 rounded-xl bg-black/60 border border-zinc-800 hover:border-[#00FF66]/50 transition-colors flex items-start justify-between gap-3"
              >
                <div className="space-y-1">
                  <h3 className="text-xs sm:text-sm font-bold text-white group-hover:text-[#00FF66] transition-colors">
                    {link.label}
                  </h3>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {link.description}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-[#00FF66] shrink-0 mt-0.5 transition-colors" />
              </a>
            ))}
          </div>
        </section>

        {/* Independent Fan-Made Disclaimer */}
        <aside className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-zinc-400 flex items-start gap-2.5">
          <ShieldCheck className="w-4 h-4 text-[#00FF66] shrink-0 mt-0.5" />
          <p>{INDEPENDENT_DISCLAIMER_TEXT}</p>
        </aside>
      </div>
    </article>
  );
};
