import { useLayoutEffect, useRef } from 'react';
import { EXPO_OUT } from '../../lib/constants';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface ArrowIconProps {
  className?: string;
  size?: number;
  immediate?: boolean;
  strokeWidth?: number;
}

export function ArrowIcon({
  className = '',
  size = 20,
  immediate = false,
  strokeWidth = 2,
}: ArrowIconProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const reducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    const svg = svgRef.current;
    if (!svg || reducedMotion || immediate) return;

    let cancelled = false;
    let ctx: { revert: () => void } | null = null;

    void Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
      ([{ default: gsap }, { ScrollTrigger }]) => {
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);
        const paths = Array.from(svg.querySelectorAll('path'));

        ctx = gsap.context(() => {
          paths.forEach((path) => {
            const length = path.getTotalLength();
            gsap.set(path, {
              strokeDasharray: length,
              strokeDashoffset: length,
            });
          });

          gsap.to(paths, {
            strokeDashoffset: 0,
            duration: 0.9,
            stagger: 0.12,
            ease: EXPO_OUT,
            scrollTrigger: {
              trigger: svg,
              start: 'top 92%',
              once: true,
            },
          });
        }, svgRef);
      }
    );

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [immediate, reducedMotion]);

  const immediateClass = immediate && !reducedMotion ? 'nb-arrow-immediate' : '';

  return (
    <svg
      ref={svgRef}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${immediateClass} ${className}`.trim()}
    >
      <path d="M5 19L19 5" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="square" />
      <path d="M8 5H19V16" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="square" />
    </svg>
  );
}
