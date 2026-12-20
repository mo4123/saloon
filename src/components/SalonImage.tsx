import { useState } from 'react';
import { Scissors } from 'lucide-react';

interface SalonImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fallbackLabel?: string;
}

export function SalonImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  fallbackLabel,
}: SalonImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#201f1f] via-[#1c1b1b] to-[#0e0e0e] text-[#c4c7c7] ${className}`}
      >
        <Scissors className="w-7 h-7 text-[#ebc168] mb-2 opacity-80" aria-hidden="true" />
        {fallbackLabel && (
          <span className="text-xs tracking-wider text-[#c4c7c7] px-4 text-center">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#1c1b1b] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
