import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface ParallaxImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  fallbackTitle?: string;
}

export function ParallaxImage({
  src,
  alt,
  width,
  height,
  className = '',
  imgClassName = '',
  priority = false,
  fallbackTitle,
}: ParallaxImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const reducedMotion = useReducedMotion();
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  useLayoutEffect(() => {
    const container = containerRef.current;
    const img = imgRef.current;
    if (!container || !img || reducedMotion || errored) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 0px)', () => {
        gsap.fromTo(
          img,
          { yPercent: -10 },
          {
            yPercent: 10,
            ease: 'none',
            scrollTrigger: {
              trigger: container,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, [errored, reducedMotion]);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden rounded-[5px] bg-[var(--ink)] ${className}`}
    >
      {!errored ? (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setErrored(true)}
          className={`block w-full object-cover will-change-transform transition-opacity duration-500 ${
            reducedMotion ? 'h-full' : 'relative -top-[10%] h-[120%]'
          } ${loaded ? 'opacity-100' : 'opacity-0'} ${imgClassName}`}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full flex-col justify-between bg-grad-blue p-[24px] text-[var(--white)]"
        >
          <span className="type-small opacity-80">NORTHBOUND 12TH</span>
          <span className="type-h3">{fallbackTitle ?? alt}</span>
        </div>
      )}
    </div>
  );
}
