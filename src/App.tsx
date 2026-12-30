import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUp, ArrowUpRight, Award, BadgeCheck, Cloud, Code2, Cpu, FileText, Github, GraduationCap, Linkedin, MapPin } from 'lucide-react';
import CosmicBackdrop from './components/CosmicBackdrop';
import SectionVideo from './components/SectionVideo';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ProjectsSection from './components/ProjectsSection';
import ActivitySection from './components/ActivitySection';
import ContactSection from './components/ContactSection';
import ProjectModal from './components/ProjectModal';
import ResumeModal from './components/ResumeModal';
import CommandPalette from './components/CommandPalette';
import SpotlightCard from './components/SpotlightCard';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  PROFILE,
  SKILL_GROUPS,
  TIMELINE,
  type ProjectItem,
} from './data/portfolio';

const PILLAR_ICONS = [Cpu, Cloud, Code2];
const SECTION_IDS = ['top', 'about', 'projects', 'activity', 'stack', 'journey', 'contact'];

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('top');
  const timelineRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ['start 78%', 'end 65%'],
  });
  const spineScaleY = useTransform(timelineProgress, [0, 1], [0, 1]);

  // Global Ctrl+K / Cmd+K quick navigation palette shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Scroll spy for navbar & HUD dots
  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen bg-[#04070d] text-[#eef2f7]">
      <CosmicBackdrop activeSection={activeSection} />

      <div className="relative z-10">
        <Navbar
          activeSection={activeSection}
          onOpenResume={() => setResumeOpen(true)}
          onOpenCommand={() => setCommandOpen(true)}
        />

        <main>
        <HeroSection />

        {/* About Section — Galaxy-2 calm spiral galaxy loop */}
        <section id="about" className="relative py-24 sm:py-32">
          <SectionVideo
            webmSrc="/videos/section-galaxy-spiral.webm"
            mp4Src="/videos/section-galaxy-spiral.mp4"
            posterSrc="/images/section-galaxy-spiral-poster.jpg"
            opacityClass="opacity-65"
            scrimClass="bg-[#04070d]/48"
            sticky={false}
          />
          <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55 }}
                className="lg:col-span-7"
              >
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-sky-300/90">
                  01 / About Me
                </p>
                <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-white">
                  Engineering reliable software across AI, cloud, and full-stack layers.
                </h2>

                <div className="mt-6 space-y-4 text-sm sm:text-base leading-relaxed text-slate-300/90">
                  {PROFILE.bio.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {PROFILE.pillars.map((pillar, idx) => {
                    const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
                    return (
                      <div key={pillar.title} className="glass-panel rounded-xl p-4">
                        <Icon className="h-4 w-4 text-sky-300" />
                        <h3 className="mt-3 text-sm font-semibold text-white">{pillar.title}</h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                          {pillar.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </motion.div>

              <motion.aside
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: 0.08 }}
                className="lg:col-span-5 glass-panel rounded-2xl p-6 sm:p-7"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={PROFILE.avatarUrl}
                    alt={`${PROFILE.name} GitHub avatar`}
                    className="h-16 w-16 rounded-xl border border-sky-300/25 object-cover bg-slate-900"
                    loading="lazy"
                  />
                  <div>
                    <h3 className="text-lg font-semibold text-white">{PROFILE.name}</h3>
                    <p className="font-mono text-xs text-sky-300/90">{PROFILE.githubHandle}</p>
                    <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-400">
                      <MapPin className="h-3 w-3" />
                      <span>{PROFILE.location}</span>
                    </div>
                  </div>
                </div>

                <dl className="mt-6 space-y-3 border-t border-slate-400/12 pt-5 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-slate-400">Degree</dt>
                    <dd className="text-right font-medium text-slate-200">B.Tech. Computer Engg.</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-slate-400">Institute</dt>
                    <dd className="text-right font-medium text-slate-200">MITAOE, Pune</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-slate-400">CGPA</dt>
                    <dd className="text-right font-mono text-xs text-sky-200">8.44 / 10 (2024–2028)</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-slate-400">Core Languages</dt>
                    <dd className="text-right font-mono text-xs text-sky-200">
                      Java · Python · TypeScript
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 grid grid-cols-2 gap-2.5 border-t border-slate-400/12 pt-5">
                  <button
                    type="button"
                    onClick={() => setResumeOpen(true)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-sky-200 px-3 py-2.5 text-xs font-semibold text-[#04070d] transition hover:bg-white"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    <span>View Resume</span>
                  </button>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-400/20 bg-slate-900/70 px-3 py-2.5 text-xs font-medium text-slate-200 transition hover:border-sky-300/45 hover:text-white"
                  >
                    <Linkedin className="h-3.5 w-3.5 text-sky-300" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-400/20 bg-slate-900/70 px-3 py-2.5 text-xs font-medium text-slate-200 transition hover:border-sky-300/45 hover:text-white"
                  >
                    <Github className="h-3.5 w-3.5 text-sky-300" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={PROFILE.leetcodeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-400/20 bg-slate-900/70 px-3 py-2.5 text-xs font-medium text-slate-200 transition hover:border-sky-300/45 hover:text-white"
                  >
                    <Code2 className="h-3.5 w-3.5 text-sky-300" />
                    <span>LeetCode</span>
                  </a>
                </div>
              </motion.aside>
            </div>
          </div>
        </section>

        {/* Projects */}
        <ProjectsSection onSelectProject={setSelectedProject} />

        {/* Engineering Activity — Live GitHub & LeetCode heatmaps */}
        <ActivitySection />

        {/* Technical Stack + Journey Band — Galaxy-1 8K→1080p horizon flyby (sticky 16:9 parallax window) */}
        <div className="relative border-t border-slate-400/10">
          <SectionVideo
            webmSrc="/videos/section-galaxy-horizon.webm"
            mp4Src="/videos/section-galaxy-horizon.mp4"
            posterSrc="/images/section-galaxy-horizon-poster.jpg"
            opacityClass="opacity-62"
            scrimClass="bg-[#04070d]/46"
            sticky
          />

          {/* Technical Stack */}
          <section id="stack" className="relative z-10 py-24 sm:py-28">
            <div className="mx-auto max-w-6xl px-5 sm:px-8">
              <div className="max-w-2xl">
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-sky-300/90">
                  04 / Technical Stack
                </p>
                <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-white">
                  Tools &amp; Technologies I Build With
                </h2>
              </div>

              <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {SKILL_GROUPS.map((group) => (
                  <SpotlightCard key={group.domain} className="glass-panel glass-panel-hover rounded-2xl p-6">
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.2em] text-sky-300/80">
                        {group.tag}
                      </p>
                      <h3 className="mt-1.5 text-lg font-semibold text-white">{group.domain}</h3>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {group.items.map((item) => (
                          <span
                            key={item}
                            className="rounded-md border border-slate-400/14 bg-slate-900/65 px-2.5 py-1 font-mono text-[11px] text-slate-200"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </SpotlightCard>
                ))}
              </div>
            </div>
          </section>

          {/* Journey / Education */}
          <section id="journey" className="relative z-10 py-24 sm:py-28 border-t border-slate-400/10">
            <div className="mx-auto max-w-6xl px-5 sm:px-8">
              <div className="max-w-2xl">
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-sky-300/90">
                  05 / Education &amp; Journey
                </p>
                <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-white">
                  Building steadily from fundamentals to live cloud apps.
                </h2>
              </div>

              <div ref={timelineRef} className="mt-12 relative pl-6 sm:pl-9 space-y-10">
                {/* Static hairline track */}
                <div className="pointer-events-none absolute left-0 top-2 bottom-2 w-[1px] bg-slate-400/18" />
                {/* Scroll-driven glowing progress spine */}
                <motion.div
                  style={{ scaleY: spineScaleY }}
                  className="pointer-events-none absolute left-0 top-2 bottom-2 w-[2px] -ml-[0.5px] origin-top bg-gradient-to-b from-sky-300 via-sky-200 to-indigo-300 shadow-[0_0_12px_rgba(125,211,252,0.7)]"
                />

                {TIMELINE.map((entry, idx) => (
                  <motion.div
                    key={entry.title}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.45, delay: idx * 0.06 }}
                    className="relative"
                  >
                    <span className="absolute -left-[30px] sm:-left-[42px] top-1.5 h-3 w-3 rounded-full border-2 border-[#04070d] bg-sky-300 shadow-[0_0_12px_rgba(125,211,252,0.85)]" />
                    <p className="font-mono text-xs text-sky-300/90">{entry.period}</p>
                    <h3 className="mt-1 text-lg sm:text-xl font-semibold text-white">
                      {entry.title}
                    </h3>
                    <p className="text-sm font-medium text-slate-400">{entry.organization}</p>
                    <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-300/90">
                      {entry.description}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Education, Achievements & Certifications */}
              <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-5">
                <div className="glass-panel rounded-2xl p-6">
                  <div className="flex items-center gap-2.5 text-sky-300">
                    <GraduationCap className="h-4 w-4" />
                    <h3 className="font-mono text-xs uppercase tracking-[0.18em]">Education</h3>
                  </div>
                  <div className="mt-4 space-y-4">
                    {EDUCATION.map((edu) => (
                      <div key={edu.institution} className="border-b border-slate-400/10 pb-3 last:border-none last:pb-0">
                        <div className="flex items-baseline justify-between gap-2">
                          <p className="text-sm font-semibold text-white">{edu.institution}</p>
                          <span className="shrink-0 font-mono text-[10px] text-slate-400">{edu.period}</span>
                        </div>
                        <p className="mt-0.5 text-xs text-slate-400">{edu.degree}</p>
                        <p className="mt-1 font-mono text-[11px] text-sky-200">{edu.score}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="glass-panel rounded-2xl p-6">
                  <div className="flex items-center gap-2.5 text-sky-300">
                    <Award className="h-4 w-4" />
                    <h3 className="font-mono text-xs uppercase tracking-[0.18em]">Achievements</h3>
                  </div>
                  <div className="mt-4 space-y-4">
                    {ACHIEVEMENTS.map((item) => (
                      <div key={item.title} className="border-b border-slate-400/10 pb-3 last:border-none last:pb-0">
                        <p className="text-sm font-semibold text-white leading-snug">{item.title}</p>
                        <p className="mt-1 text-xs text-slate-400 leading-relaxed">{item.organization}</p>
                        <p className="mt-1 font-mono text-[10px] text-sky-200/90">{item.date}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="glass-panel rounded-2xl p-6">
                  <div className="flex items-center gap-2.5 text-sky-300">
                    <BadgeCheck className="h-4 w-4" />
                    <h3 className="font-mono text-xs uppercase tracking-[0.18em]">Certifications</h3>
                  </div>
                  <div className="mt-4 space-y-4">
                    {CERTIFICATIONS.map((cert) => (
                      <div key={cert.title} className="border-b border-slate-400/10 pb-3 last:border-none last:pb-0">
                        <div className="flex items-baseline justify-between gap-2">
                          <p className="text-sm font-semibold text-white leading-snug">{cert.title}</p>
                          {cert.date && (
                            <span className="shrink-0 font-mono text-[10px] text-slate-400">{cert.date}</span>
                          )}
                        </div>
                        <p className="mt-0.5 text-xs text-sky-200/85">{cert.issuer}</p>
                        {cert.detail && (
                          <p className="mt-1 text-[11px] leading-relaxed text-slate-400">{cert.detail}</p>
                        )}
                        {cert.credentialUrl && (
                          <a
                            href={cert.credentialUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-1.5 inline-flex items-center gap-1 font-mono text-[10px] text-sky-300 transition hover:text-white"
                          >
                            <span>View Credential</span>
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        <ContactSection />
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-400/10 bg-[#03050a] py-8">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {PROFILE.name} · Built with React, Vite &amp; Tailwind CSS.
          </p>
          <div className="flex items-center gap-5">
            <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer" className="transition hover:text-sky-200">
              GitHub
            </a>
            <a href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer" className="transition hover:text-sky-200">
              LinkedIn
            </a>
            <a href={PROFILE.leetcodeUrl} target="_blank" rel="noreferrer" className="transition hover:text-sky-200">
              LeetCode
            </a>
            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="transition hover:text-sky-200"
            >
              Resume
            </button>
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-slate-400 transition hover:text-sky-200"
            >
              <span>Top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </footer>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onSelectProject={(project) => setSelectedProject(project)}
        onOpenResume={() => setResumeOpen(true)}
      />
    </div>
  );
}
