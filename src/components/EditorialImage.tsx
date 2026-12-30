import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ImageOff } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  srcSet?: string;
  sizes?: string;
  fallbackSrc?: string;
  blurDataUrl?: string;
  width?: number;
  height?: number;
  alt: string;
  className?: string;
  imgClassName?: string;
  aspectClass?: string;
  priority?: boolean;
  revealDelay?: number;
}

export function EditorialImage({
  src,
  srcSet,
  sizes = '(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw',
  fallbackSrc,
  blurDataUrl,
  width,
  height,
  alt,
  className = '',
  imgClassName = '',
  aspectClass = 'aspect-[4/3]',
  priority = false,
  revealDelay = 0,
}: EditorialImageProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [usedFallback, setUsedFallback] = useState(false);
  const [hasError, setHasError] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [src, usedFallback]);

  const handleError = () => {
    if (!usedFallback && fallbackSrc) {
      setUsedFallback(true);
      setLoaded(false);
    } else {
      setHasError(true);
    }
  };

  return (
    <motion.div
      initial={
        shouldReduceMotion
          ? { opacity: 1 }
          : { opacity: 0, clipPath: 'inset(6% 0% 0% 0%)' }
      }
      whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.85,
        delay: shouldReduceMotion ? 0 : revealDelay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`relative overflow-hidden bg-[#E5E2DC] ${aspectClass} ${className}`}
    >
      {/* Instant inline blurred LQIP preview while crisp WebP loads */}
      {blurDataUrl && !hasError && (
        <img
          src={blurDataUrl}
          alt=""
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover blur-lg transition-opacity duration-700 ease-out ${
            loaded ? 'opacity-0' : 'opacity-100'
          }`}
        />
      )}

      {hasError ? (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[#E5E2DC] p-6 text-center text-[#5D5B56]">
          <ImageOff className="h-5 w-5 opacity-60" strokeWidth={1.5} />
          <span className="max-w-[220px] text-xs tracking-wide">{alt}</span>
        </div>
      ) : (
        <img
          ref={imgRef}
          src={usedFallback && fallbackSrc ? fallbackSrc : src}
          srcSet={usedFallback ? undefined : srcSet}
          sizes={usedFallback ? undefined : sizes}
          width={width}
          height={height}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding={priority ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={handleError}
          className={`relative h-full w-full object-cover transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.045] ${
            loaded || shouldReduceMotion ? 'opacity-100' : 'opacity-0'
          } ${imgClassName}`}
        />
      )}
    </motion.div>
  );
}
