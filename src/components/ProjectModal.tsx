import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Github, Lock, X } from 'lucide-react';
import ProjectVisual from './ProjectVisual';
import type { ProjectItem } from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#02040a]/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-300/18 bg-[#080f1c] p-6 sm:p-8 shadow-[0_32px_90px_-24px_rgba(0,0,0,0.95)]"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-xs text-sky-300">{project.index}</span>
                  <span className="h-1 w-1 rounded-full bg-slate-600" />
                  <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    {project.category} · {project.year}
                  </span>
                  {project.liveUrl && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      Live
                    </span>
                  )}
                  {project.visibility === 'private' && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-slate-400/20 bg-slate-400/10 px-2.5 py-0.5 font-mono text-[10px] text-slate-300">
                      <Lock className="h-2.5 w-2.5" />
                      Private Repo
                    </span>
                  )}
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-2.5 text-2xl sm:text-3xl font-bold tracking-tight text-white"
                >
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-sky-200/85">{project.subtitle}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="shrink-0 rounded-lg border border-slate-400/15 bg-slate-900/70 p-2 text-slate-400 transition hover:border-slate-300/30 hover:text-white"
                aria-label="Close project details"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5">
              <ProjectVisual project={project} aspect="modal" />
            </div>

            <p className="mt-5 text-sm sm:text-[15px] leading-relaxed text-slate-300">
              {project.summary}
            </p>

            {project.metrics && project.metrics.length > 0 && (
              <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {project.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-sky-300/18 bg-sky-300/[0.06] px-3.5 py-2.5"
                  >
                    <div className="font-mono text-sm font-semibold text-sky-200">
                      {metric.value}
                    </div>
                    <div className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-6 rounded-xl border border-slate-400/12 bg-slate-900/55 p-4">
              <h4 className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                Architecture Note
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-200/90">
                {project.architectureNote}
              </p>
            </div>

            <div className="mt-6">
              <h4 className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                Key Highlights
              </h4>
              <ul className="mt-3 space-y-2.5">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-300/90" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <h4 className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                Tech Stack
              </h4>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-slate-400/16 bg-slate-800/60 px-2.5 py-1 font-mono text-[11px] text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-400/12 pt-5">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-sky-200 px-5 py-2.5 text-sm font-semibold text-[#04070d] transition hover:bg-white"
                >
                  <span>Open Live App</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-400/22 bg-slate-900/75 px-5 py-2.5 text-sm font-medium text-slate-100 transition hover:border-sky-300/45 hover:text-white"
                >
                  <Github className="h-4 w-4 text-sky-300" />
                  <span>Source Code</span>
                </a>
              )}
              {project.secondaryUrl && (
                <a
                  href={project.secondaryUrl.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-400/16 px-4 py-2.5 font-mono text-xs text-slate-300 transition hover:border-sky-300/40 hover:text-white"
                >
                  <span>{project.secondaryUrl.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              {!project.liveUrl && !project.githubUrl && (
                <a
                  href="#contact"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 rounded-full bg-sky-200 px-5 py-2.5 text-sm font-semibold text-[#04070d] transition hover:bg-white"
                >
                  <span>Request Walkthrough</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
