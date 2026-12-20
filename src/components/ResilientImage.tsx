import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
}

export function ResilientImage({
  src,
  alt,
  fallbackTitle,
  className = '',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-[#f1f3f4] dark:bg-[#292a2d] text-[#5f6368] dark:text-[#9aa0a6] ${className}`}
      >
        <svg
          className="w-32 h-32 opacity-40"
          viewBox="0 0 160 160"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="80" cy="80" r="62" stroke="currentColor" strokeWidth="1" />
          <ellipse cx="80" cy="80" rx="62" ry="26" stroke="currentColor" strokeWidth="1" />
          <ellipse cx="80" cy="80" rx="26" ry="62" stroke="currentColor" strokeWidth="1" />
          <path d="M18 80 H142 M80 18 V142" stroke="currentColor" strokeWidth="0.75" strokeDasharray="3 3" />
        </svg>
        <span className="mt-3 text-xs font-medium tracking-wide px-4 text-center">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
