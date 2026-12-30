import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Download, FileText, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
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
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Resume preview"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#02040a]/84 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-300/18 bg-[#080f1c] shadow-[0_32px_90px_-24px_rgba(0,0,0,0.95)]"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-400/14 bg-[#060c17] px-5 py-3.5">
              <div className="flex items-center gap-2.5 min-w-0">
                <FileText className="h-4 w-4 shrink-0 text-sky-300" />
                <span className="truncate text-sm font-semibold text-white">
                  Anand-Patekhede-Resume.pdf
                </span>
                <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  1 Page · A4
                </span>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={PROFILE.resumeUrl}
                  download="Anand-Patekhede-Resume.pdf"
                  className="inline-flex items-center gap-1.5 rounded-full bg-sky-200 px-3.5 py-1.5 text-xs font-semibold text-[#04070d] transition hover:bg-white"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download</span>
                </a>
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-slate-400/20 px-3.5 py-1.5 text-xs font-medium text-slate-200 transition hover:border-sky-300/45 hover:text-white"
                >
                  <span>Open Tab</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-lg border border-slate-400/16 bg-slate-900/75 p-1.5 text-slate-400 transition hover:border-slate-300/35 hover:text-white"
                  aria-label="Close resume preview"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="relative flex-1 bg-[#0b1220]">
              <iframe
                src={`${PROFILE.resumeUrl}#view=FitH`}
                title="Anand Patekhede Resume"
                className="h-full w-full border-0"
              />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
