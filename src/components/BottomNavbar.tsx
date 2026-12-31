import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Compass,
  FolderKanban,
  Globe,
  Search,
  Sparkles,
  User,
  X,
  ArrowUpRight,
  BookOpen,
} from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';

export interface SpreadOption {
  id: number;
  label: string;
}

interface BottomNavbarProps {
  currentPage: number;
  spreads: readonly SpreadOption[];
  onNavigate: (page: number) => void;
  onSelectProject: (project: ProjectItem) => void;
}

const PRIMARY_TABS = [
  { label: 'Profile', page: 1, icon: User },
  { label: 'Journey', page: 2, icon: Compass },
  { label: 'Projects', page: 3, icon: FolderKanban },
  { label: 'Skills', page: 4, icon: Sparkles },
  { label: 'Live', page: 5, icon: Globe },
] as const;

export const BottomNavbar: React.FC<BottomNavbarProps> = ({
  currentPage,
  spreads,
  onNavigate,
  onSelectProject,
}) => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!searchOpen) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('mousedown', onPointerDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('mousedown', onPointerDown);
    };
  }, [searchOpen]);

  const normalizedQuery = query.trim().toLowerCase();

  const filteredSpreads = useMemo(() => {
    if (!normalizedQuery) return spreads;
    return spreads.filter((s) => s.label.toLowerCase().includes(normalizedQuery));
  }, [spreads, normalizedQuery]);

  const filteredProjects = useMemo(() => {
    if (!normalizedQuery) return PROJECTS.slice(0, 4);
    return PROJECTS.filter(
      (p) =>
        p.name.toLowerCase().includes(normalizedQuery) ||
        p.tagline.toLowerCase().includes(normalizedQuery) ||
        p.category.toLowerCase().includes(normalizedQuery) ||
        p.stack.some((tech) => tech.toLowerCase().includes(normalizedQuery))
    );
  }, [normalizedQuery]);

  return (
    <div ref={containerRef} className="relative flex items-center justify-center">
      {/* Quick-Jump & Search Popover triggered by the detached circular button */}
      {searchOpen && (
        <div
          role="dialog"
          aria-label="Quick jump and search"
          className="animate-modal-pop absolute bottom-[calc(100%+12px)] right-0 w-[min(92vw,340px)] rounded-3xl p-3.5 border border-white/60 backdrop-blur-2xl backdrop-saturate-150 z-50"
          style={{
            background:
              'linear-gradient(145deg, rgba(255,255,255,0.82) 0%, rgba(238,238,235,0.72) 55%, rgba(255,255,255,0.86) 100%)',
            boxShadow:
              'inset 0 1.5px 1px rgba(255,255,255,0.9), 0 22px 44px -12px rgba(4,16,10,0.55)',
          }}
        >
          <div className="flex items-center gap-2 px-3 py-2 rounded-full bg-white/75 border border-black/10 shadow-inner">
            <Search className="w-4 h-4 text-[#141413]/70 shrink-0" aria-hidden="true" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Jump to page or search projects..."
              className="w-full bg-transparent text-xs sm:text-sm text-[#141413] placeholder:text-[#141413]/45 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="p-0.5 rounded-full hover:bg-black/10 text-[#141413]/60 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="mt-3 max-h-64 overflow-y-auto space-y-3 pr-0.5">
            {filteredSpreads.length > 0 && (
              <div>
                <div className="px-2 pb-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#141413]/50">
                  Passport Chapters
                </div>
                <div className="grid grid-cols-2 gap-1">
                  {filteredSpreads.map((s) => {
                    const isCurrent = s.id === currentPage;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => {
                          onNavigate(s.id);
                          setSearchOpen(false);
                        }}
                        className={`flex items-center justify-between px-2.5 py-1.5 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                          isCurrent
                            ? 'bg-[#141413] text-white'
                            : 'text-[#141413] hover:bg-white/75'
                        }`}
                      >
                        <span className="flex items-center gap-1.5 truncate">
                          <BookOpen className="w-3 h-3 opacity-70 shrink-0" aria-hidden="true" />
                          <span className="truncate">{s.label}</span>
                        </span>
                        <span className="font-mono-tech text-[10px] opacity-60">{s.id + 1}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {filteredProjects.length > 0 && (
              <div>
                <div className="px-2 pb-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#141413]/50">
                  Projects
                </div>
                <div className="space-y-1">
                  {filteredProjects.map((project) => (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => {
                        onNavigate(3);
                        onSelectProject(project);
                        setSearchOpen(false);
                      }}
                      className="w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl text-left hover:bg-white/75 transition-colors cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-[#141413] truncate">
                          {project.name}
                        </div>
                        <div className="text-[10px] text-[#141413]/60 truncate">
                          {project.category} · {project.year}
                        </div>
                      </div>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#141413]/55 shrink-0" aria-hidden="true" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {filteredSpreads.length === 0 && filteredProjects.length === 0 && (
              <div className="py-4 text-center text-xs text-[#141413]/60">
                No matching chapters or projects.
              </div>
            )}
          </div>
        </div>
      )}

      {/* Liquid Glass Floating Bottom Navbar */}
      <nav aria-label="Bottom navigation" className="flex items-center gap-2.5 sm:gap-3">
        {/* Main Frosted Glass Pill */}
        <div
          className="flex items-center gap-0.5 sm:gap-1 p-1.5 rounded-full border border-white/60 backdrop-blur-xl backdrop-saturate-150"
          style={{
            background:
              'linear-gradient(135deg, rgba(255,255,255,0.52) 0%, rgba(226,225,220,0.36) 52%, rgba(255,255,255,0.62) 100%)',
            boxShadow:
              'inset 0 1.5px 1px rgba(255,255,255,0.82), inset 0 -1px 2px rgba(0,0,0,0.08), 0 16px 32px -10px rgba(4,16,10,0.52)',
          }}
        >
          {PRIMARY_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = currentPage === tab.page;
            return (
              <button
                key={tab.label}
                type="button"
                onClick={() => onNavigate(tab.page)}
                aria-current={active ? 'page' : undefined}
                className={`relative flex flex-col items-center justify-center px-3 sm:px-4.5 py-1.5 sm:py-2 rounded-full transition-all duration-200 cursor-pointer select-none ${
                  active
                    ? 'bg-[#f2f0ec]/90 text-[#141413] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_2px_8px_rgba(0,0,0,0.08)]'
                    : 'text-[#141413]/85 hover:text-[#141413] hover:bg-white/25 active:scale-95'
                }`}
              >
                <Icon className="w-[18px] h-[18px]" strokeWidth={2.2} aria-hidden="true" />
                <span className="mt-0.5 text-[10.5px] sm:text-[11px] font-semibold tracking-tight leading-none">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Detached Circular Frosted Glass Search / Quick-Jump Button */}
        <button
          type="button"
          onClick={() => setSearchOpen((prev) => !prev)}
          aria-label={searchOpen ? 'Close quick search' : 'Open quick search'}
          aria-expanded={searchOpen}
          className={`w-[54px] h-[54px] sm:w-[58px] sm:h-[58px] rounded-full border border-white/60 backdrop-blur-xl backdrop-saturate-150 flex items-center justify-center transition-all duration-200 cursor-pointer active:scale-95 ${
            searchOpen ? 'ring-2 ring-white/80 scale-[1.03]' : 'hover:scale-[1.04]'
          }`}
          style={{
            background: searchOpen
              ? 'linear-gradient(135deg, rgba(255,255,255,0.88) 0%, rgba(236,242,244,0.78) 100%)'
              : 'linear-gradient(135deg, rgba(255,255,255,0.56) 0%, rgba(220,235,238,0.42) 55%, rgba(255,255,255,0.68) 100%)',
            boxShadow:
              'inset 0 1.5px 1px rgba(255,255,255,0.85), inset 0 -1px 2px rgba(0,0,0,0.08), 0 16px 32px -10px rgba(4,16,10,0.52)',
          }}
        >
          {searchOpen ? (
            <X className="w-5 h-5 text-[#141413]" strokeWidth={2.25} aria-hidden="true" />
          ) : (
            <Search className="w-5 h-5 text-[#141413]" strokeWidth={2.25} aria-hidden="true" />
          )}
        </button>
      </nav>
    </div>
  );
};
