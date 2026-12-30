import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FileText, Github, Menu, Search, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface NavbarProps {
  activeSection: string;
  onOpenResume: () => void;
  onOpenCommand: () => void;
}

const NAV_LINKS = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'activity', label: 'Activity', href: '#activity' },
  { id: 'stack', label: 'Stack', href: '#stack' },
  { id: 'journey', label: 'Journey', href: '#journey' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export default function Navbar({ activeSection, onOpenResume, onOpenCommand }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#04070d]/82 backdrop-blur-xl border-b border-slate-400/12 py-3'
          : 'bg-gradient-to-b from-[#04070d]/70 to-transparent py-5'
      }`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 flex items-center justify-between">
        <a
          href="#top"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="Anand Patekhede Home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-sky-300/25 bg-slate-900/75 font-mono text-xs font-medium tracking-wider text-sky-200 transition group-hover:border-sky-300/50 group-hover:text-white">
            {PROFILE.initials}
          </span>
          <span className="hidden sm:flex flex-col leading-tight">
            <span className="text-sm font-semibold tracking-tight text-slate-100">
              {PROFILE.name}
            </span>
            <span className="font-mono text-[10px] tracking-wider text-slate-400">
              MITAOE · 3RD YR
            </span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-0.5 rounded-full border border-slate-400/12 bg-[#080e1a]/70 px-1.5 py-1.5 backdrop-blur-md">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                  isActive ? 'text-white' : 'text-slate-300 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full border border-sky-300/25 bg-sky-300/14"
                  />
                )}
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommand}
            className="inline-flex items-center gap-2 rounded-full border border-slate-400/18 bg-[#080e1a]/70 px-3 py-2 text-xs text-slate-300 backdrop-blur-md transition hover:border-sky-300/40 hover:text-white"
            aria-label="Open quick navigation"
          >
            <Search className="h-3.5 w-3.5 text-sky-300/90" />
            <kbd className="font-mono text-[10px] text-slate-400">Ctrl K</kbd>
          </button>
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-1.5 rounded-full border border-sky-300/25 bg-sky-300/10 px-4 py-2 text-xs font-medium text-sky-100 transition hover:border-sky-300/50 hover:bg-sky-300/18"
          >
            <FileText className="h-3.5 w-3.5 text-sky-300" />
            <span>Resume</span>
          </button>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-slate-400/20 bg-slate-900/60 px-4 py-2 text-xs font-medium text-slate-100 transition hover:border-sky-300/45 hover:bg-slate-800/80"
          >
            <Github className="h-3.5 w-3.5 text-sky-300" />
            <span>GitHub</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-400/20 bg-slate-900/70 text-slate-200"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.18 }}
            className="md:hidden mx-4 mt-3 rounded-2xl border border-slate-400/15 bg-[#060b14]/95 p-4 backdrop-blur-xl shadow-2xl"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3.5 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-slate-200/8 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-2 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenResume();
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-sky-300/30 bg-sky-300/12 px-4 py-2.5 text-sm font-medium text-sky-100"
                >
                  <FileText className="h-4 w-4" />
                  <span>Resume</span>
                </button>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-400/22 bg-slate-900/75 px-4 py-2.5 text-sm font-medium text-slate-100"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
