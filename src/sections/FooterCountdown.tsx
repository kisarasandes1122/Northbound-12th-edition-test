import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { SiteContent } from '../content/content';
import { useDocumentVisible } from '../hooks/useDocumentVisible';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { Reveal } from '../components/anim/Reveal';

interface FooterCountdownProps {
  content: SiteContent;
}

export interface CountdownState {
  finished: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export function getRemaining(targetIso: string, nowMs: number = Date.now()): CountdownState {
  const targetMs = new Date(targetIso).getTime();
  const diff = targetMs - nowMs;
  if (Number.isNaN(targetMs) || diff <= 0) {
    return { finished: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { finished: false, days, hours, minutes, seconds };
}

const DRIFTING_ORBS = [
  {
    id: 'orb-1',
    size: 280,
    top: '8%',
    left: '6%',
    color: 'rgba(255, 232, 120, 0.34)',
    dx: 40,
    dy: 28,
    dur: 9,
  },
  {
    id: 'orb-2',
    size: 340,
    top: '18%',
    left: '62%',
    color: 'rgba(255, 92, 166, 0.30)',
    dx: -48,
    dy: 34,
    dur: 11,
  },
  {
    id: 'orb-3',
    size: 240,
    top: '54%',
    left: '18%',
    color: 'rgba(255, 162, 77, 0.32)',
    dx: 36,
    dy: -32,
    dur: 8.5,
  },
  {
    id: 'orb-4',
    size: 310,
    top: '48%',
    left: '72%',
    color: 'rgba(255, 255, 255, 0.22)',
    dx: -38,
    dy: -26,
    dur: 12,
  },
  {
    id: 'orb-5',
    size: 220,
    top: '28%',
    left: '38%',
    color: 'rgba(237, 99, 57, 0.35)',
    dx: 30,
    dy: 44,
    dur: 10,
  },
  {
    id: 'orb-6',
    size: 260,
    top: '70%',
    left: '46%',
    color: 'rgba(255, 71, 204, 0.28)',
    dx: -42,
    dy: -24,
    dur: 9.5,
  },
  {
    id: 'orb-7',
    size: 200,
    top: '6%',
    left: '84%',
    color: 'rgba(255, 224, 150, 0.26)',
    dx: -28,
    dy: 38,
    dur: 13,
  },
];

export function FooterCountdown({ content }: FooterCountdownProps) {
  const { footerCountdown } = content;
  const boxRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const isDocVisible = useDocumentVisible();
  const [isInView, setIsInView] = useState(true);
  const [timeLeft, setTimeLeft] = useState<CountdownState>(() =>
    getRemaining(footerCountdown.targetIso)
  );

  useEffect(() => {
    const box = boxRef.current;
    if (!box || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsInView(entry.isIntersecting);
        }
      },
      { rootMargin: '120px' }
    );
    observer.observe(box);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isDocVisible) return;
    const timer = window.setInterval(() => {
      setTimeLeft(getRemaining(footerCountdown.targetIso));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [footerCountdown.targetIso, isDocVisible]);

  useLayoutEffect(() => {
    const box = boxRef.current;
    if (!box || reducedMotion) return;

    const tl = gsap.timeline({ paused: !isInView || !isDocVisible });
    const ctx = gsap.context(() => {
      const orbs = box.querySelectorAll<HTMLElement>('[data-countdown-orb]');
      orbs.forEach((orb, idx) => {
        const cfg = DRIFTING_ORBS[idx];
        if (!cfg) return;
        tl.to(
          orb,
          {
            x: cfg.dx,
            y: cfg.dy,
            scale: 1.08,
            duration: cfg.dur,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          },
          0
        );
      });
    }, boxRef);

    return () => {
      tl.kill();
      ctx.revert();
    };
  }, [isDocVisible, isInView, reducedMotion]);

  const pad2 = (n: number) => String(n).padStart(2, '0');

  const units = [
    {
      key: 'days',
      value: String(timeLeft.days),
      short: footerCountdown.units.days,
      long: footerCountdown.units.daysLong,
    },
    {
      key: 'hours',
      value: pad2(timeLeft.hours),
      short: footerCountdown.units.hours,
      long: footerCountdown.units.hoursLong,
    },
    {
      key: 'minutes',
      value: pad2(timeLeft.minutes),
      short: footerCountdown.units.minutes,
      long: footerCountdown.units.minutesLong,
    },
    {
      key: 'seconds',
      value: pad2(timeLeft.seconds),
      short: footerCountdown.units.seconds,
      long: footerCountdown.units.secondsLong,
    },
  ];

  return (
    <section
      id="footer-countdown"
      aria-label={footerCountdown.heading}
      className="bg-[var(--bg)] pb-[24px]"
    >
      <div className="nb-grid">
        <div
          ref={boxRef}
          className="relative col-span-6 overflow-hidden rounded-[5px] px-[24px] py-[64px] text-[var(--white)] lg:col-span-12 lg:px-[48px] lg:py-[110px]"
          style={{
            background:
              'linear-gradient(180deg, #a29308 0%, #ac9887 20%, #b28d7d 40%, #c37162 60%, #df4436 82%, #e8372a 100%)',
          }}
        >
          {/* 7 blurred translucent drifting circles (GSAP paused offscreen / hidden, no WebGL) */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            {DRIFTING_ORBS.map((orb) => (
              <div
                key={orb.id}
                data-countdown-orb
                className="absolute rounded-full blur-[48px] lg:blur-[72px]"
                style={{
                  width: `${orb.size}px`,
                  height: `${orb.size}px`,
                  top: orb.top,
                  left: orb.left,
                  backgroundColor: orb.color,
                  willChange: !reducedMotion && isInView && isDocVisible ? 'transform' : 'auto',
                }}
              />
            ))}
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 bg-black/28"
          />

          <div className="relative z-10 flex flex-col items-center text-center">
            <Reveal>
              <h3 className="type-h3 uppercase tracking-[-0.02em] text-[var(--white)]">
                {timeLeft.finished ? footerCountdown.finishedTitle : footerCountdown.heading}
              </h3>
            </Reveal>

            {timeLeft.finished ? (
              <Reveal delay={0.1} className="mt-[32px]">
                <p className="type-h2 uppercase text-[var(--white)]">
                  {footerCountdown.finishedSubtitle}
                </p>
              </Reveal>
            ) : (
              <div className="mt-[48px] grid w-full max-w-[1120px] grid-cols-2 gap-[28px] lg:mt-[64px] lg:grid-cols-4 lg:gap-[24px]">
                {units.map((unit) => (
                  <div
                    key={unit.key}
                    className="flex flex-col items-center border-t border-white/25 pt-[20px]"
                  >
                    <span
                      suppressHydrationWarning
                      className="tabular-nums text-[clamp(4rem,13vw,5.6rem)] leading-[0.85] tracking-[-0.03em] text-[var(--white)] lg:text-[10.5rem]"
                    >
                      {unit.value}
                    </span>
                    <span className="mt-[14px] text-[1.8rem] uppercase tracking-[0.04em] text-[var(--white)]">
                      {unit.short}
                    </span>
                    <span className="type-small mt-[8px] max-w-[24ch] text-white/90">
                      {unit.long}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
