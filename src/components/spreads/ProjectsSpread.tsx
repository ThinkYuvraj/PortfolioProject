import React, { useState } from 'react';
import { ArrowUpRight, FolderGit2 } from 'lucide-react';
import { PROJECTS, ProjectItem, SECONDARY_REPOS } from '../../data/portfolioData';
import { PostageStampFrame } from '../PassportArt';

interface ProjectsSpreadProps {
  onSelectProject: (project: ProjectItem) => void;
}

export const ProjectsSpread: React.FC<ProjectsSpreadProps> = ({ onSelectProject }) => {
  const [filter, setFilter] = useState<'flagship' | 'more'>('flagship');

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 w-full lg:h-full rounded-xl overflow-hidden bg-[#f3eee4]">
      {/* LEFT PAGE: Mustard Gold Showcase Header */}
      <div className="paper-gold spine-left p-5 sm:p-7 flex flex-col justify-between min-h-[480px] lg:min-h-0 lg:h-full text-[#1c1a15] relative">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="bg-[#1b1a17] text-[#ebb939] font-mono-tech text-[9px] px-2 py-0.5 rounded-xs tracking-widest">
              № 03
            </span>
            <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#1b1a17] uppercase font-medium">
              SHIPPED SYSTEMS
            </span>
          </div>

          <div className="mt-4 font-display text-[104px] sm:text-[130px] font-extrabold leading-[0.82] tracking-tighter text-[#1b1a17] tabular-nums">
            06
          </div>

          <p className="font-editorial text-lg sm:text-xl text-[#1c1a15] mt-2.5 leading-snug max-w-[26ch]">
            flagship full-stack builds—from real-time team boards to multimodal AI.
          </p>

          {/* Minimal architectural stack graphic */}
          <div className="mt-5 pt-2 border-b border-[#1b1a17]/60 pb-1 flex items-end gap-[3px] h-12 max-w-[270px]">
            {Array.from({ length: 18 }).map((_, i) => (
              <div
                key={i}
                className={`w-2.5 bg-[#1b1a17] rounded-t-[1px] ${
                  i === 17 ? 'ml-1.5 -rotate-12 origin-bottom' : ''
                }`}
                style={{ height: `${28 + ((i * 7) % 14)}px` }}
              />
            ))}
          </div>
        </div>

        <div className="mt-5 flex items-end justify-between gap-4">
          <div>
            <div className="font-display text-3xl sm:text-4xl font-extrabold text-[#1b1a17] leading-none tabular-nums">
              35+
            </div>
            <div className="font-editorial text-xs sm:text-sm text-[#2a2315] mt-1">
              total repositories on GitHub
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center gap-1 p-1 bg-[#1b1a17]/10 rounded-lg">
            <button
              type="button"
              onClick={() => setFilter('flagship')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === 'flagship'
                  ? 'bg-[#1b1a17] text-[#ebb939]'
                  : 'text-[#1b1a17] hover:bg-black/5'
              }`}
            >
              Flagship (6)
            </button>
            <button
              type="button"
              onClick={() => setFilter('more')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === 'more'
                  ? 'bg-[#1b1a17] text-[#ebb939]'
                  : 'text-[#1b1a17] hover:bg-black/5'
              }`}
            >
              More Repos
            </button>
          </div>
        </div>
      </div>

      {/* RIGHT PAGE: Perforated Postage Stamp Project Catalog */}
      <div className="paper-cream spine-right p-5 sm:p-7 flex flex-col justify-between min-h-[480px] lg:min-h-0 lg:h-full relative">
        <div
          aria-hidden="true"
          className="hidden sm:block absolute right-2 top-8 font-mono-tech text-[10px] tracking-[0.35em] text-black/25 uppercase"
          style={{ writingMode: 'vertical-rl' }}
        >
          CASE STUDIES
        </div>

        <div>
          <h3 className="font-editorial text-2xl sm:text-[26px] font-normal text-[#1c1b18] leading-tight">
            {filter === 'flagship' ? 'Production systems shipped.' : 'Additional engineering builds.'}
          </h3>
          <div className="font-mono-tech text-[9px] tracking-[0.16em] text-[#6a6358] uppercase mt-1">
            {filter === 'flagship'
              ? 'CLICK ANY STAMP TO INSPECT ARCHITECTURE & LIVE LINKS'
              : 'SYSTEMS, EXTENSIONS & CASE STUDIES'}
          </div>

          {filter === 'flagship' ? (
            <div className="mt-3 space-y-2 pr-0 sm:pr-5">
              {PROJECTS.map((project, idx) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="w-full group flex items-center gap-3 text-left p-0.5 -mx-0.5 rounded-lg hover:bg-black/[0.04] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2c4099]"
                >
                  {/* Classic Scalloped Cream Postage Stamp */}
                  <PostageStampFrame
                    className="w-[48px] h-[56px] shrink-0 stamp-spring group-hover:scale-105 group-hover:-rotate-2"
                    innerClassName="p-0.5 bg-[#f8f3e7]"
                  >
                    <div className="flex items-center justify-between font-mono-tech text-[5px] text-[#1f1d18]/75 leading-none px-0.5">
                      <span>0{idx + 1}</span>
                      <span>26</span>
                    </div>
                    <div
                      className="w-full flex-1 my-0.5 flex items-center justify-center px-0.5"
                      style={{ backgroundColor: project.stampAccent }}
                    >
                      <span className="font-display text-[7.5px] font-extrabold text-white tracking-wide text-center leading-none uppercase">
                        {project.shortTitle}
                      </span>
                    </div>
                    <div className="font-mono-tech text-[5px] text-[#1f1d18]/75 text-center leading-none truncate">
                      {project.category}
                    </div>
                  </PostageStampFrame>

                  {/* Title + Mustard Progress Bar */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[13px] font-bold text-[#1c1b18] group-hover:text-[#2c4099] transition-colors truncate">
                        {project.name}
                      </span>
                      <ArrowUpRight
                        className="w-3.5 h-3.5 text-[#5e584e] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0"
                        aria-hidden="true"
                      />
                    </div>
                    <div className="text-[10.5px] text-[#5c554b] truncate">
                      {project.stack.slice(0, 4).join(' · ')}
                    </div>
                    <div className="mt-1 h-1.5 w-full bg-[#e4ded1] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#ebb939] rounded-full"
                        style={{ width: `${Math.round(project.progressRatio * 100)}%` }}
                      />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="mt-4 space-y-2.5 pr-0 sm:pr-5">
              {SECONDARY_REPOS.map((repo) => (
                <div
                  key={repo.name}
                  className="border-b border-black/10 pb-2.5 last:border-b-0 flex items-start justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 text-sm font-bold text-[#1c1b18]">
                      <FolderGit2 className="w-3.5 h-3.5 text-[#b38211] shrink-0" aria-hidden="true" />
                      <span className="truncate">{repo.name}</span>
                    </div>
                    <div className="font-mono-tech text-[10px] text-[#6d665b] mt-0.5">
                      {repo.stack}
                    </div>
                    <p className="text-xs text-[#3b3730] mt-1 leading-relaxed">{repo.note}</p>
                  </div>
                  {repo.url && (
                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-semibold text-[#2c4099] hover:underline whitespace-nowrap shrink-0 mt-0.5"
                    >
                      GitHub →
                    </a>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Die-cut sticker badge bottom right */}
        <div className="hidden sm:flex justify-end mt-2">
          <div
            className="bg-white border border-black/15 shadow-sm px-2.5 py-1 rounded-md text-center"
            style={{ transform: 'rotate(-4deg)' }}
          >
            <div className="font-mono-tech text-[6.5px] text-[#6d665b] tracking-widest uppercase">
              GITHUB /THINKYUVRAJ
            </div>
            <div className="font-display text-xs font-extrabold text-[#2c4099] leading-tight">
              35 REPOSITORIES
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
