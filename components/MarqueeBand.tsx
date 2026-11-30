'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PORTFOLIO_DATA, type EventItem } from '@/data/portfolio';
import { usePrefersReducedMotion } from '@/hooks/useReducedMotion';
import ResilientImage from './ResilientImage';

interface MarqueeBandProps {
  onSelectEvent: (event: EventItem) => void;
}

export default function MarqueeBand({ onSelectEvent }: MarqueeBandProps) {
  const reducedMotion = usePrefersReducedMotion();
  const tickerTrackRef = useRef<HTMLDivElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);
  const techRef = useRef<HTMLDivElement>(null);

  const [pauseRows, setPauseRows] = useState(false);

  const firstHalf = PORTFOLIO_DATA.events.slice(0, 6);
  const secondHalf = PORTFOLIO_DATA.events.slice(6, 12);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const track = tickerTrackRef.current;
    if (!track || reducedMotion) return;

    let direction = 1;
    let baseTween: gsap.core.Tween | null = null;

    const ctx = gsap.context(() => {
      baseTween = gsap.to(track, {
        xPercent: -50,
        repeat: -1,
        duration: 24,
        ease: 'none',
      });

      ScrollTrigger.create({
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          if (!baseTween) return;
          const vel = self.getVelocity();
          const newDir = vel < 0 ? -1 : 1;
          if (newDir !== direction) {
            direction = newDir;
          }
          const speedBoost = Math.min(4.5, 1 + Math.abs(vel) / 900);
          gsap.to(baseTween, {
            timeScale: direction * speedBoost,
            duration: 0.25,
            overwrite: 'auto',
          });
        },
      });
    }, tickerTrackRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion) return;
    const r1 = row1Ref.current;
    const r2 = row2Ref.current;
    const tech = techRef.current;
    if (!r1 || !r2 || !tech) return;

    const ctx = gsap.context(() => {
      const t1 = gsap.to(r1, {
        xPercent: -50,
        repeat: -1,
        duration: 36,
        ease: 'none',
      });
      const t2 = gsap.fromTo(
        r2,
        { xPercent: -50 },
        { xPercent: 0, repeat: -1, duration: 38, ease: 'none' }
      );
      const t3 = gsap.to(tech, {
        xPercent: -50,
        repeat: -1,
        duration: 28,
        ease: 'none',
      });

      (r1 as HTMLElement & { _tween?: gsap.core.Tween })._tween = t1;
      (r2 as HTMLElement & { _tween?: gsap.core.Tween })._tween = t2;
      (tech as HTMLElement & { _tween?: gsap.core.Tween })._tween = t3;
    });

    return () => ctx.revert();
  }, [reducedMotion]);

  useEffect(() => {
    const r1 = row1Ref.current as (HTMLDivElement & { _tween?: gsap.core.Tween }) | null;
    const r2 = row2Ref.current as (HTMLDivElement & { _tween?: gsap.core.Tween }) | null;
    const scale = pauseRows ? 0.15 : 1;
    if (r1?._tween) gsap.to(r1._tween, { timeScale: scale, duration: 0.35 });
    if (r2?._tween) gsap.to(r2._tween, { timeScale: scale, duration: 0.35 });
  }, [pauseRows]);

  return (
    <section className="overflow-hidden border-b border-slate-200/80 py-14 space-y-12 bg-white/40">
      {/* 1. Velocity-reactive text ticker */}
      <div className="overflow-hidden border-y border-slate-200/80 bg-white/55 py-5">
        <div
          ref={tickerTrackRef}
          className="flex w-max items-center whitespace-nowrap will-change-transform"
        >
          {[0, 1, 2, 3].map((dup) => (
            <span
              key={dup}
              className="pr-8 font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900"
            >
              {PORTFOLIO_DATA.marquees.tickerText.split('·').map((chunk, i) => (
                <span key={i}>
                  {chunk}
                  {i < PORTFOLIO_DATA.marquees.tickerText.split('·').length - 1 ? (
                    <span className={i % 2 === 0 ? 'text-[#2563eb]' : 'text-[#059669]'}>
                      ·
                    </span>
                  ) : null}
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* 2. Opposite-direction borderless photo rows */}
      <div
        className="space-y-4"
        onMouseEnter={() => setPauseRows(true)}
        onMouseLeave={() => setPauseRows(false)}
      >
        <div className="overflow-hidden">
          <div
            ref={row1Ref}
            className="flex w-max items-stretch gap-4 will-change-transform"
          >
            {[...firstHalf, ...firstHalf].map((evt, idx) => (
              <button
                key={`r1-${evt.id}-${idx}`}
                type="button"
                onClick={() => onSelectEvent(evt)}
                data-cursor="view"
                className="group relative h-44 sm:h-52 w-72 sm:w-80 shrink-0 overflow-hidden text-left cursor-pointer"
              >
                <ResilientImage
                  src={evt.coverImage}
                  alt={evt.title}
                  title={evt.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent"
                />
                <div className="absolute bottom-3 left-3.5 right-3.5">
                  <p className="font-mono text-[11px] text-[#34d399]">{evt.date}</p>
                  <p className="truncate font-display text-sm font-bold text-white">
                    {evt.title}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-hidden">
          <div
            ref={row2Ref}
            className="flex w-max items-stretch gap-4 will-change-transform"
          >
            {[...secondHalf, ...secondHalf].map((evt, idx) => (
              <button
                key={`r2-${evt.id}-${idx}`}
                type="button"
                onClick={() => onSelectEvent(evt)}
                data-cursor="view"
                className="group relative h-44 sm:h-52 w-72 sm:w-80 shrink-0 overflow-hidden text-left cursor-pointer"
              >
                <ResilientImage
                  src={evt.coverImage}
                  alt={evt.title}
                  title={evt.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent"
                />
                <div className="absolute bottom-3 left-3.5 right-3.5">
                  <p className="font-mono text-[11px] text-[#60a5fa]">{evt.place}</p>
                  <p className="truncate font-display text-sm font-bold text-white">
                    {evt.title}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 3. Tech stack tag marquee */}
      <div className="overflow-hidden border-t border-slate-200 pt-8">
        <div
          ref={techRef}
          className="flex w-max items-center gap-10 whitespace-nowrap will-change-transform"
        >
          {[...PORTFOLIO_DATA.marquees.techStack, ...PORTFOLIO_DATA.marquees.techStack].map(
            (tech, idx) => (
              <span
                key={`${tech}-${idx}`}
                className="inline-flex items-center gap-3.5 font-mono text-sm sm:text-base font-medium text-slate-700"
              >
                <span
                  className={idx % 2 === 0 ? 'text-[#2563eb]' : 'text-[#059669]'}
                  aria-hidden="true"
                >
                  /
                </span>
                <span>{tech}</span>
              </span>
            )
          )}
        </div>
      </div>
    </section>
  );
}
