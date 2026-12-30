import { Lock } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';

interface ProjectVisualProps {
  project: ProjectItem;
  aspect?: 'card' | 'modal';
}

interface PipelineNode {
  label: string;
  sub: string;
  accent?: boolean;
}

const ARCH_FLOWS: Record<string, { tag: string; nodes: PipelineNode[] }> = {
  'tubemind-ai': {
    tag: 'RAG · TIMESTAMP PIPELINE',
    nodes: [
      { label: 'Transcript', sub: '[MM:SS] chunks' },
      { label: 'FAISS', sub: 'Vector store', accent: true },
      { label: 'Gemini / GPT', sub: 'Study & QA' },
    ],
  },
  'library-ms': {
    tag: 'SPRING MVC · RBAC FLOW',
    nodes: [
      { label: 'Security', sub: 'ADMIN / USER' },
      { label: 'JPA · MySQL', sub: 'Loans & fines', accent: true },
      { label: 'Scheduler', sub: 'Mail · Chat' },
    ],
  },
  'ipl-predictor': {
    tag: 'ML · INFERENCE PIPELINE',
    nodes: [
      { label: 'IPL Data', sub: 'Features' },
      { label: 'Scikit-learn', sub: 'joblib model', accent: true },
      { label: 'Flask API', sub: 'Win % UI' },
    ],
  },
  'mitaoe-agent': {
    tag: 'CAMPUS AI · PRIVATE REPO',
    nodes: [
      { label: 'Query', sub: 'MITAOE docs' },
      { label: 'AI Agent', sub: 'Tool routing', accent: true },
      { label: 'Workflow', sub: 'Student help' },
    ],
  },
};

export default function ProjectVisual({ project, aspect = 'card' }: ProjectVisualProps) {
  const heightClass = aspect === 'modal' ? 'h-56 sm:h-64' : 'h-44 sm:h-48';

  if (project.previewImage) {
    return (
      <div className="overflow-hidden rounded-xl border border-slate-400/16 bg-[#050a14]">
        {/* Minimal dark browser frame header */}
        <div className="flex items-center justify-between border-b border-slate-400/12 bg-[#070d19] px-3 py-1.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-slate-600/80" />
            <span className="h-2 w-2 rounded-full bg-slate-600/80" />
            <span className="h-2 w-2 rounded-full bg-slate-600/80" />
          </div>
          <span className="max-w-[70%] truncate font-mono text-[10px] text-slate-400">
            {project.liveUrl
              ? project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
              : project.repoName}
          </span>
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              project.liveUrl ? 'bg-emerald-400/90' : 'bg-sky-300/75'
            }`}
          />
        </div>

        <div className={`relative ${heightClass} overflow-hidden bg-[#060b14]`}>
          <img
            src={project.previewImage}
            alt={`${project.title} preview`}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.035]"
          />
          {/* Subtle bottom vignette so visual merges into the dark card */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#060b14]/80 to-transparent" />
        </div>
      </div>
    );
  }

  const flow = ARCH_FLOWS[project.id] ?? {
    tag: 'SYSTEM ARCHITECTURE',
    nodes: [
      { label: 'Client', sub: 'UI Layer' },
      { label: 'Core Engine', sub: 'Logic', accent: true },
      { label: 'Storage', sub: 'Data' },
    ],
  };

  return (
    <div className="overflow-hidden rounded-xl border border-slate-400/16 bg-[#050a14]">
      <div className="flex items-center justify-between border-b border-slate-400/12 bg-[#070d19] px-3 py-1.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-slate-600/80" />
          <span className="h-2 w-2 rounded-full bg-slate-600/80" />
          <span className="h-2 w-2 rounded-full bg-slate-600/80" />
        </div>
        <span className="font-mono text-[10px] tracking-wider text-slate-400">{flow.tag}</span>
        {project.visibility === 'private' ? (
          <Lock className="h-2.5 w-2.5 text-slate-500" />
        ) : (
          <span className="h-1.5 w-1.5 rounded-full bg-sky-300/70" />
        )}
      </div>

      <div
        className={`relative ${heightClass} flex items-center justify-center overflow-hidden px-4`}
      >
        {/* Subtle blueprint grid + radial glow */}
        <div className="absolute inset-0 subtle-grid opacity-45" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(56,189,248,0.12)_0%,transparent_68%)] transition-opacity duration-500 group-hover:opacity-100 opacity-70" />

        {/* Clean 3-node architecture schematic */}
        <div className="relative z-10 flex w-full max-w-sm items-center justify-between gap-2">
          {flow.nodes.map((node, i) => (
            <div key={node.label} className="contents">
              <div
                className={`flex-1 rounded-lg border px-2.5 py-3 text-center backdrop-blur-sm transition duration-300 ${
                  node.accent
                    ? 'border-sky-300/35 bg-sky-300/10 shadow-[0_0_24px_-10px_rgba(125,211,252,0.55)] group-hover:border-sky-200/60'
                    : 'border-slate-400/16 bg-slate-900/75 group-hover:border-slate-300/28'
                }`}
              >
                <div
                  className={`font-mono text-[11px] font-medium leading-tight ${
                    node.accent ? 'text-sky-100' : 'text-slate-100'
                  }`}
                >
                  {node.label}
                </div>
                <div className="mt-1 font-mono text-[9.5px] text-slate-400">{node.sub}</div>
              </div>

              {i < flow.nodes.length - 1 && (
                <div className="flex shrink-0 items-center" aria-hidden="true">
                  <span className="h-[1px] w-4 bg-gradient-to-r from-slate-500/60 to-sky-300/70" />
                  <span className="-ml-1 h-1.5 w-1.5 rotate-45 border-r border-t border-sky-300/75" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
