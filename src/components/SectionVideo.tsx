import { useEffect, useRef, useState } from 'react';

interface SectionVideoProps {
  webmSrc: string;
  mp4Src: string;
  posterSrc: string;
  opacityClass?: string;
  scrimClass?: string;
  sticky?: boolean;
}

export default function SectionVideo({
  webmSrc,
  mp4Src,
  posterSrc,
  opacityClass = 'opacity-62',
  scrimClass = 'bg-[#04070d]/48',
  sticky = true,
}: SectionVideoProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReduced(mq.matches);
    const onChange = () => setPrefersReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const video = videoRef.current;
    if (!wrapper || !video || prefersReduced) return;

    // Kick off playback immediately when mounted, then pause when far offscreen
    video.play().catch(() => {});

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
      { threshold: 0.01, rootMargin: '250px 0px' },
    );

    observer.observe(wrapper);
    return () => observer.disconnect();
  }, [prefersReduced]);

  const media = !prefersReduced ? (
    <video
      ref={videoRef}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      poster={posterSrc}
      className={`h-full w-full object-cover brightness-[0.56] saturate-[0.48] contrast-[1.05] ${opacityClass}`}
    >
      <source src={webmSrc} type="video/webm" />
      <source src={mp4Src} type="video/mp4" />
    </video>
  ) : (
    <img
      src={posterSrc}
      alt=""
      className={`h-full w-full object-cover brightness-[0.56] saturate-[0.48] contrast-[1.05] ${opacityClass}`}
    />
  );

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-clip"
    >
      <div className={sticky ? 'sticky top-0 h-[100svh] w-full overflow-hidden' : 'h-full w-full overflow-hidden'}>
        {media}
        {/* Single clean dark scrim for text contrast without hiding the galaxy video */}
        <div className={`absolute inset-0 ${scrimClass}`} />
        {/* Soft vignette edges */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_80%_at_50%_50%,transparent_25%,rgba(4,7,13,0.68)_100%)]" />
      </div>

      {/* Seamless top & bottom edge melts connecting sections */}
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#04070d] to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#04070d] to-transparent" />
    </div>
  );
}
