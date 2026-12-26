import React, { useState } from 'react';
import { WeftMonogram } from './WeftLogo';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  objectPosition?: string;
  fallbackLabel?: string;
  fallbackMeta?: string;
  style?: React.CSSProperties;
  loading?: 'lazy' | 'eager';
}

export const EditorialImage: React.FC<EditorialImageProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  objectPosition = 'center center',
  fallbackLabel = 'WĒFT® 320 GSM',
  fallbackMeta = 'ARCHIVE SPEC',
  style,
  loading = 'lazy',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative w-full h-full flex flex-col items-center justify-center bg-[#EFE8DA] border border-[#171513]/10 overflow-hidden ${className}`}
        role="img"
        aria-label={alt}
      >
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(23,21,19,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(23,21,19,0.08) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        <WeftMonogram className="w-10 h-10 text-[#171513]/65 mb-3 relative z-10" />
        <span className="font-display font-bold text-xs tracking-[0.04em] text-[#171513] relative z-10 px-4 text-center">
          {fallbackLabel}
        </span>
        <span className="text-[12px] text-[#524C44] mt-1 relative z-10">
          {fallbackMeta}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`w-full h-full object-cover ${imgClassName}`}
      style={{ objectPosition, ...style }}
    />
  );
};
