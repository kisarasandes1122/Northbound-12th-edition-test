import { ReactNode, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { CustomEase } from 'gsap/CustomEase';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SNAP_EASE } from '../../lib/constants';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger, CustomEase);
CustomEase.create(SNAP_EASE, '1,0,0.25,0.995');

export type WipeGradient = 'pink' | 'orange' | 'purple';

interface GradientWipeProps {
  children: ReactNode;
  gradient: WipeGradient;
  className?: string;
  delay?: number;
}

const GRADIENT_CLASS: Record<WipeGradient, string> = {
  pink: 'bg-grad-pink',
  orange: 'bg-grad-orange',
  purple: 'bg-grad-purple',
};

export function GradientWipe({ children, gradient, className = '', delay = 0 }: GradientWipeProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    const wrapper = wrapperRef.current;
    const overlay = overlayRef.current;
    if (!wrapper || !overlay) return;

    const ctx = gsap.context(() => {
      if (reducedMotion) {
        gsap.to(overlay, {
          opacity: 0,
          duration: 0.3,
          delay,
          onComplete: () => {
            overlay.style.display = 'none';
          },
          scrollTrigger: {
            trigger: wrapper,
            start: 'top 85%',
            once: true,
          },
        });
        return;
      }

      gsap.fromTo(
        overlay,
        { yPercent: 0, willChange: 'transform' },
        {
          yPercent: 100,
          duration: 1,
          delay,
          ease: SNAP_EASE,
          onComplete: () => {
            overlay.style.willChange = 'auto';
          },
          scrollTrigger: {
            trigger: wrapper,
            start: 'top 85%',
            once: true,
          },
        }
      );
    }, wrapperRef);

    return () => {
      overlay.style.willChange = 'auto';
      ctx.revert();
    };
  }, [delay, reducedMotion]);

  return (
    <div ref={wrapperRef} className={`relative overflow-hidden rounded-[5px] ${className}`}>
      {children}
      <div
        ref={overlayRef}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-10 ${GRADIENT_CLASS[gradient]}`}
      />
    </div>
  );
}
