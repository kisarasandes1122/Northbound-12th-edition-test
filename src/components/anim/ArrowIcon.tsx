import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EXPO_OUT } from '../../lib/smoothScroll';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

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
    if (!svg || reducedMotion) return;

    const paths = Array.from(svg.querySelectorAll('path'));

    const ctx = gsap.context(() => {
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
        scrollTrigger: immediate
          ? undefined
          : {
              trigger: svg,
              start: 'top 92%',
              once: true,
            },
      });
    }, svgRef);

    return () => ctx.revert();
  }, [immediate, reducedMotion]);

  return (
    <svg
      ref={svgRef}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path
        d="M5 19L19 5"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="square"
      />
      <path
        d="M8 5H19V16"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="square"
      />
    </svg>
  );
}
