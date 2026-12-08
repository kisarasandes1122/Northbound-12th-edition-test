import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Pause, Play } from 'lucide-react';
import { SiteContent } from '../content/content';
import { useDocumentVisible } from '../hooks/useDocumentVisible';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { Reveal } from '../components/anim/Reveal';
import { ResponsivePicture } from '../components/common/ResponsivePicture';
import { GenerativeCanvas } from '../components/hero/GenerativeCanvas';

gsap.registerPlugin(ScrollTrigger);

interface NetworkInformationLike {
  saveData?: boolean;
  effectiveType?: string;
}

function prefersConstrainedMedia(): boolean {
  if (typeof navigator === 'undefined') return false;
  const conn = (navigator as Navigator & { connection?: NetworkInformationLike }).connection;
  if (!conn) return false;
  if (conn.saveData) return true;
  return (
    conn.effectiveType === 'slow-2g' || conn.effectiveType === '2g' || conn.effectiveType === '3g'
  );
}

interface VideoBannerProps {
  content: SiteContent;
}

export function VideoBanner({ content }: VideoBannerProps) {
  const { videoBanner } = content;
  const containerRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reducedMotion = useReducedMotion();
  const documentVisible = useDocumentVisible();
  const [inView, setInView] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [videoErrored, setVideoErrored] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [constrained] = useState<boolean>(() => prefersConstrainedMedia());

  const showVideo = !reducedMotion && !constrained && !videoErrored;
  const shouldPlay = showVideo && inView && documentVisible && !userPaused;

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(Boolean(entry?.isIntersecting));
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !showVideo) return;
    if (shouldPlay) {
      void video.play().catch(() => {
        // Autoplay blocked or not yet loaded
      });
    } else {
      video.pause();
    }
  }, [shouldPlay, showVideo]);

  useLayoutEffect(() => {
    const container = containerRef.current;
    const media = mediaRef.current;
    if (!container || !media || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        media,
        { yPercent: -10 },
        {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
            onToggle: (self) => {
              media.style.willChange = self.isActive ? 'transform' : 'auto';
            },
          },
        }
      );
    }, containerRef);

    return () => {
      media.style.willChange = 'auto';
      ctx.revert();
    };
  }, [reducedMotion]);

  return (
    <section
      id="video-banner"
      aria-label={videoBanner.sectionAria}
      className="pb-[96px] lg:pb-[140px]"
    >
      <div className="nb-grid">
        <div
          ref={containerRef}
          className="relative col-span-6 aspect-[4/5] overflow-hidden rounded-[5px] bg-[var(--ink)] sm:aspect-[4/3] lg:col-span-12 lg:aspect-[1.86/1]"
        >
          {/* ParallaxImage-style inner motion container */}
          <div
            ref={mediaRef}
            className={`w-full ${
              reducedMotion ? 'relative h-full' : 'relative -top-[10%] h-[120%]'
            }`}
          >
            {!imgError && (
              <ResponsivePicture
                src={videoBanner.image}
                alt={videoBanner.imageAlt}
                width={1200}
                height={900}
                sizes="(min-width: 1024px) 95vw, 100vw"
                onError={() => setImgError(true)}
                className="block h-full w-full"
                imgClassName="h-full w-full object-cover opacity-85"
              />
            )}

            {showVideo && (
              <video
                ref={videoRef}
                muted
                loop
                playsInline
                preload="none"
                poster="/media/summit-atrium-poster.webp"
                aria-hidden="true"
                onError={() => setVideoErrored(true)}
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-80"
              >
                <source src={videoBanner.videoWebm} type="video/webm" />
                <source src={videoBanner.videoMp4} type="video/mp4" />
              </video>
            )}

            <GenerativeCanvas paused={!inView || userPaused || !documentVisible} />
          </div>

          {/* Dark overlay rgba(37, 37, 37, 0.3) + subtle bottom contrast guard */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10"
            style={{ backgroundColor: 'rgba(37, 37, 37, 0.3)' }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[55%] bg-gradient-to-t from-black/70 via-black/30 to-transparent"
          />

          {/* Top-left h3 + Top-right motion pause button + Bottom-left two paragraphs */}
          <div className="absolute inset-0 z-20 flex flex-col justify-between p-[24px] text-[var(--white)] lg:p-[48px]">
            <div className="flex items-start justify-between gap-[16px]">
              <Reveal>
                <h3 className="type-h3 max-w-[26ch] text-[var(--white)] uppercase">
                  {videoBanner.headline}
                </h3>
              </Reveal>

              {!reducedMotion && (
                <button
                  type="button"
                  onClick={() => setUserPaused((prev) => !prev)}
                  aria-label={userPaused ? videoBanner.videoPlayLabel : videoBanner.videoPauseLabel}
                  aria-pressed={userPaused}
                  className="flex h-[44px] w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/45 text-[var(--white)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  {userPaused ? (
                    <Play size={16} strokeWidth={2} />
                  ) : (
                    <Pause size={16} strokeWidth={2} />
                  )}
                </button>
              )}
            </div>

            <Reveal delay={0.12} className="flex max-w-[56ch] flex-col gap-[14px]">
              <p className="text-[1.8rem] leading-[1.3] text-[var(--white)]">
                {videoBanner.paragraphs[0]}
              </p>
              <p className="text-[1.8rem] leading-[1.3] text-[#e0e0e0]">
                {videoBanner.paragraphs[1]}
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
