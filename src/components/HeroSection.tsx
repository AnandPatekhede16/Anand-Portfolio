import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, Download, Mail, Pause, Play, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [motionEnabled, setMotionEnabled] = useState(true);
  const [prefersReduced, setPrefersReduced] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1.06, 1.18]);
  const mediaOpacity = useTransform(scrollYProgress, [0, 0.85, 1], [0.72, 0.28, 0.08]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 64]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 36]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72, 1], [1, 0.45, 0.1]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      setPrefersReduced(mq.matches);
      if (mq.matches) {
        setMotionEnabled(false);
      }
    };
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (motionEnabled && !prefersReduced) {
      video.play().catch(() => {
        /* Autoplay may be blocked in strict power-save mode; poster stays visible. */
      });
    } else {
      video.pause();
    }
  }, [motionEnabled, prefersReduced]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden pt-28 pb-10"
    >
      {/* Ambient cosmic background video with scroll-linked depth */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#04070d]">
        <motion.div
          style={prefersReduced ? undefined : { scale: mediaScale, opacity: mediaOpacity }}
          className="h-full w-full will-change-transform"
        >
          {!prefersReduced ? (
            <video
              ref={videoRef}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              poster="/images/hero-cosmic-poster.jpg"
              className={`h-full w-full object-cover brightness-[0.62] saturate-[0.52] contrast-[1.06] transition-opacity duration-700 ${
                motionEnabled ? 'opacity-100' : 'opacity-55'
              }`}
              aria-hidden="true"
            >
              <source src="/videos/hero-cosmic-nebula.webm" type="video/webm" />
              <source src="/videos/hero-cosmic-nebula.mp4" type="video/mp4" />
            </video>
          ) : (
            <img
              src="/images/hero-cosmic-poster.jpg"
              alt=""
              className="h-full w-full object-cover scale-[1.06] brightness-[0.62] saturate-[0.52] opacity-55"
              aria-hidden="true"
            />
          )}
        </motion.div>

        {/* Layered dark obsidian scrims for calm, readable contrast */}
        <div className="absolute inset-0 bg-[#04070d]/44" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(4,7,13,0.16)_0%,rgba(4,7,13,0.68)_72%,#04070d_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#04070d] via-[#04070d]/72 to-transparent" />
        <div className="absolute inset-0 subtle-grid opacity-22" />
      </div>

      {/* Full-height borderless hero cutout portrait anchored bottom-right (desktop) */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        style={prefersReduced ? undefined : { y: portraitY }}
        className="pointer-events-none hidden lg:flex absolute right-[1%] xl:right-[4%] 2xl:right-[8%] bottom-0 z-[5] h-[94%] max-h-[840px] items-end justify-end will-change-transform"
      >
        {/* Ultra-soft atmospheric cool backlight glow behind silhouette (no edges, no box) */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-[18%] h-[68%] rounded-full bg-[radial-gradient(ellipse_at_50%_50%,rgba(125,211,252,0.14)_0%,rgba(56,189,248,0.04)_46%,transparent_72%)] blur-3xl"
        />
        <img
          src="/images/anand-hero-cutout.webp"
          alt={PROFILE.name}
          className="relative h-full w-auto max-w-none object-contain object-bottom brightness-[0.96] contrast-[1.03] drop-shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
        />
      </motion.div>

      {/* Main hero content */}
      <motion.div
        style={prefersReduced ? undefined : { y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto my-auto w-full max-w-6xl px-5 sm:px-8 pt-10 pb-6 sm:py-12 will-change-transform"
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-sky-300/22 bg-[#080e1a]/70 px-4 py-1.5 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.75)]" />
            <span className="font-mono text-[11px] tracking-wide text-slate-200">
              {PROFILE.availability}
            </span>
          </div>

          <p className="mb-3 font-mono text-xs uppercase tracking-[0.22em] text-sky-200/85">
            {PROFILE.academicYear} · {PROFILE.institution}
          </p>

          <h1 className="text-4xl sm:text-6xl lg:text-[4.25rem] font-bold tracking-[-0.03em] leading-[1.06] text-white">
            {PROFILE.name}
          </h1>

          <p className="mt-4 text-xl sm:text-2xl font-medium tracking-tight text-slate-200/95">
            {PROFILE.headline}
          </p>

          <p className="mt-5 max-w-xl text-sm sm:text-base leading-relaxed text-slate-300/90">
            Building production-grade <span className="text-slate-100 font-medium">RAG &amp; AI agent systems</span>,{' '}
            <span className="text-slate-100 font-medium">serverless AWS backends</span>, and{' '}
            <span className="text-slate-100 font-medium">full-stack web applications</span> — designed for reliability, speed, and real-world deployment.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-sky-200 px-6 py-3 text-sm font-semibold text-[#04070d] shadow-[0_12px_32px_-12px_rgba(125,211,252,0.55)] transition hover:bg-white"
            >
              <span>Explore Projects</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            <a
              href={PROFILE.resumeUrl}
              download="Anand-Patekhede-Resume.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-sky-300/30 bg-sky-300/10 px-6 py-3 text-sm font-medium text-sky-100 backdrop-blur-md transition hover:border-sky-300/60 hover:bg-sky-300/18"
            >
              <Download className="h-4 w-4 text-sky-300" />
              <span>Download Resume</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300/20 bg-[#080e1a]/65 px-6 py-3 text-sm font-medium text-slate-100 backdrop-blur-md transition hover:border-sky-300/45 hover:bg-slate-800/75"
            >
              <Mail className="h-4 w-4 text-sky-300" />
              <span>Contact Me</span>
            </a>
          </div>
        </motion.div>

        {/* Borderless mobile/tablet cutout portrait */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.12 }}
          className="pointer-events-none lg:hidden mt-8 flex justify-center"
        >
          <img
            src="/images/anand-hero-cutout.webp"
            alt={PROFILE.name}
            className="w-full max-w-[300px] sm:max-w-[360px] h-auto object-contain brightness-[0.96] contrast-[1.03]"
          />
        </motion.div>
      </motion.div>

      {/* Bottom stats strip + ambient motion control */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8 pt-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 w-full md:max-w-2xl">
            {PROFILE.stats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + idx * 0.06, duration: 0.5 }}
                className="rounded-xl border border-slate-400/14 bg-[#070c17]/68 px-4 py-3 backdrop-blur-md"
              >
                <div className="text-lg sm:text-xl font-bold tracking-tight text-white">
                  {stat.value}
                </div>
                <div className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="flex items-center justify-between md:justify-end gap-3">
            {!prefersReduced && (
              <button
                type="button"
                onClick={() => setMotionEnabled((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-full border border-slate-400/18 bg-[#070c17]/75 px-3.5 py-2 font-mono text-[11px] text-slate-300 backdrop-blur-md transition hover:border-sky-300/40 hover:text-white"
                aria-label={motionEnabled ? 'Pause background video' : 'Play background video'}
              >
                {motionEnabled ? (
                  <>
                    <Pause className="h-3 w-3 text-sky-300" />
                    <span>Pause Bg</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3 w-3 text-sky-300" />
                    <span>Play Bg</span>
                  </>
                )}
              </button>
            )}
            <a
              href="#about"
              className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wider text-slate-400 transition hover:text-sky-200"
            >
              <Sparkles className="h-3 w-3 text-sky-300/80" />
              <span>SCROLL TO EXPLORE</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
