import { useState } from 'react';
import { Flower2 } from 'lucide-react';

interface SunflowerFrameProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fallbackTitle?: string;
}

export function SunflowerFrame({
  src,
  alt,
  className = '',
  imgClassName = 'h-full w-full object-cover',
  fallbackTitle = 'Kajuu',
}: SunflowerFrameProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#FDECE0] via-[#F7DFC8] to-[#F5E2BA] text-[#6B564C] ${className}`}
        role="img"
        aria-label={alt}
      >
        <Flower2 className="mb-2 h-10 w-10 text-[#C98E1F]" strokeWidth={1.5} />
        <span className="font-display text-lg text-[#2D221D]">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#FDECE0] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        className={imgClassName}
        onError={() => setHasError(true)}
      />
    </div>
  );
}
