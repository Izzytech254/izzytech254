'use client';

import { useState } from 'react';
import { Camera } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export default function ResilientImage({
  src,
  alt,
  title,
  className = '',
  loading = 'lazy',
}: ResilientImageProps) {
  const [erroredSrc, setErroredSrc] = useState<string | null>(null);
  const hasError = !src || erroredSrc === src;

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-3 bg-slate-100 bg-[radial-gradient(circle_at_top,_rgba(37,99,235,0.08),_transparent_65%)] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 shadow-xs">
          <Camera className="h-5 w-5" aria-hidden="true" />
        </div>
        <div className="max-w-xs space-y-1">
          <p className="font-mono text-xs text-slate-500">Image unavailable</p>
          {title ? (
            <p className="text-sm font-medium text-slate-800 line-clamp-2">{title}</p>
          ) : null}
        </div>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setErroredSrc(src)}
      className={className}
    />
  );
}
