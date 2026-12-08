import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { ResponsivePicture } from '../common/ResponsivePicture';

gsap.registerPlugin(ScrollTrigger);

interface ParallaxImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  fallbackTitle?: string;
  fallbackBadge?: string;
}

export function ParallaxImage({
  src,
  alt,
  width,
  height,
  sizes = '(min-width: 1024px) 45vw, 100vw',
  className = '',
  imgClassName = '',
  priority = false,
  fallbackTitle,
  fallbackBadge = '',
}: ParallaxImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const reducedMotion = useReducedMotion();
  const [loaded, setLoaded] = useState(priority);
  const [errored, setErrored] = useState(false);

  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [src]);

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
              onToggle: (self) => {
                img.style.willChange = self.isActive ? 'transform' : 'auto';
              },
            },
          }
        );
      });
    }, containerRef);

    return () => {
      img.style.willChange = 'auto';
      ctx.revert();
    };
  }, [errored, reducedMotion]);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden rounded-[5px] bg-[var(--ink)] ${className}`}
    >
      {!errored ? (
        <ResponsivePicture
          imgRef={imgRef}
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          priority={priority}
          onLoad={() => setLoaded(true)}
          onError={() => setErrored(true)}
          className="block h-full w-full"
          imgClassName={`block w-full object-cover transition-opacity duration-500 ${
            reducedMotion ? 'h-full' : 'relative -top-[10%] h-[120%]'
          } ${loaded ? 'opacity-100' : 'opacity-0'} ${imgClassName}`}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full flex-col justify-between bg-grad-blue p-[24px] text-[var(--white)]"
        >
          <span className="type-small opacity-80">{fallbackBadge}</span>
          <span className="type-h3">{fallbackTitle ?? alt}</span>
        </div>
      )}
    </div>
  );
}
