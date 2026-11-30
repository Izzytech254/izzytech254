'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Trophy } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import { usePrefersReducedMotion } from '@/hooks/useReducedMotion';
import MaskedHeading from './MaskedHeading';

export default function CompetitionsSection() {
  const reducedMotion = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track || reducedMotion) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 768px)', () => {
      const getScrollAmount = () =>
        Math.max(0, track.scrollWidth - window.innerWidth + 120);

      gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 0.85,
          invalidateOnRefresh: true,
          end: () => `+=${getScrollAmount()}`,
        },
      });
    });

    return () => mm.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="competitions"
      className="overflow-hidden border-b border-slate-200/80 py-20 sm:py-24 bg-white/35"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10 mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div className="space-y-3">
          <p className="font-mono text-xs tracking-wider text-[#2563eb] font-medium">
            {PORTFOLIO_DATA.competitions.sectionLabel}
          </p>
          <MaskedHeading
            lines={PORTFOLIO_DATA.competitions.headingLines}
            className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-[1.08]"
          />
        </div>
        <p className="font-mono text-xs text-slate-500">
          Scroll down to pan through Zindi &amp; Kaggle competition records
        </p>
      </div>

      {/* Horizontal Editorial Track — Unboxed Columns */}
      <div
        ref={trackRef}
        className="flex gap-8 px-6 md:px-10 overflow-x-auto md:overflow-visible no-scrollbar will-change-transform border-t border-slate-200 pt-10"
      >
        {PORTFOLIO_DATA.competitions.items.map((comp, idx) => (
          <article
            key={comp.id}
            className="flex w-[85vw] sm:w-[410px] shrink-0 flex-col justify-between border-l border-slate-200 pl-7 pr-2 first:border-l-0 first:pl-0"
          >
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 font-mono text-xs">
                <span className="inline-flex items-center gap-2 font-medium text-[#2563eb]">
                  <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                  {comp.platform} · {comp.year}
                </span>
                <span className="tabular-nums text-slate-400">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>

              <div className="space-y-2">
                <p className="font-mono text-xs text-slate-500">{comp.domain}</p>
                <h3 className="font-display text-2xl font-bold tracking-tight text-slate-900">
                  {comp.title}
                </h3>
              </div>

              <p className="text-sm leading-relaxed text-slate-600">{comp.summary}</p>
            </div>

            <div className="mt-8 space-y-4 border-t border-slate-100 pt-5">
              <div className="flex items-baseline justify-between font-mono">
                <span className="text-lg font-bold text-[#059669] tabular-nums">
                  {comp.rank}
                </span>
                <span className="text-xs text-slate-600 tabular-nums">
                  {comp.metric}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3">
                <p className="truncate font-mono text-[11px] text-slate-400">
                  {comp.stack.join(' · ')}
                </p>
                <a
                  href={comp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="pointer"
                  className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-medium text-slate-900 hover:text-[#2563eb] transition-colors"
                >
                  <span>Platform</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
