import { ReactNode, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EXPO_OUT } from '../../lib/smoothScroll';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

export function Reveal({
  children,
  className = '',
  delay = 0,
  immediate = false,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        reducedMotion ? { opacity: 0 } : { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: reducedMotion ? 0.25 : 1.2,
          delay,
          ease: EXPO_OUT,
          scrollTrigger: immediate
            ? undefined
            : {
                trigger: el,
                start: 'top 85%',
                once: true,
              },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [delay, immediate, reducedMotion]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
