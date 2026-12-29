import React, { useEffect } from 'react';
import { ExternalLink, Github, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-backdrop-fade"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg paper-cream rounded-xl border border-black/15 shadow-2xl p-6 sm:p-7 text-[#1c1b18] relative animate-modal-pop"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Row */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="font-mono-tech text-[10px] tracking-[0.16em] text-[#5c554b] uppercase">
              {project.stampCode} · {project.category} · {project.year}
            </div>
            <h3
              id="project-modal-title"
              className="font-display text-3xl sm:text-4xl font-extrabold text-[#1c1b18] uppercase tracking-tight mt-1"
            >
              {project.name}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="w-10 h-10 rounded-lg flex items-center justify-center bg-black/5 hover:bg-black/10 text-[#1c1b18] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <p className="font-editorial text-base text-[#36322b] mt-2 leading-relaxed">
          {project.tagline}
        </p>

        {/* Clean Unboxed Stack Metadata */}
        <div className="mt-4 pt-3 border-t border-black/10 font-mono-tech text-[11px] text-[#2c4099] font-medium">
          {project.stack.join(' · ')}
        </div>

        <p className="mt-4 text-sm text-[#2b2822] leading-relaxed">{project.summary}</p>

        <div className="mt-4 space-y-2">
          <div className="font-mono-tech text-[10px] tracking-[0.14em] text-[#5c554b] uppercase">
            ARCHITECTURE &amp; OUTCOMES
          </div>
          <ul className="space-y-1.5 text-xs sm:text-sm text-[#24221d] list-disc list-inside">
            {project.highlights.map((h, i) => (
              <li key={i} className="leading-relaxed">
                {h}
              </li>
            ))}
          </ul>
        </div>

        {/* Actions */}
        <div className="mt-6 pt-4 border-t border-black/10 flex flex-wrap items-center gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-[#1c1b18] hover:bg-[#2c4099] text-white px-4 py-2.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <span>Open Live Deployment</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-black/5 hover:bg-black/10 text-[#1c1b18] px-4 py-2.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <Github className="w-3.5 h-3.5" aria-hidden="true" />
              <span>View GitHub Repo</span>
            </a>
          )}
          {!project.liveUrl && !project.repoUrl && (
            <span className="font-mono-tech text-xs text-[#5c554b]">
              Private repository · Architecture walkthrough available on request.
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
