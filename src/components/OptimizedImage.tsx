import * as React from "react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { getOptimizedImageUrl, FALLBACK_IMAGE } from "../lib/cloudinary";
import { ImageOff, Loader2 } from "lucide-react";

interface OptimizedImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  containerClassName?: string;
}

export function OptimizedImage({
  src,
  alt,
  width,
  height,
  className = "",
  containerClassName = "",
  ...props
}: OptimizedImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState(false);
  const [optimizedSrc, setOptimizedSrc] = useState<string | null>(null);

  useEffect(() => {
    // Generate optimized URL when src or dimensions change
    if (src) {
      const url = getOptimizedImageUrl(src, { width, height });
      setOptimizedSrc(url);
    } else {
      setOptimizedSrc(FALLBACK_IMAGE);
    }
    setIsLoaded(false);
    setError(false);
  }, [src, width, height]);

  const handleError = () => {
    if (optimizedSrc && optimizedSrc !== FALLBACK_IMAGE) {
      setOptimizedSrc(FALLBACK_IMAGE);
    } else {
      setError(true);
    }
  };

  return (
    <div 
      className={`relative overflow-hidden ${containerClassName}`}
      style={{ width: width || '100%', height: height || '100%' }}
    >
      <AnimatePresence>
        {(!isLoaded || !optimizedSrc) && !error && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-white/5 animate-pulse flex items-center justify-center z-10 backdrop-blur-sm"
          >
            <Loader2 className="w-6 h-6 text-neon-green animate-spin opacity-50" />
          </motion.div>
        )}
      </AnimatePresence>

      {(error || !optimizedSrc) && optimizedSrc !== null ? (
        <div className="absolute inset-0 bg-zinc-900 flex flex-col items-center justify-center gap-2 text-white/20 border border-white/5 rounded-[inherit]">
          <ImageOff size={24} />
          <span className="text-[10px] uppercase font-black tracking-widest italic">Signal Lost</span>
        </div>
      ) : optimizedSrc ? (
        <motion.img
          src={optimizedSrc}
          alt={alt}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ 
            opacity: isLoaded ? 1 : 0, 
            scale: isLoaded ? 1 : 1.05 
          }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          onLoad={() => setIsLoaded(true)}
          onError={handleError}
          className={`w-full h-full object-cover ${className}`}
          loading="lazy"
          referrerPolicy="no-referrer"
          {...props}
        />
      ) : null}
    </div>
  );
}
