'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import { usePrefersReducedMotion } from '@/hooks/useReducedMotion';
import MagneticButton from './MagneticButton';
import ResilientImage from './ResilientImage';

export default function ContactSection() {
  const reducedMotion = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const socialsRef = useRef<HTMLDivElement>(null);
  const footerNameRef = useRef<HTMLDivElement>(null);
  const setupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      if (setupRef.current) {
        gsap.fromTo(
          setupRef.current,
          { y: 28, opacity: 0, scale: 0.96 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: setupRef.current,
              start: 'top 85%',
              once: true,
            },
          }
        );
      }

      if (socialsRef.current) {
        const links = socialsRef.current.querySelectorAll('.social-stagger');
        gsap.fromTo(
          links,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: socialsRef.current,
              start: 'top 88%',
              once: true,
            },
          }
        );
      }

      if (footerNameRef.current) {
        const chars = footerNameRef.current.querySelectorAll('.footer-char');
        gsap.fromTo(
          chars,
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.035,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: footerNameRef.current,
              start: 'top 92%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const letters = PORTFOLIO_DATA.contact.footerWordmark.split('');

  return (
    <footer
      id="contact"
      ref={sectionRef}
      className="relative z-10 overflow-hidden bg-white/45 pt-24 sm:pt-32 pb-10 px-6 md:px-10"
    >
      <div className="relative z-10 mx-auto max-w-7xl space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-10">
          <div className="lg:col-span-7 space-y-6">
            <p className="font-mono text-xs tracking-wider text-[#2563eb] font-medium">
              {PORTFOLIO_DATA.contact.sectionLabel}
            </p>

            <h2 className="font-display text-5xl sm:text-7xl lg:text-[5.75rem] font-extrabold tracking-tight text-slate-900 leading-[0.96] [text-wrap:balance]">
              {PORTFOLIO_DATA.contact.headline}
            </h2>

            <p className="max-w-xl text-base sm:text-lg text-slate-700 leading-relaxed">
              {PORTFOLIO_DATA.contact.subcopy}
            </p>

            <div className="pt-2">
              <MagneticButton
                label={PORTFOLIO_DATA.contact.ctaLabel}
                hoverLabel={PORTFOLIO_DATA.profile.email}
                href={`mailto:${PORTFOLIO_DATA.profile.email}`}
                variant="primary"
              />
            </div>
          </div>

          {/* Character-Free Anime Coding Setup Artwork with HUD Corner Ticks */}
          <div className="lg:col-span-5 flex flex-col items-start lg:items-end">
            <div
              ref={setupRef}
              data-cursor="view"
              className="group relative w-full max-w-md select-none will-change-transform"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <ResilientImage
                  src={PORTFOLIO_DATA.contact.setupImage}
                  alt={PORTFOLIO_DATA.contact.setupAlt}
                  title={PORTFOLIO_DATA.contact.setupCaption}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="anime-speed-streak pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-2.5 left-2.5 h-3.5 w-3.5 border-t-2 border-l-2 border-[#2563eb]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-2.5 right-2.5 h-3.5 w-3.5 border-b-2 border-r-2 border-[#10b981]"
                />
              </div>
              <p className="mt-2.5 font-mono text-[11px] font-semibold tracking-wider text-[#059669] lg:text-right">
                {PORTFOLIO_DATA.contact.setupCaption}
              </p>
            </div>
          </div>
        </div>

        {/* Staggered Magnetic Social Links — Unboxed Hairline Strip */}
        <div
          ref={socialsRef}
          className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 border-y border-slate-200"
        >
          {PORTFOLIO_DATA.profile.socials.map((soc) => (
            <a
              key={soc.label}
              href={soc.url}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="pointer"
              className="social-stagger group flex items-center justify-between py-6 sm:px-6 first:sm:pl-0 last:sm:pr-0 transition-colors"
            >
              <div>
                <p className="font-mono text-xs text-slate-600">{soc.label}</p>
                <p className="relative mt-1 inline-block font-display text-lg font-bold text-slate-900 group-hover:text-[#2563eb] transition-colors">
                  <span>{soc.handle}</span>
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-[#059669] transition-transform duration-300 group-hover:scale-x-100"
                  />
                </p>
              </div>
              <ArrowUpRight
                className="h-5 w-5 text-slate-400 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#2563eb]"
                aria-hidden="true"
              />
            </a>
          ))}
        </div>

        {/* Letter-by-letter Giant Footer Name */}
        <div className="space-y-6 pt-4">
          <div
            ref={footerNameRef}
            aria-label={PORTFOLIO_DATA.contact.footerWordmark}
            className="overflow-hidden font-display text-[10vw] sm:text-[8.2vw] font-extrabold tracking-tighter leading-none text-slate-900 select-none whitespace-nowrap"
          >
            {letters.map((char, idx) => (
              <span
                key={`${char}-${idx}`}
                className="footer-char inline-block will-change-transform"
              >
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-xs text-slate-600">
            <p>
              {PORTFOLIO_DATA.profile.name} · {PORTFOLIO_DATA.profile.role} ·{' '}
              {PORTFOLIO_DATA.profile.location}
            </p>
            <p className="text-[#059669] font-medium">
              {PORTFOLIO_DATA.profile.availability}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
