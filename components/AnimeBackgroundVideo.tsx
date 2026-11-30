'use client';

import { useState } from 'react';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import { usePrefersReducedMotion } from '@/hooks/useReducedMotion';

export default function AnimeBackgroundVideo() {
  const reducedMotion = usePrefersReducedMotion();
  const [videoFailed, setVideoFailed] = useState(false);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-white"
    >
      {reducedMotion || videoFailed ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={PORTFOLIO_DATA.backgroundVideo.poster}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover opacity-20 saturate-125"
        />
      ) : (
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster={PORTFOLIO_DATA.backgroundVideo.poster}
          onError={() => setVideoFailed(true)}
          className="h-full w-full object-cover opacity-35 saturate-125"
        >
          <source src={PORTFOLIO_DATA.backgroundVideo.src} type="video/mp4" />
        </video>
      )}

      {/* Calibrated light-canvas veil preserving WCAG >= 4.5:1 dark text contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/75 via-white/70 to-white/82" />
    </div>
  );
}
