import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, FolderGit2, Github, Lock, Maximize2 } from 'lucide-react';
import SpotlightCard from './SpotlightCard';
import ProjectVisual from './ProjectVisual';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  SECONDARY_REPOS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolio';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export default function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const filtered =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((item) => item.category === activeCategory);

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-sky-300/90">
              02 / Selected Work
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Projects &amp; Live Systems
            </h2>
            <p className="mt-3 max-w-2xl text-sm sm:text-base text-slate-400">
              A curated set of production RAG platforms, AWS serverless infrastructure, full-stack
              Java applications, and ML tools — sourced directly from my GitHub. Click any card for
              architecture notes and highlights.
            </p>
          </div>

          {/* Sliding filter pills */}
          <div className="flex flex-wrap gap-1.5 rounded-full border border-slate-400/14 bg-[#070c17]/75 p-1.5 backdrop-blur-md">
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                    isActive ? 'text-[#04070d]' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeProjectFilter"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-0 rounded-full bg-sky-200 shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured project cards with visual previews + cursor spotlight */}
        <motion.div layout className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <SpotlightCard
                  tilt
                  onClick={() => onSelectProject(project)}
                  className="group glass-panel glass-panel-hover h-full cursor-pointer rounded-2xl p-4 sm:p-5"
                >
                  <div>
                    <ProjectVisual project={project} aspect="card" />

                    <div className="mt-5 flex items-center justify-between gap-3 px-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-medium text-sky-300">
                          {project.index}
                        </span>
                        <span className="rounded-full border border-slate-400/15 bg-slate-800/60 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-300">
                          {project.category}
                        </span>
                        {project.liveUrl && (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/22 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                            Live
                          </span>
                        )}
                        {project.visibility === 'private' && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-slate-400/18 bg-slate-400/8 px-2.5 py-0.5 font-mono text-[10px] text-slate-300">
                            <Lock className="h-2.5 w-2.5" />
                            Private
                          </span>
                        )}
                      </div>

                      <Maximize2 className="h-4 w-4 text-slate-500 transition group-hover:text-sky-300" />
                    </div>

                    <div className="mt-3 px-1">
                      <h3 className="text-xl font-semibold tracking-tight text-white transition group-hover:text-sky-100">
                        {project.title}
                      </h3>
                      <p className="mt-1 font-mono text-[11px] text-slate-400">
                        {project.subtitle}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-slate-300/90">
                        {project.summary}
                      </p>

                      {project.metrics && project.metrics.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {project.metrics.map((metric) => (
                            <div
                              key={metric.label}
                              className="inline-flex items-baseline gap-1.5 rounded-lg border border-sky-300/18 bg-sky-300/[0.06] px-2.5 py-1"
                            >
                              <span className="font-mono text-[11px] font-semibold text-sky-200">
                                {metric.value}
                              </span>
                              <span className="font-mono text-[9.5px] uppercase tracking-wider text-slate-400">
                                {metric.label}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="mt-5 px-1">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 5).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-slate-400/12 bg-slate-900/70 px-2 py-0.5 font-mono text-[11px] text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.stack.length > 5 && (
                        <span className="rounded-md border border-slate-400/10 px-2 py-0.5 font-mono text-[11px] text-slate-400">
                          +{project.stack.length - 5}
                        </span>
                      )}
                    </div>

                    <div
                      className="mt-4 flex flex-wrap items-center gap-3 border-t border-slate-400/12 pt-3.5"
                      onClick={(event) => event.stopPropagation()}
                    >
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-200 transition hover:text-white"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 transition hover:text-white"
                        >
                          <Github className="h-3.5 w-3.5 text-slate-400" />
                          <span>GitHub</span>
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="ml-auto font-mono text-[11px] text-slate-400 transition hover:text-sky-200"
                      >
                        Details →
                      </button>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Secondary repos strip */}
        <div className="mt-16">
          <div className="flex items-center gap-2.5 text-slate-300">
            <FolderGit2 className="h-4 w-4 text-sky-300/90" />
            <h3 className="font-mono text-xs uppercase tracking-[0.2em]">
              More From GitHub
            </h3>
          </div>

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SECONDARY_REPOS.map((repo) => (
              <a
                key={repo.name}
                href={repo.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="group glass-panel glass-panel-hover flex flex-col justify-between rounded-xl p-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-slate-100 transition group-hover:text-sky-200">
                      {repo.name}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-slate-500 transition group-hover:text-sky-300" />
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    {repo.description}
                  </p>
                </div>
                <span className="mt-4 font-mono text-[10px] uppercase tracking-wider text-sky-300/80">
                  {repo.language}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
