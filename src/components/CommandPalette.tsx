import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Code2,
  Compass,
  Copy,
  FileText,
  FolderGit2,
  Github,
  Linkedin,
  Mail,
  Phone,
  Search,
} from 'lucide-react';
import { PROFILE, PROJECTS, type ProjectItem } from '../data/portfolio';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onOpenResume: () => void;
}

interface ActionItem {
  id: string;
  group: string;
  label: string;
  hint: string;
  icon: typeof Compass;
  run: () => void;
}

export default function CommandPalette({
  open,
  onClose,
  onSelectProject,
  onOpenResume,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [copiedNotice, setCopiedNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!open) {
      setQuery('');
      setCopiedNotice(null);
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const copyValue = (text: string, label: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedNotice(`Copied ${label}`);
    window.setTimeout(() => {
      setCopiedNotice(null);
      onClose();
    }, 650);
  };

  const actions = useMemo<ActionItem[]>(() => {
    const jump = (id: string) => {
      onClose();
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    const nav: ActionItem[] = [
      { id: 'nav-about', group: 'Navigate', label: 'About Me', hint: 'Section', icon: Compass, run: () => jump('about') },
      { id: 'nav-projects', group: 'Navigate', label: 'Projects & Live Systems', hint: 'Section', icon: FolderGit2, run: () => jump('projects') },
      { id: 'nav-activity', group: 'Navigate', label: 'GitHub & LeetCode Activity', hint: 'Section', icon: Code2, run: () => jump('activity') },
      { id: 'nav-stack', group: 'Navigate', label: 'Technical Stack', hint: 'Section', icon: Code2, run: () => jump('stack') },
      { id: 'nav-journey', group: 'Navigate', label: 'Education, Achievements & Certs', hint: 'Section', icon: Compass, run: () => jump('journey') },
      { id: 'nav-contact', group: 'Navigate', label: 'Contact', hint: 'Section', icon: Mail, run: () => jump('contact') },
    ];

    const quick: ActionItem[] = [
      {
        id: 'act-resume',
        group: 'Quick Actions',
        label: 'Preview Resume PDF',
        hint: '1 Page A4',
        icon: FileText,
        run: () => {
          onClose();
          onOpenResume();
        },
      },
      {
        id: 'act-copy-personal',
        group: 'Quick Actions',
        label: `Copy Personal Email (${PROFILE.personalEmail})`,
        hint: 'Copy',
        icon: Copy,
        run: () => copyValue(PROFILE.personalEmail, 'personal email'),
      },
      {
        id: 'act-copy-college',
        group: 'Quick Actions',
        label: `Copy College Email (${PROFILE.collegeEmail})`,
        hint: 'Copy',
        icon: Copy,
        run: () => copyValue(PROFILE.collegeEmail, 'college email'),
      },
      {
        id: 'act-copy-phone',
        group: 'Quick Actions',
        label: `Copy Phone (${PROFILE.phone})`,
        hint: 'Copy',
        icon: Phone,
        run: () => copyValue(PROFILE.phone, 'phone number'),
      },
    ];

    const projectItems: ActionItem[] = PROJECTS.map((proj) => ({
      id: `proj-${proj.id}`,
      group: 'Projects',
      label: proj.title,
      hint: proj.liveUrl ? 'Live' : proj.visibility === 'private' ? 'Private' : 'GitHub',
      icon: FolderGit2,
      run: () => {
        onClose();
        onSelectProject(proj);
      },
    }));

    const links: ActionItem[] = [
      {
        id: 'link-github',
        group: 'Profiles',
        label: 'GitHub (@AnandPatekhede16)',
        hint: 'External',
        icon: Github,
        run: () => {
          window.open(PROFILE.githubUrl, '_blank', 'noreferrer');
          onClose();
        },
      },
      {
        id: 'link-linkedin',
        group: 'Profiles',
        label: 'LinkedIn (Anand-Patekhede16)',
        hint: 'External',
        icon: Linkedin,
        run: () => {
          window.open(PROFILE.linkedinUrl, '_blank', 'noreferrer');
          onClose();
        },
      },
      {
        id: 'link-leetcode',
        group: 'Profiles',
        label: 'LeetCode (Anandpatekhede)',
        hint: 'External',
        icon: Code2,
        run: () => {
          window.open(PROFILE.leetcodeUrl, '_blank', 'noreferrer');
          onClose();
        },
      },
    ];

    return [...quick, ...projectItems, ...nav, ...links];
  }, [onClose, onOpenResume, onSelectProject]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q),
    );
  }, [actions, query]);

  const groups = useMemo(() => {
    const map = new Map<string, ActionItem[]>();
    for (const item of filtered) {
      const list = map.get(item.group) ?? [];
      list.push(item);
      map.set(item.group, list);
    }
    return Array.from(map.entries());
  }, [filtered]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[75] flex items-start justify-center pt-[12vh] px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Quick navigation"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#02040a]/78 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -6 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-slate-300/18 bg-[#080f1c]/96 shadow-[0_32px_90px_-20px_rgba(0,0,0,0.95)] backdrop-blur-xl"
          >
            <div className="flex items-center gap-3 border-b border-slate-400/12 px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-sky-300" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a project, copy email, open resume..."
                className="w-full bg-transparent text-sm text-white placeholder-slate-400 outline-none"
              />
              <kbd className="rounded border border-slate-400/20 bg-slate-900 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
                ESC
              </kbd>
            </div>

            {copiedNotice ? (
              <div className="py-10 text-center font-mono text-xs text-emerald-300">
                ✓ {copiedNotice}
              </div>
            ) : (
              <div className="max-h-[58vh] overflow-y-auto p-2">
                {groups.length === 0 ? (
                  <p className="py-8 text-center text-sm text-slate-400">No matches found.</p>
                ) : (
                  groups.map(([groupName, items]) => (
                    <div key={groupName} className="mb-2 last:mb-0">
                      <p className="px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
                        {groupName}
                      </p>
                      {items.map((item) => {
                        const Icon = item.icon;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={item.run}
                            className="flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-sm text-slate-200 transition hover:bg-sky-300/10 hover:text-white"
                          >
                            <span className="flex items-center gap-2.5 min-w-0">
                              <Icon className="h-3.5 w-3.5 shrink-0 text-sky-300/85" />
                              <span className="truncate">{item.label}</span>
                            </span>
                            <span className="flex shrink-0 items-center gap-1 font-mono text-[10px] text-slate-400">
                              <span>{item.hint}</span>
                              <ArrowUpRight className="h-3 w-3 opacity-60" />
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  ))
                )}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
