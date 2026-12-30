import { useEffect, useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

interface CosmicBackdropProps {
  activeSection: string;
}

const SECTION_DOTS = [
  { id: 'top', label: 'Hero' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'activity', label: 'Activity' },
  { id: 'stack', label: 'Stack' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];

export default function CosmicBackdrop({ activeSection }: CosmicBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  // Scroll-driven atmospheric shifts (GPU transforms & opacity only)
  const cyanGlowY = useTransform(smoothProgress, [0, 0.5, 1], ['-12%', '24%', '52%']);
  const cyanGlowX = useTransform(smoothProgress, [0, 0.5, 1], ['22%', '68%', '28%']);
  const cyanGlowOpacity = useTransform(smoothProgress, [0, 0.25, 0.7, 1], [0.18, 0.26, 0.16, 0.12]);

  const nebulaGlowY = useTransform(smoothProgress, [0, 0.5, 1], ['30%', '48%', '12%']);
  const nebulaGlowX = useTransform(smoothProgress, [0, 0.5, 1], ['76%', '18%', '64%']);
  const nebulaGlowOpacity = useTransform(smoothProgress, [0, 0.3, 0.65, 1], [0.06, 0.16, 0.2, 0.1]);

  const orbitalOpacity = useTransform(smoothProgress, [0.12, 0.35, 0.75, 0.92], [0, 0.28, 0.24, 0.08]);
  const orbitalRotate = useTransform(smoothProgress, [0, 1], [0, 38]);

  const gridOpacity = useTransform(smoothProgress, [0.12, 0.32, 0.8, 0.95], [0, 0.26, 0.22, 0.06]);

  // Lightweight parallax starfield canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSmall = window.innerWidth < 768;
    const starCount = isSmall ? 34 : 72;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let rafId = 0;
    let pointerX = 0;
    let pointerY = 0;
    let scrollY = window.scrollY;

    const stars = Array.from({ length: starCount }, (_, i) => ({
      x: ((i * 7919) % 1000) / 1000 * width,
      y: ((i * 4271) % 1000) / 1000 * height,
      r: 0.6 + ((i * 17) % 10) * 0.12,
      depth: 0.12 + ((i * 31) % 10) * 0.045,
      alpha: 0.18 + ((i * 13) % 10) * 0.052,
      phase: i * 0.9,
      hue: i % 5 === 0 ? '186, 230, 253' : i % 7 === 0 ? '199, 210, 254' : '226, 232, 240',
    }));

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      const t = time * 0.0007;

      for (const s of stars) {
        const twinkle = reducedMotion ? 1 : 0.72 + Math.sin(t + s.phase) * 0.28;
        const offsetX = pointerX * s.depth * 22;
        let y = (s.y - scrollY * s.depth * 0.28 + pointerY * s.depth * 14) % height;
        if (y < 0) y += height;
        let x = (s.x + offsetX) % width;
        if (x < 0) x += width;

        ctx.beginPath();
        ctx.arc(x, y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.hue}, ${s.alpha * twinkle})`;
        ctx.fill();
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      if (reducedMotion) draw(0);
    };
    const onScroll = () => {
      scrollY = window.scrollY;
      if (reducedMotion) draw(0);
    };
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pointerX = (e.clientX / width - 0.5) * 2;
      pointerY = (e.clientY / height - 0.5) * 2;
    };

    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    draw(0);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return (
    <>
      {/* Fixed evolving cosmic layer */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#04070d]">
        {/* Drifting cool starlight cyan aura */}
        <motion.div
          style={{
            left: cyanGlowX,
            top: cyanGlowY,
            opacity: cyanGlowOpacity,
          }}
          className="absolute -translate-x-1/2 -translate-y-1/2 h-[58vw] w-[58vw] max-h-[760px] max-w-[760px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.42)_0%,rgba(14,116,144,0.12)_42%,transparent_72%)] blur-3xl will-change-transform"
        />

        {/* Drifting muted nebula slate-indigo aura */}
        <motion.div
          style={{
            left: nebulaGlowX,
            top: nebulaGlowY,
            opacity: nebulaGlowOpacity,
          }}
          className="absolute -translate-x-1/2 -translate-y-1/2 h-[52vw] w-[52vw] max-h-[700px] max-w-[700px] rounded-full bg-[radial-gradient(circle,rgba(129,140,248,0.34)_0%,rgba(30,41,59,0.16)_46%,transparent_74%)] blur-3xl will-change-transform"
        />

        {/* Subtle rotating orbital SVG geometry through middle sections */}
        <motion.div
          style={{ opacity: orbitalOpacity, rotate: orbitalRotate }}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[1150px] w-[1150px] will-change-transform"
        >
          <svg viewBox="0 0 1000 1000" fill="none" className="h-full w-full">
            <circle cx="500" cy="500" r="320" stroke="rgba(148,163,184,0.14)" strokeWidth="0.8" strokeDasharray="4 10" />
            <circle cx="500" cy="500" r="460" stroke="rgba(125,211,252,0.10)" strokeWidth="0.7" />
            <ellipse cx="500" cy="500" rx="430" ry="185" transform="rotate(-24 500 500)" stroke="rgba(148,163,184,0.09)" strokeWidth="0.8" />
          </svg>
        </motion.div>

        {/* Subtle architectural grid fading in past hero */}
        <motion.div
          style={{ opacity: gridOpacity }}
          className="absolute inset-0 subtle-grid [mask-image:radial-gradient(ellipse_75%_65%_at_50%_50%,black_30%,transparent_95%)]"
        />

        {/* Interactive parallax starfield */}
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-90" />
      </div>

      {/* Top edge scroll progress hairline */}
      <motion.div
        style={{ scaleX: smoothProgress }}
        className="pointer-events-none fixed top-0 inset-x-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-sky-400/70 via-sky-200 to-indigo-300/80 shadow-[0_0_12px_rgba(125,211,252,0.65)]"
      />

      {/* Minimal right-edge section indicator HUD (desktop only) */}
      <nav
        aria-label="Section progress"
        className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-3"
      >
        {SECTION_DOTS.map((dot) => {
          const isActive = activeSection === dot.id;
          return (
            <a
              key={dot.id}
              href={`#${dot.id}`}
              className="group flex items-center gap-2.5 py-0.5 focus:outline-none"
              aria-label={`Jump to ${dot.label}`}
            >
              <span
                className={`font-mono text-[10px] uppercase tracking-widest transition-all duration-200 ${
                  isActive
                    ? 'opacity-100 text-sky-200 translate-x-0'
                    : 'opacity-0 translate-x-1 text-slate-400 group-hover:opacity-85 group-hover:translate-x-0'
                }`}
              >
                {dot.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-250 ${
                  isActive
                    ? 'h-2.5 w-2.5 bg-sky-200 shadow-[0_0_10px_rgba(125,211,252,0.85)]'
                    : 'h-1.5 w-1.5 bg-slate-500/55 group-hover:bg-slate-200'
                }`}
              />
            </a>
          );
        })}
      </nav>
    </>
  );
}
