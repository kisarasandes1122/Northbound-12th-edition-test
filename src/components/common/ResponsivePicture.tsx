import { RefObject } from 'react';

interface ResponsivePictureProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
  imgRef?: RefObject<HTMLImageElement | null>;
  onLoad?: () => void;
  onError?: () => void;
}

const IMAGE_STEM_RE = /\/([^/]+)\.(?:jpe?g|png|webp|avif)$/i;

export function getImageStem(src: string): string | null {
  const match = IMAGE_STEM_RE.exec(src);
  if (!match?.[1]) return null;
  return match[1].replace(/-(?:640|1024|1600)$/, '');
}

export function ResponsivePicture({
  src,
  alt,
  width,
  height,
  sizes,
  priority = false,
  className = '',
  imgClassName = '',
  imgRef,
  onLoad,
  onError,
}: ResponsivePictureProps) {
  const stem = getImageStem(src);

  if (!stem) {
    return (
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding={priority ? 'sync' : 'async'}
        onLoad={onLoad}
        onError={onError}
        className={imgClassName}
      />
    );
  }

  const avifSrcSet = `/media/images/${stem}-640.avif 640w, /media/images/${stem}-1024.avif 1024w, /media/images/${stem}-1600.avif 1600w`;
  const webpSrcSet = `/media/images/${stem}-640.webp 640w, /media/images/${stem}-1024.webp 1024w, /media/images/${stem}-1600.webp 1600w`;
  const jpgSrcSet = `/media/images/${stem}-640.jpg 640w, /media/images/${stem}-1024.jpg 1024w, /media/images/${stem}-1600.jpg 1600w`;

  return (
    <picture className={className}>
      <source type="image/avif" srcSet={avifSrcSet} sizes={sizes} />
      <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
      <img
        ref={imgRef}
        src={`/media/images/${stem}-1024.jpg`}
        srcSet={jpgSrcSet}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding={priority ? 'sync' : 'async'}
        onLoad={onLoad}
        onError={onError}
        className={imgClassName}
      />
    </picture>
  );
}
