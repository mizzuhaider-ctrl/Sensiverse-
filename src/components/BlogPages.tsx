import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  ChevronRight,
  Clock,
  FileText,
  ShieldCheck,
  User,
} from 'lucide-react';
import {
  BLOG_ARTICLES,
  BlogArticleData,
  INDEPENDENT_DISCLAIMER_TEXT,
  SEO_GUIDE_PAGES,
} from '../data/seoContent';
import { playCyberClick } from '../utils/sound';

interface BlogHubPageProps {
  onNavigate: (path: string, hash?: string) => void;
}

export const BlogHubPage: React.FC<BlogHubPageProps> = ({ onNavigate }) => {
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
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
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
          Blog
        </span>
      </nav>

      <div className="bg-[#08100b]/95 border border-zinc-800 rounded-2xl p-5 sm:p-8 shadow-xl space-y-7">
        <header className="border-b border-zinc-800/80 pb-6 space-y-3">
          <span className="text-[10px] font-mono-code uppercase tracking-widest text-[#00FF66] block">
            FREE FIRE &amp; MAX EDITORIAL BLOG
          </span>
          <h1 className="text-2xl sm:text-3xl font-black font-cyber text-white tracking-tight">
            SensiVerse Blog: Sensitivity, Headshot &amp; DPI Guides
          </h1>
          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed max-w-3xl">
            Original, fair-play articles covering Free Fire sensitivity settings, manual drag headshot tutorials, device-specific calibration, game update explanations, and Android DPI vs iOS scaling education.
          </p>
        </header>

        <section aria-label="Published Articles" className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {BLOG_ARTICLES.map((article) => (
            <article
              key={article.slug}
              className="group p-5 rounded-xl bg-black/60 border border-zinc-800 hover:border-[#00FF66]/50 transition-colors flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono-code">
                  <span className="px-2 py-0.5 rounded bg-[#00FF66]/10 border border-[#00FF66]/30 text-[#00FF66] uppercase tracking-wider">
                    {article.category}
                  </span>
                  <span className="text-zinc-500 inline-flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {article.readTime}
                  </span>
                </div>
                <h2 className="text-base sm:text-lg font-bold font-cyber text-white group-hover:text-[#00FF66] transition-colors">
                  <a
                    href={article.path}
                    onClick={(e) => handleLinkClick(e, article.path)}
                  >
                    {article.h1}
                  </a>
                </h2>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  {article.excerpt}
                </p>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-zinc-800/70 text-[11px] font-mono-code">
                <time dateTime={article.publishedDate} className="text-zinc-500">
                  Published {article.displayPublished}
                </time>
                <a
                  href={article.path}
                  onClick={(e) => handleLinkClick(e, article.path)}
                  className="inline-flex items-center gap-1 text-[#00FF66] font-semibold hover:underline"
                >
                  <span>Read Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          ))}
        </section>

        <section className="pt-6 border-t border-zinc-800/80 space-y-3">
          <h2 className="text-base sm:text-lg font-bold font-cyber text-white">
            Core Free Fire SEO Guides
          </h2>
          <div className="flex flex-wrap gap-2">
            {SEO_GUIDE_PAGES.map((guide) => (
              <a
                key={guide.path}
                href={guide.path}
                onClick={(e) => handleLinkClick(e, guide.path)}
                className="px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-[#00FF66]/40 text-xs font-mono-code text-zinc-200 hover:text-[#00FF66] transition-colors"
              >
                {guide.navLabel}
              </a>
            ))}
          </div>
        </section>

        <aside className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-zinc-400 flex items-start gap-2.5">
          <ShieldCheck className="w-4 h-4 text-[#00FF66] shrink-0 mt-0.5" />
          <p>{INDEPENDENT_DISCLAIMER_TEXT}</p>
        </aside>
      </div>
    </div>
  );
};

interface BlogArticlePageProps {
  article: BlogArticleData;
  onNavigate: (path: string, hash?: string) => void;
}

export const BlogArticlePage: React.FC<BlogArticlePageProps> = ({ article, onNavigate }) => {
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
    <article className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs font-mono-code text-zinc-400">
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="hover:text-[#00FF66] transition-colors"
        >
          Home
        </a>
        <ChevronRight className="w-3.5 h-3.5 text-zinc-600" aria-hidden="true" />
        <a
          href="/blog"
          onClick={(e) => handleLinkClick(e, '/blog')}
          className="hover:text-[#00FF66] transition-colors"
        >
          Blog
        </a>
        <ChevronRight className="w-3.5 h-3.5 text-zinc-600" aria-hidden="true" />
        <span className="text-zinc-200 truncate max-w-[260px]" aria-current="page">
          {article.category}
        </span>
      </nav>

      <div className="bg-[#08100b]/95 border border-zinc-800 rounded-2xl p-5 sm:p-8 shadow-xl space-y-7">
        <header className="border-b border-zinc-800/80 pb-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <a
              href="/blog"
              onClick={(e) => handleLinkClick(e, '/blog')}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-[#00FF66]/50 text-xs font-mono-code text-zinc-200 hover:text-[#00FF66] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#00FF66]" />
              <span>All Blog Guides</span>
            </a>

            <span className="text-[10px] font-mono-code uppercase tracking-wider px-2.5 py-1 rounded bg-[#00FF66]/10 border border-[#00FF66]/30 text-[#00FF66]">
              {article.category}
            </span>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#00FF66]/10 border border-[#00FF66]/30 flex items-center justify-center text-[#00FF66] shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-black font-cyber text-white tracking-tight">
              {article.h1}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] font-mono-code text-zinc-400">
            <span className="inline-flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-[#00FF66]" />
              {article.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#00FF66]" />
              Published: <time dateTime={article.publishedDate}>{article.displayPublished}</time>
            </span>
            <span className="inline-flex items-center gap-1.5 text-zinc-300">
              Updated: <time dateTime={article.updatedDate}>{article.displayUpdated}</time>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#00FF66]" />
              {article.readTime}
            </span>
          </div>
        </header>

        <div className="space-y-7">
          {article.sections.map((section, idx) => (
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
            </section>
          ))}
        </div>

        <section className="pt-6 border-t border-zinc-800/80 space-y-4">
          <h2 className="text-base sm:text-lg font-bold font-cyber text-white">
            Continue Reading
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {article.relatedLinks.map((link) => (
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

        <aside className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-zinc-400 flex items-start gap-2.5">
          <ShieldCheck className="w-4 h-4 text-[#00FF66] shrink-0 mt-0.5" />
          <p>{INDEPENDENT_DISCLAIMER_TEXT}</p>
        </aside>
      </div>
    </article>
  );
};
