import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AlertCircle, ArrowUpRight, Check, CheckCircle2, Code2, Copy, Github, GraduationCap, Linkedin, Loader2, Mail, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [statusMsg, setStatusMsg] = useState('');
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReduced(mq.matches);
    const onChange = () => setPrefersReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Only play the secondary ambient video when scrolled into view
  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video || prefersReduced) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [prefersReduced]);

  const handleCopy = async (value: string, key: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      /* Clipboard API may fail in restricted contexts. */
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus('sending');
    setStatusMsg('');

    const formspreeUrl = import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined;
    const web3Key = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;
    const finalSubject =
      subject.trim() || `Portfolio Inquiry from ${senderName.trim() || 'Visitor'}`;

    try {
      let res: Response;
      if (formspreeUrl) {
        res = await fetch(formspreeUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: senderName.trim(),
            email: senderEmail.trim(),
            subject: finalSubject,
            message: message.trim(),
          }),
        });
      } else if (web3Key) {
        res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: web3Key,
            name: senderName.trim(),
            email: senderEmail.trim(),
            subject: finalSubject,
            message: message.trim(),
          }),
        });
      } else {
        // Zero-signup FormSubmit AJAX delivery straight to Anand's inbox
        res = await fetch(`https://formsubmit.co/ajax/${PROFILE.personalEmail}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: senderName.trim(),
            email: senderEmail.trim(),
            _subject: finalSubject,
            message: message.trim(),
            _template: 'table',
          }),
        });
      }

      if (!res.ok) throw new Error('Request failed');
      setStatus('sent');
      setStatusMsg('Message sent! Thanks for reaching out — I will reply soon.');
      setSenderName('');
      setSenderEmail('');
      setSubject('');
      setMessage('');
    } catch {
      setStatus('error');
      setStatusMsg('Could not send right now. Please email me directly using the card on the left.');
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative overflow-hidden py-24 sm:py-32 border-t border-slate-400/10"
    >
      {/* Secondary Earth-Eclipse cosmic horizon — plays when scrolled into view */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#04070d]">
        {!prefersReduced ? (
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster="/images/section-earth-poster.jpg"
            className="h-full w-full object-cover scale-[1.06] brightness-[0.55] saturate-[0.46] contrast-[1.06] opacity-60"
            aria-hidden="true"
          >
            <source src="/videos/section-earth-eclipse.webm" type="video/webm" />
            <source src="/videos/section-earth-eclipse.mp4" type="video/mp4" />
          </video>
        ) : (
          <img
            src="/images/section-earth-poster.jpg"
            alt=""
            className="h-full w-full object-cover scale-[1.06] brightness-[0.55] saturate-[0.46] contrast-[1.06] opacity-52"
            aria-hidden="true"
          />
        )}
        <div className="absolute inset-0 bg-[#04070d]/50" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_80%_at_50%_50%,rgba(4,7,13,0.12)_20%,rgba(4,7,13,0.8)_100%)]" />
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#04070d] to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left column: direct contacts */}
          <div className="lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-sky-300/90">
              06 / Contact
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Let’s build something meaningful.
            </h2>
            <p className="mt-4 max-w-lg text-sm sm:text-base leading-relaxed text-slate-300/90">
              I’m open to software engineering internships, AI/RAG collaborations, hackathon teams,
              and project discussions. Reach out via email or connect directly on GitHub.
            </p>

            <div className="mt-8 space-y-3.5">
              {/* Personal Email */}
              <div className="glass-panel flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl p-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-sky-300/20 bg-sky-300/10 text-sky-200">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      Personal Email
                    </p>
                    <a
                      href={`mailto:${PROFILE.personalEmail}`}
                      className="block truncate text-sm font-medium text-white hover:text-sky-200"
                    >
                      {PROFILE.personalEmail}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.personalEmail, 'personal')}
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-slate-400/18 bg-slate-900/70 px-3 py-1.5 font-mono text-[11px] text-slate-300 transition hover:border-sky-300/40 hover:text-white"
                >
                  {copiedKey === 'personal' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* College Email */}
              <div className="glass-panel flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl p-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-indigo-300/20 bg-indigo-300/10 text-indigo-200">
                    <GraduationCap className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      College Email · MITAOE
                    </p>
                    <a
                      href={`mailto:${PROFILE.collegeEmail}`}
                      className="block truncate text-sm font-medium text-white hover:text-sky-200"
                    >
                      {PROFILE.collegeEmail}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.collegeEmail, 'college')}
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-slate-400/18 bg-slate-900/70 px-3 py-1.5 font-mono text-[11px] text-slate-300 transition hover:border-sky-300/40 hover:text-white"
                >
                  {copiedKey === 'college' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Phone */}
              <div className="glass-panel flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl p-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-emerald-400/20 bg-emerald-400/10 text-emerald-300">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      Phone
                    </p>
                    <a
                      href={`tel:${PROFILE.phone.replace(/-/g, '')}`}
                      className="block truncate text-sm font-medium text-white hover:text-sky-200"
                    >
                      {PROFILE.phone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.phone, 'phone')}
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-slate-400/18 bg-slate-900/70 px-3 py-1.5 font-mono text-[11px] text-slate-300 transition hover:border-sky-300/40 hover:text-white"
                >
                  {copiedKey === 'phone' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Social Profiles Row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group glass-panel glass-panel-hover flex items-center justify-between gap-2 rounded-xl p-3.5"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Github className="h-4 w-4 shrink-0 text-sky-300" />
                    <span className="truncate text-xs font-medium text-slate-100 group-hover:text-sky-200">
                      GitHub
                    </span>
                  </div>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-slate-500 transition group-hover:text-sky-300" />
                </a>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group glass-panel glass-panel-hover flex items-center justify-between gap-2 rounded-xl p-3.5"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Linkedin className="h-4 w-4 shrink-0 text-sky-300" />
                    <span className="truncate text-xs font-medium text-slate-100 group-hover:text-sky-200">
                      LinkedIn
                    </span>
                  </div>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-slate-500 transition group-hover:text-sky-300" />
                </a>

                <a
                  href={PROFILE.leetcodeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group glass-panel glass-panel-hover flex items-center justify-between gap-2 rounded-xl p-3.5"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Code2 className="h-4 w-4 shrink-0 text-sky-300" />
                    <span className="truncate text-xs font-medium text-slate-100 group-hover:text-sky-200">
                      LeetCode
                    </span>
                  </div>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-slate-500 transition group-hover:text-sky-300" />
                </a>
              </div>
            </div>
          </div>

          {/* Right column: real working AJAX contact form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-6 glass-panel rounded-2xl p-6 sm:p-8"
          >
            <h3 className="text-lg font-semibold text-white">Send a Message</h3>
            <p className="mt-1 text-xs text-slate-400">
              Delivers directly to{' '}
              <span className="text-slate-200">{PROFILE.personalEmail}</span> with instant
              confirmation right here.
            </p>

            <div className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] uppercase tracking-wider text-slate-400"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Alex Sharma"
                    className="mt-1.5 w-full rounded-lg border border-slate-400/18 bg-[#050a14]/80 px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 outline-none transition focus:border-sky-300/55"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[11px] uppercase tracking-wider text-slate-400"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="mt-1.5 w-full rounded-lg border border-slate-400/18 bg-[#050a14]/80 px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 outline-none transition focus:border-sky-300/55"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-[11px] uppercase tracking-wider text-slate-400"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Internship Opportunity / Project Collaboration"
                  className="mt-1.5 w-full rounded-lg border border-slate-400/18 bg-[#050a14]/80 px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 outline-none transition focus:border-sky-300/55"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[11px] uppercase tracking-wider text-slate-400"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Hi Anand, I saw your RepoLens and SeatMatrix.Cloud projects..."
                  className="mt-1.5 w-full resize-none rounded-lg border border-slate-400/18 bg-[#050a14]/80 px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 outline-none transition focus:border-sky-300/55"
                />
              </div>

              {status === 'sent' && (
                <div className="flex items-start gap-2.5 rounded-lg border border-emerald-400/25 bg-emerald-400/10 px-3.5 py-2.5 text-xs text-emerald-200">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                  <span>{statusMsg}</span>
                </div>
              )}

              {status === 'error' && (
                <div className="flex items-start gap-2.5 rounded-lg border border-rose-400/25 bg-rose-400/10 px-3.5 py-2.5 text-xs text-rose-200">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" />
                  <span>{statusMsg}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'sending'}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-sky-200 px-6 py-3 text-sm font-semibold text-[#04070d] transition hover:bg-white disabled:opacity-65 disabled:cursor-not-allowed"
              >
                {status === 'sending' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
