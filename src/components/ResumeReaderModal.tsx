import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Download,
  FileText,
  Maximize2,
  Minimize2,
  Search,
  X,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  DOMAIN_PROFICIENCY,
  EDUCATION,
  EXPERIENCES,
  IDENTITY,
  PROJECTS,
} from '../data/portfolioData';

interface ResumeReaderModalProps {
  open: boolean;
  onClose: () => void;
}

type AlignMode = 'left' | 'centre' | 'right';
type ThemeMode = 'light' | 'dark';
type ViewMode = 'original' | 'reading';
type ZoomMode = 'fit' | '100' | '115' | '85';

function highlightText(text: string, query: string): React.ReactNode {
  const q = query.trim();
  if (!q) return text;
  const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = text.split(new RegExp(`(${escaped})`, 'gi'));
  return parts.map((part, idx) =>
    part.toLowerCase() === q.toLowerCase() ? (
      <mark key={idx} className="bg-[#fde047] text-[#141413] px-0.5 rounded-sm">
        {part}
      </mark>
    ) : (
      part
    )
  );
}

export const ResumeReaderModal: React.FC<ResumeReaderModalProps> = ({ open, onClose }) => {
  const [align, setAlign] = useState<AlignMode>('centre');
  const [quietMode, setQuietMode] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>('light');
  const [viewMode, setViewMode] = useState<ViewMode>('original');
  const [zoom, setZoom] = useState<ZoomMode>('fit');
  const [fullscreen, setFullscreen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activePage, setActivePage] = useState<1 | 2>(1);
  const [pageMenuOpen, setPageMenuOpen] = useState(false);

  const viewportRef = useRef<HTMLDivElement>(null);
  const page1Ref = useRef<HTMLDivElement>(null);
  const page2Ref = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (pageMenuOpen) {
          setPageMenuOpen(false);
        } else if (searchOpen) {
          setSearchOpen(false);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose, pageMenuOpen, searchOpen]);

  useEffect(() => {
    if (searchOpen) {
      const t = window.setTimeout(() => searchInputRef.current?.focus(), 40);
      return () => window.clearTimeout(t);
    }
  }, [searchOpen]);

  const handleViewportScroll = () => {
    const vp = viewportRef.current;
    const p2 = page2Ref.current;
    if (!vp || !p2 || viewMode === 'reading') return;
    const vpRect = vp.getBoundingClientRect();
    const p2Rect = p2.getBoundingClientRect();
    const nextPage: 1 | 2 = p2Rect.top - vpRect.top < vpRect.height * 0.45 ? 2 : 1;
    if (nextPage !== activePage) {
      setActivePage(nextPage);
    }
  };

  const scrollToPage = (target: 1 | 2) => {
    setActivePage(target);
    setPageMenuOpen(false);
    const el = target === 1 ? page1Ref.current : page2Ref.current;
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const zoomScale = useMemo(() => {
    switch (zoom) {
      case '85':
        return 0.85;
      case '100':
        return 1;
      case '115':
        return 1.12;
      case 'fit':
      default:
        return 0.96;
    }
  }, [zoom]);

  const handlePrint = () => {
    window.print();
  };

  if (!open) return null;

  const isDark = theme === 'dark';
  const totalPages = viewMode === 'reading' ? 1 : 2;
  const displayedPage = viewMode === 'reading' ? 1 : activePage;

  const alignClass =
    align === 'left'
      ? 'items-start'
      : align === 'right'
        ? 'items-end'
        : 'items-center';

  const shellBg = isDark
    ? 'bg-[#18181b] text-[#f4f4f5] border-white/10'
    : 'bg-[#f4f4f3] text-[#18181b] border-black/10';

  const cardBg = isDark
    ? 'bg-[#1f1f23] border-white/10'
    : 'bg-white border-[#e4e4e7]';

  const viewportBg = isDark ? 'bg-[#121215]' : 'bg-[#f1f1ef]';

  const paperClass = isDark
    ? 'bg-[#1e1e22] text-[#e4e4e7] border-white/10 shadow-[0_8px_28px_rgba(0,0,0,0.45)]'
    : 'bg-white text-[#18181b] border-black/8 shadow-[0_4px_20px_rgba(0,0,0,0.06)]';

  const mutedText = isDark ? 'text-[#a1a1aa]' : 'text-[#71717a]';
  const subText = isDark ? 'text-[#d4d4d8]' : 'text-[#3f3f46]';
  const dividerBorder = isDark ? 'border-white/10' : 'border-[#e4e4e7]';

  const segWrap = isDark
    ? 'bg-[#27272a] border-white/10'
    : 'bg-[#f4f4f5] border-[#e4e4e7]';

  const segActive = isDark
    ? 'bg-[#f4f4f5] text-[#141413] shadow-xs'
    : 'bg-[#141413] text-white shadow-xs';

  const segIdle = isDark
    ? 'text-[#a1a1aa] hover:text-white'
    : 'text-[#52525b] hover:text-[#141413]';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Resume document reader"
      className="animate-backdrop-fade fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-2 sm:p-4"
      onClick={onClose}
    >
      <div
        className={`animate-modal-pop flex flex-col border rounded-2xl overflow-hidden shadow-2xl transition-all duration-200 ${shellBg} ${
          fullscreen
            ? 'w-full h-full max-w-none max-h-none rounded-none sm:rounded-xl'
            : 'w-full max-w-[1040px] h-[92vh] max-h-[860px]'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top View Bar (matches reference top strip) */}
        {!quietMode ? (
          <div
            className={`px-4 py-2.5 border-b ${dividerBorder} flex flex-wrap items-center justify-between gap-2 text-xs`}
          >
            <span className={`${mutedText} font-medium`}>
              Choose a view, then settle in to read.
            </span>

            <div className="flex flex-wrap items-center gap-2">
              {/* Left / Centre / Right */}
              <div className={`inline-flex items-center p-0.5 rounded-lg border ${segWrap}`}>
                {(['left', 'centre', 'right'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setAlign(mode)}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium capitalize transition-colors cursor-pointer ${
                      align === mode ? segActive : segIdle
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>

              {/* Quiet mode */}
              <button
                type="button"
                onClick={() => setQuietMode(true)}
                className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${segWrap} ${segIdle}`}
              >
                Quiet mode
              </button>

              {/* Light / Dark */}
              <div className={`inline-flex items-center p-0.5 rounded-lg border ${segWrap}`}>
                {(['light', 'dark'] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTheme(t)}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium capitalize transition-colors cursor-pointer ${
                      theme === t ? segActive : segIdle
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className={`px-4 py-1.5 border-b ${dividerBorder} flex justify-end`}>
            <button
              type="button"
              onClick={() => setQuietMode(false)}
              className={`text-[11px] font-medium ${mutedText} hover:underline cursor-pointer`}
            >
              Show view controls
            </button>
          </div>
        )}

        {/* Inner Document Reader Frame */}
        <div className={`flex-1 min-h-0 flex flex-col m-2 sm:m-3 rounded-xl border overflow-hidden ${cardBg}`}>
          {/* Document Toolbar Header */}
          <div
            className={`px-3.5 sm:px-4 py-2.5 border-b ${dividerBorder} flex flex-wrap items-center justify-between gap-3`}
          >
            {/* Document Title */}
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                className={`w-8 h-8 rounded-lg border ${dividerBorder} flex items-center justify-center shrink-0 ${
                  isDark ? 'bg-white/5' : 'bg-[#fafafa]'
                }`}
              >
                <FileText className={`w-4 h-4 ${mutedText}`} aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <div className="text-sm font-semibold truncate">
                  {IDENTITY.name} — Resume
                </div>
                <div className={`text-[11px] ${mutedText}`}>
                  {totalPages} {totalPages === 1 ? 'page' : 'pages'} · PDF document
                </div>
              </div>
            </div>

            {/* Original / Reading Segmented Control + Actions */}
            <div className="flex items-center gap-2 sm:gap-2.5 ml-auto">
              <div className={`inline-flex items-center p-0.5 rounded-xl border ${segWrap}`}>
                {(['original', 'reading'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setViewMode(mode)}
                    className={`px-3 py-1 rounded-lg text-xs font-medium capitalize transition-all cursor-pointer ${
                      viewMode === mode
                        ? isDark
                          ? 'bg-[#3f3f46] text-white shadow-xs'
                          : 'bg-white text-[#141413] shadow-xs'
                        : segIdle
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setSearchOpen((prev) => !prev)}
                aria-label="Search resume"
                className={`p-2 rounded-lg transition-colors cursor-pointer ${
                  searchOpen
                    ? isDark
                      ? 'bg-white/15 text-white'
                      : 'bg-black/8 text-[#141413]'
                    : `${mutedText} hover:bg-black/5`
                }`}
              >
                <Search className="w-4 h-4" aria-hidden="true" />
              </button>

              <div className={`hidden sm:block h-5 w-px ${isDark ? 'bg-white/10' : 'bg-black/10'}`} />

              <select
                aria-label="Zoom level"
                value={zoom}
                onChange={(e) => setZoom(e.target.value as ZoomMode)}
                className={`hidden sm:block px-2.5 py-1.5 rounded-lg border text-xs font-medium cursor-pointer focus:outline-none ${
                  isDark
                    ? 'bg-[#27272a] border-white/10 text-white'
                    : 'bg-white border-[#e4e4e7] text-[#18181b]'
                }`}
              >
                <option value="fit">Fit page</option>
                <option value="85">85%</option>
                <option value="100">100%</option>
                <option value="115">115%</option>
              </select>

              <button
                type="button"
                onClick={handlePrint}
                aria-label="Download or print resume"
                title="Print / Save as PDF"
                className={`p-2 rounded-lg transition-colors cursor-pointer ${mutedText} hover:bg-black/5`}
              >
                <Download className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => setFullscreen((prev) => !prev)}
                aria-label={fullscreen ? 'Exit fullscreen' : 'Fullscreen'}
                className={`hidden sm:inline-flex p-2 rounded-lg transition-colors cursor-pointer ${mutedText} hover:bg-black/5`}
              >
                {fullscreen ? (
                  <Minimize2 className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Maximize2 className="w-4 h-4" aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close resume reader"
                className={`p-2 rounded-lg transition-colors cursor-pointer ${mutedText} hover:bg-black/5`}
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Optional Inline Search Bar */}
          {searchOpen && (
            <div className={`px-4 py-2 border-b ${dividerBorder} flex items-center gap-2`}>
              <Search className={`w-3.5 h-3.5 ${mutedText}`} aria-hidden="true" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search skills, companies, projects..."
                className="flex-1 bg-transparent text-xs sm:text-sm focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className={`text-xs ${mutedText} hover:underline cursor-pointer`}
                >
                  Clear
                </button>
              )}
            </div>
          )}

          {/* Scrollable Document Viewport */}
          <div
            ref={viewportRef}
            onScroll={handleViewportScroll}
            className={`flex-1 min-h-0 overflow-y-auto px-3 sm:px-8 py-6 flex flex-col gap-6 ${viewportBg} ${alignClass}`}
          >
            {viewMode === 'original' ? (
              <>
                {/* PAGE 1 */}
                <div
                  ref={page1Ref}
                  style={{ zoom: zoomScale } as React.CSSProperties}
                  className={`w-full max-w-[680px] border rounded-sm px-7 sm:px-10 py-8 sm:py-10 flex flex-col justify-between min-h-[780px] ${paperClass}`}
                >
                  <div>
                    {/* Resume Header */}
                    <div className={`pb-4 border-b ${dividerBorder}`}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h1 className="text-2xl font-bold tracking-tight">
                          {highlightText(IDENTITY.name, searchQuery)}
                        </h1>
                        <span className={`text-xs font-mono-tech ${mutedText}`}>
                          {IDENTITY.location}
                        </span>
                      </div>
                      <p className={`text-sm font-medium mt-0.5 ${subText}`}>
                        {highlightText(IDENTITY.role, searchQuery)}
                      </p>
                      <div className={`mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[11px] ${mutedText}`}>
                        <span>{IDENTITY.email}</span>
                        <span>·</span>
                        <span>{IDENTITY.phone}</span>
                        <span>·</span>
                        <a
                          href={IDENTITY.github}
                          target="_blank"
                          rel="noreferrer"
                          className="underline hover:opacity-80"
                        >
                          GitHub
                        </a>
                        <span>·</span>
                        <a
                          href={IDENTITY.linkedin}
                          target="_blank"
                          rel="noreferrer"
                          className="underline hover:opacity-80"
                        >
                          LinkedIn
                        </a>
                      </div>
                    </div>

                    {/* Summary */}
                    <section className="mt-5">
                      <h2 className={`text-[10px] font-bold uppercase tracking-[0.16em] ${mutedText}`}>
                        Summary
                      </h2>
                      <p className={`mt-1.5 text-xs leading-relaxed ${subText}`}>
                        {highlightText(IDENTITY.summary, searchQuery)}
                      </p>
                    </section>

                    {/* Experience */}
                    <section className="mt-5">
                      <h2 className={`text-[10px] font-bold uppercase tracking-[0.16em] ${mutedText}`}>
                        Experience
                      </h2>
                      <div className="mt-2.5 space-y-4">
                        {EXPERIENCES.map((exp) => (
                          <div key={exp.id}>
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                              <div className="text-xs font-semibold">
                                {highlightText(exp.role, searchQuery)} ·{' '}
                                <span className={subText}>
                                  {highlightText(exp.company, searchQuery)}
                                </span>
                              </div>
                              <div className={`text-[11px] font-mono-tech ${mutedText}`}>
                                {exp.period}
                              </div>
                            </div>
                            <ul className={`mt-1.5 space-y-1 text-[11.5px] leading-relaxed list-disc pl-4 ${subText}`}>
                              {exp.bullets.map((b, i) => (
                                <li key={i}>{highlightText(b, searchQuery)}</li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </section>

                    {/* Education */}
                    <section className="mt-5">
                      <h2 className={`text-[10px] font-bold uppercase tracking-[0.16em] ${mutedText}`}>
                        Education
                      </h2>
                      <div className="mt-2 space-y-2">
                        {EDUCATION.map((edu) => (
                          <div key={edu.id} className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                            <div>
                              <span className="font-semibold">
                                {highlightText(edu.institution, searchQuery)}
                              </span>
                              <span className={subText}>
                                {' '}
                                — {highlightText(edu.degree, searchQuery)} ({edu.score})
                              </span>
                            </div>
                            <span className={`text-[11px] font-mono-tech ${mutedText}`}>
                              {edu.period}
                            </span>
                          </div>
                        ))}
                      </div>
                    </section>
                  </div>

                  {/* Page 1 Footer */}
                  <div className={`mt-8 pt-3 border-t ${dividerBorder} flex items-center justify-between text-[10px] ${mutedText}`}>
                    <span>{IDENTITY.name} / Curriculum Vitae</span>
                    <span className="font-mono-tech">01 / 02</span>
                  </div>
                </div>

                {/* PAGE 2 */}
                <div
                  ref={page2Ref}
                  style={{ zoom: zoomScale } as React.CSSProperties}
                  className={`w-full max-w-[680px] border rounded-sm px-7 sm:px-10 py-8 sm:py-10 flex flex-col justify-between min-h-[780px] ${paperClass}`}
                >
                  <div>
                    <div className={`pb-3 border-b ${dividerBorder} flex items-center justify-between text-[10px] uppercase tracking-[0.16em] ${mutedText}`}>
                      <span>{IDENTITY.name} — Selected Work & Skills</span>
                      <span>Page 2</span>
                    </div>

                    {/* Projects */}
                    <section className="mt-5">
                      <h2 className={`text-[10px] font-bold uppercase tracking-[0.16em] ${mutedText}`}>
                        Selected Projects
                      </h2>
                      <div className="mt-3 space-y-4">
                        {PROJECTS.map((proj) => (
                          <div key={proj.id}>
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                              <div className="text-xs font-semibold">
                                {highlightText(proj.name, searchQuery)}{' '}
                                <span className={`font-normal ${mutedText}`}>
                                  — {highlightText(proj.category, searchQuery)}
                                </span>
                              </div>
                              <span className={`text-[11px] font-mono-tech ${mutedText}`}>
                                {proj.year}
                              </span>
                            </div>
                            <p className={`mt-1 text-[11.5px] leading-relaxed ${subText}`}>
                              {highlightText(proj.summary, searchQuery)}
                            </p>
                            <div className={`mt-1 text-[10.5px] font-mono-tech ${mutedText}`}>
                              Stack: {highlightText(proj.stack.join(' · '), searchQuery)}
                            </div>
                          </div>
                        ))}
                      </div>
                    </section>

                    {/* Technical Domains */}
                    <section className="mt-6">
                      <h2 className={`text-[10px] font-bold uppercase tracking-[0.16em] ${mutedText}`}>
                        Technical Domains
                      </h2>
                      <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {DOMAIN_PROFICIENCY.map((d) => (
                          <div key={d.label} className={`p-2.5 rounded border ${dividerBorder}`}>
                            <div className="flex items-center justify-between text-xs font-semibold">
                              <span>{highlightText(d.fullLabel, searchQuery)}</span>
                              <span className={`font-mono-tech text-[11px] ${mutedText}`}>
                                {d.score}%
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </section>

                    {/* Certifications */}
                    <section className="mt-6">
                      <h2 className={`text-[10px] font-bold uppercase tracking-[0.16em] ${mutedText}`}>
                        Certifications
                      </h2>
                      <div className="mt-2 space-y-1.5">
                        {CERTIFICATIONS.map((c) => (
                          <div key={c.id} className="flex items-baseline justify-between gap-2 text-xs">
                            <span>
                              <span className="font-semibold">
                                {highlightText(c.title, searchQuery)}
                              </span>{' '}
                              <span className={subText}>· {c.issuer}</span>
                            </span>
                            <span className={`text-[11px] font-mono-tech ${mutedText}`}>
                              {c.date}
                            </span>
                          </div>
                        ))}
                      </div>
                    </section>
                  </div>

                  {/* Page 2 Footer */}
                  <div className={`mt-8 pt-3 border-t ${dividerBorder} flex items-center justify-between text-[10px] ${mutedText}`}>
                    <span>{IDENTITY.name} / Curriculum Vitae</span>
                    <span className="font-mono-tech">02 / 02</span>
                  </div>
                </div>
              </>
            ) : (
              /* READING MODE: Comfortable single-column reflowed view */
              <div
                style={{ zoom: zoomScale } as React.CSSProperties}
                className={`w-full max-w-[700px] border rounded-xl px-7 sm:px-10 py-8 space-y-6 ${paperClass}`}
              >
                <div>
                  <h1 className="text-2xl font-bold">{highlightText(IDENTITY.name, searchQuery)}</h1>
                  <p className={`text-sm mt-1 ${subText}`}>
                    {highlightText(IDENTITY.role, searchQuery)} · {IDENTITY.location}
                  </p>
                  <p className={`text-sm leading-relaxed mt-3 ${subText}`}>
                    {highlightText(IDENTITY.summary, searchQuery)}
                  </p>
                </div>

                <div className={`border-t pt-5 ${dividerBorder}`}>
                  <h2 className="text-xs font-bold uppercase tracking-wider mb-3">Experience</h2>
                  <div className="space-y-4">
                    {EXPERIENCES.map((exp) => (
                      <div key={exp.id}>
                        <div className="text-sm font-semibold">
                          {highlightText(exp.role, searchQuery)} —{' '}
                          {highlightText(exp.company, searchQuery)}
                        </div>
                        <div className={`text-xs ${mutedText}`}>{exp.period}</div>
                        <ul className={`mt-1.5 space-y-1 text-sm list-disc pl-5 ${subText}`}>
                          {exp.bullets.map((b, i) => (
                            <li key={i}>{highlightText(b, searchQuery)}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                <div className={`border-t pt-5 ${dividerBorder}`}>
                  <h2 className="text-xs font-bold uppercase tracking-wider mb-3">Projects</h2>
                  <div className="space-y-3">
                    {PROJECTS.map((proj) => (
                      <div key={proj.id}>
                        <div className="text-sm font-semibold">
                          {highlightText(proj.name, searchQuery)} ({proj.year})
                        </div>
                        <p className={`text-sm ${subText}`}>
                          {highlightText(proj.summary, searchQuery)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Reader Footer Bar */}
          <div
            className={`relative px-4 py-2.5 border-t ${dividerBorder} flex items-center justify-between gap-4`}
          >
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={displayedPage <= 1}
                onClick={() => scrollToPage(1)}
                aria-label="Previous page"
                className={`p-1.5 rounded-lg transition-colors disabled:opacity-35 cursor-pointer ${mutedText} hover:bg-black/5`}
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                disabled={displayedPage >= totalPages}
                onClick={() => scrollToPage(2)}
                aria-label="Next page"
                className={`p-1.5 rounded-lg transition-colors disabled:opacity-35 cursor-pointer ${mutedText} hover:bg-black/5`}
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <span className={`hidden sm:inline text-xs ${mutedText} ml-1`}>Scroll to read</span>
            </div>

            {/* Center Page Pill */}
            <div className="relative">
              {pageMenuOpen && totalPages > 1 && (
                <div
                  className={`absolute bottom-[calc(100%+8px)] left-1/2 -translate-x-1/2 w-56 rounded-xl border p-1.5 shadow-xl z-20 ${cardBg}`}
                >
                  <button
                    type="button"
                    onClick={() => scrollToPage(1)}
                    className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${
                      displayedPage === 1 ? segActive : segIdle
                    }`}
                  >
                    Page 1 · Summary & Experience
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToPage(2)}
                    className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${
                      displayedPage === 2 ? segActive : segIdle
                    }`}
                  >
                    Page 2 · Projects & Skills
                  </button>
                </div>
              )}
              <button
                type="button"
                onClick={() => totalPages > 1 && setPageMenuOpen((prev) => !prev)}
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl border text-xs font-medium cursor-pointer ${dividerBorder} ${
                  isDark ? 'bg-[#27272a] hover:bg-[#3f3f46]' : 'bg-white hover:bg-[#fafafa]'
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#3b82f6]" />
                <span>
                  Page {displayedPage} of {totalPages}
                </span>
                {totalPages > 1 && <ChevronUp className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />}
              </button>
            </div>

            <div className="w-16 hidden sm:block" />
          </div>
        </div>
      </div>
    </div>
  );
};
