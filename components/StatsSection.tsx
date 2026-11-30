'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import { usePrefersReducedMotion } from '@/hooks/useReducedMotion';
import MaskedHeading from './MaskedHeading';

function SlotDigit({
  targetDigit,
  delay,
  reducedMotion,
}: {
  targetDigit: number;
  delay: number;
  reducedMotion: boolean;
}) {
  const stripRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;

    if (reducedMotion) {
      gsap.set(strip, { yPercent: -targetDigit * 10 });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        strip,
        { yPercent: 0 },
        {
          yPercent: -targetDigit * 10,
          duration: 1.35,
          delay,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: strip,
            start: 'top 88%',
            once: true,
          },
        }
      );
    }, stripRef);

    return () => ctx.revert();
  }, [targetDigit, delay, reducedMotion]);

  return (
    <span className="relative inline-block h-[1.05em] overflow-hidden align-top">
      <span ref={stripRef} className="flex flex-col leading-[1.05em] will-change-transform">
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
          <span key={num} className="block h-[1.05em]">
            {num}
          </span>
        ))}
      </span>
    </span>
  );
}

export default function StatsSection() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section className="border-b border-slate-200/80 bg-white/35 py-24 sm:py-28 px-6 md:px-10">
      <div className="mx-auto max-w-7xl space-y-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <p className="font-mono text-xs font-medium tracking-wider text-[#2563eb]">
              {PORTFOLIO_DATA.stats.sectionLabel}
            </p>
            <MaskedHeading
              lines={PORTFOLIO_DATA.stats.headingLines}
              className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-[1.08]"
            />
          </div>
          <p className="max-w-sm font-mono text-xs text-slate-500">
            Verified participation across competitive machine learning, open-source code, and regional tech conferences.
          </p>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 border-y border-slate-200">
          {PORTFOLIO_DATA.stats.items.map((stat, idx) => {
            const digits = String(stat.value).padStart(2, '0').split('').map(Number);
            return (
              <div
                key={stat.id}
                className="flex flex-col justify-between py-8 sm:px-8 first:sm:pl-0 last:sm:pr-0"
              >
                <dt className="font-mono text-xs font-medium text-slate-500">
                  <span className="text-[#2563eb]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>{' '}
                  · {stat.label}
                </dt>
                <dd className="mt-6 flex items-baseline font-display text-5xl sm:text-6xl font-extrabold tracking-tight text-slate-900 tabular-nums">
                  {digits.map((digit, dIdx) => (
                    <SlotDigit
                      key={`${stat.id}-${dIdx}`}
                      targetDigit={digit}
                      delay={idx * 0.1 + dIdx * 0.08}
                      reducedMotion={reducedMotion}
                    />
                  ))}
                  {stat.suffix ? (
                    <span className="ml-1 text-[#059669]">{stat.suffix}</span>
                  ) : null}
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
