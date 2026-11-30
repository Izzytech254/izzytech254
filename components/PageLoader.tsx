'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { usePrefersReducedMotion } from '@/hooks/useReducedMotion';

interface PageLoaderProps {
  onComplete: () => void;
}

export default function PageLoader({ onComplete }: PageLoaderProps) {
  const reducedMotion = usePrefersReducedMotion();
  const [done, setDone] = useState(false);
  const [percent, setPercent] = useState(0);

  const topCurtainRef = useRef<HTMLDivElement>(null);
  const bottomCurtainRef = useRef<HTMLDivElement>(null);
  const centerWrapRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (reducedMotion) {
      queueMicrotask(onComplete);
      return;
    }

    const counter = { val: 0 };
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setDone(true);
          onComplete();
        },
      });

      tl.fromTo(
        nameRef.current,
        { yPercent: 110, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.65, ease: 'power4.out' }
      )
        .to(
          counter,
          {
            val: 100,
            duration: 1.15,
            ease: 'power2.inOut',
            onUpdate: () => setPercent(Math.round(counter.val)),
          },
          '<'
        )
        .to(centerWrapRef.current, {
          opacity: 0,
          scale: 0.96,
          duration: 0.3,
          ease: 'power2.in',
        })
        .to(topCurtainRef.current, {
          yPercent: -100,
          duration: 0.72,
          ease: 'power4.inOut',
        })
        .to(
          bottomCurtainRef.current,
          {
            yPercent: 100,
            duration: 0.72,
            ease: 'power4.inOut',
          },
          '<'
        );
    });

    return () => ctx.revert();
  }, [reducedMotion, onComplete]);

  if (done || reducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[80] flex flex-col pointer-events-auto overflow-hidden"
    >
      <div
        ref={topCurtainRef}
        className="flex-1 bg-white border-b border-slate-200"
      />
      <div
        ref={bottomCurtainRef}
        className="flex-1 bg-slate-50 border-t border-slate-200"
      />

      <div
        ref={centerWrapRef}
        className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-5 px-6 text-center"
      >
        <div className="overflow-hidden">
          <span
            ref={nameRef}
            className="inline-block font-display text-2xl sm:text-4xl font-bold tracking-tight text-slate-900"
          >
            ISRAEL NICODEMUS
          </span>
        </div>

        <div className="flex items-center gap-4 font-mono text-xs text-slate-500">
          <span>システム起動 · NAIROBI</span>
          <span className="h-[2px] w-20 rounded-full bg-slate-200 overflow-hidden">
            <span
              className="block h-full bg-gradient-to-r from-[#2563eb] to-[#10b981] transition-all duration-75"
              style={{ width: `${percent}%` }}
            />
          </span>
          <span className="tabular-nums font-semibold text-[#2563eb]">
            {String(percent).padStart(3, '0')}%
          </span>
        </div>
      </div>
    </div>
  );
}
