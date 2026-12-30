import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ImageOff } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  aspectClass?: string;
  priority?: boolean;
  revealDelay?: number;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  aspectClass = 'aspect-[4/3]',
  priority = false,
  revealDelay = 0,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={
        shouldReduceMotion
          ? { opacity: 1 }
          : { opacity: 0, clipPath: 'inset(8% 0% 0% 0%)' }
      }
      whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.85,
        delay: shouldReduceMotion ? 0 : revealDelay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`relative overflow-hidden bg-[#E5E2DC] ${aspectClass} ${className}`}
    >
      {hasError ? (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[#E5E2DC] p-6 text-center text-[#5D5B56]">
          <ImageOff className="h-5 w-5 opacity-60" strokeWidth={1.5} />
          <span className="max-w-[220px] text-xs tracking-wide">{alt}</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] ${imgClassName}`}
        />
      )}
    </motion.div>
  );
}
