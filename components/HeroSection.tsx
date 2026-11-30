'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import { usePrefersReducedMotion } from '@/hooks/useReducedMotion';
import MagneticButton from './MagneticButton';
import ResilientImage from './ResilientImage';

interface HeroSectionProps {
  loaderDone: boolean;
}

export default function HeroSection({ loaderDone }: HeroSectionProps) {
  const reducedMotion = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const accentPathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (!loaderDone) return;
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    if (!section) return;

    const words = section.querySelectorAll('.hero-word');
    const fadeNodes = section.querySelectorAll('.hero-fade');
    const cards = section.querySelectorAll('.hero-collage-card');
    const photos = section.querySelectorAll('.hero-collage-img');
    const path = accentPathRef.current;

    if (reducedMotion) {
      gsap.set([words, fadeNodes, cards], {
        opacity: 1,
        yPercent: 0,
        rotate: 0,
        scale: 1,
        clipPath: 'inset(0% 0% 0% 0%)',
      });
      gsap.set(photos, { scale: 1 });
      if (path) {
        gsap.set(path, { strokeDashoffset: 0 });
      }
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.fromTo(
        words,
        { yPercent: 112, rotate: 2.5, opacity: 0 },
        { yPercent: 0, rotate: 0, opacity: 1, duration: 0.9, stagger: 0.06 }
      )
        .fromTo(
          fadeNodes,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, stagger: 0.09 },
          '-=0.55'
        )
        .fromTo(
          cards,
          { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.9 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: 1.05,
            stagger: 0.14,
            ease: 'expo.out',
          },
          '-=0.75'
        )
        .fromTo(
          photos,
          { scale: 1.18 },
          { scale: 1, duration: 1.4, stagger: 0.14, ease: 'expo.out' },
          '<'
        );

      if (path) {
        const length = path.getTotalLength();
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
        tl.to(
          path,
          { strokeDashoffset: 0, duration: 0.85, ease: 'power3.inOut' },
          '-=1.0'
        );
      }

      cards.forEach((card, idx) => {
        const speed = Number((card as HTMLElement).dataset.speed || 1);

        gsap.to(card, {
          yPercent: -14 * speed,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });

        gsap.to(card, {
          y: `+=${idx % 2 === 0 ? -8 : 8}`,
          duration: 4.2 + idx * 0.5,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [loaderDone, reducedMotion]);

  useEffect(() => {
    if (reducedMotion || !stageRef.current) return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;

    const inners = Array.from(
      stageRef.current.querySelectorAll<HTMLElement>('.hero-collage-inner')
    );

    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;

      inners.forEach((inner, idx) => {
        const depth = ((idx % 4) + 1) * 4.5;
        gsap.to(inner, {
          x: nx * depth,
          y: ny * depth,
          duration: 0.7,
          ease: 'power3.out',
        });
      });
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [reducedMotion]);

  const items = PORTFOLIO_DATA.hero.collage;

  const renderCollagePhoto = (
    item: (typeof items)[number],
    aspectClass: string,
    positionClass: string
  ) => (
    <div
      data-speed={item.speed}
      data-cursor="view"
      className={`hero-collage-card pointer-events-auto overflow-hidden ${positionClass}`}
    >
      <div className={`relative w-full overflow-hidden bg-slate-900/5 ${aspectClass}`}>
        <div className="hero-collage-inner group absolute -inset-6 overflow-hidden will-change-transform">
          <ResilientImage
            src={item.src}
            alt={item.alt}
            title={item.caption}
            loading="eager"
            className="hero-collage-img h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div
            aria-hidden="true"
            className="anime-speed-streak pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
          <span className="pointer-events-none absolute top-4 left-4 h-3 w-3 border-t-2 border-l-2 border-[#2563eb] opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
          <span className="pointer-events-none absolute bottom-4 right-4 h-3 w-3 border-b-2 border-r-2 border-[#10b981] opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
          <span className="pointer-events-none absolute bottom-4 left-4 right-8 truncate font-mono text-[11px] font-medium text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            {item.caption}
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative overflow-hidden border-b border-slate-200/80 bg-transparent pt-[var(--nav-h)] pb-10 lg:flex lg:min-h-[100svh] lg:items-center lg:pb-0"
      aria-labelledby="hero-title"
    >
      {/* Left-Aligned Monumental Editorial Typography Column (Web3Privacy structure) */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-[var(--gutter)] pt-10 sm:pt-14 lg:pt-0">
        <div className="flex flex-col gap-7 sm:gap-9 lg:max-w-[40vw]">
          <p className="hero-fade font-mono text-xs font-medium tracking-wide text-[#2563eb]">
            {PORTFOLIO_DATA.hero.kicker}
          </p>

          <h1
            id="hero-title"
            className="font-display text-[clamp(44px,min(6.4vw,11.5vh),112px)] font-extrabold tracking-[-0.025em] leading-[0.96] text-slate-900"
          >
            {PORTFOLIO_DATA.hero.headlineLines.map((line, lineIdx) => {
              const words = line.split(' ');
              return (
                <span key={`${line}-${lineIdx}`} className="block">
                  {words.map((word, wordIdx) => {
                    const isAccent = word === PORTFOLIO_DATA.hero.accentWord;
                    return (
                      <span
                        key={`${word}-${wordIdx}`}
                        className="relative mr-[0.22em] inline-block overflow-hidden pb-[0.1em] -mb-[0.1em] align-top"
                      >
                        <span
                          className={`hero-word inline-block origin-left will-change-transform ${
                            isAccent
                              ? 'bg-gradient-to-r from-[#2563eb] to-[#059669] bg-clip-text text-transparent'
                              : ''
                          }`}
                        >
                          {word}
                        </span>
                        {isAccent ? (
                          <svg
                            viewBox="0 0 220 20"
                            fill="none"
                            aria-hidden="true"
                            className="pointer-events-none absolute -bottom-0.5 left-0 h-3.5 w-full sm:h-4"
                          >
                            <defs>
                              <linearGradient
                                id="heroStrokeGrad"
                                x1="0"
                                y1="0"
                                x2="220"
                                y2="0"
                                gradientUnits="userSpaceOnUse"
                              >
                                <stop offset="0%" stopColor="#2563eb" />
                                <stop offset="100%" stopColor="#10b981" />
                              </linearGradient>
                            </defs>
                            <path
                              ref={accentPathRef}
                              d="M3 14 C 55 4, 155 4, 217 12"
                              stroke="url(#heroStrokeGrad)"
                              strokeWidth="4"
                              strokeLinecap="round"
                            />
                          </svg>
                        ) : null}
                      </span>
                    );
                  })}
                </span>
              );
            })}
          </h1>

          <p className="hero-fade max-w-[600px] text-[clamp(17px,1.3vw,19px)] leading-relaxed text-slate-600 lg:max-w-[min(540px,36vw)]">
            {PORTFOLIO_DATA.hero.subcopy}
          </p>

          <div className="hero-fade flex flex-wrap items-center gap-x-8 gap-y-5">
            <MagneticButton
              label={PORTFOLIO_DATA.hero.primaryCta.label}
              hoverLabel={PORTFOLIO_DATA.hero.primaryCta.hoverLabel}
              href={PORTFOLIO_DATA.hero.primaryCta.href}
              variant="primary"
            />
            <MagneticButton
              label={PORTFOLIO_DATA.hero.secondaryCta.label}
              hoverLabel={PORTFOLIO_DATA.hero.secondaryCta.hoverLabel}
              href={PORTFOLIO_DATA.hero.secondaryCta.href}
              variant="outline"
            />
          </div>
        </div>
      </div>

      {/* Right Full-Bleed Overlapping Collage Stage (Exact Web3Privacy Arrangement & Sizing) */}
      <div
        ref={stageRef}
        className="pointer-events-none relative mt-16 h-[98vw] sm:h-[88vw] lg:absolute lg:inset-0 lg:mt-0 lg:h-auto"
      >
        {/* Photo 1: Dominant Landscape Anchor (40vw desktop / full-bleed mobile) */}
        {items[0]
          ? renderCollagePhoto(
              items[0],
              'aspect-[1448/1086]',
              'absolute left-0 top-0 w-full z-[1] lg:left-auto lg:right-[5vw] lg:top-[calc(var(--nav-h)+7vh)] lg:w-[40vw]'
            )
          : null}

        {/* Photo 2: Portrait Overlap Bottom-Left (17vw desktop / 46vw mobile) */}
        {items[1]
          ? renderCollagePhoto(
              items[1],
              'aspect-[4/5]',
              'absolute bottom-0 left-[4vw] w-[46vw] z-[2] lg:bottom-[9vh] lg:left-[47vw] lg:w-[17vw]'
            )
          : null}

        {/* Photo 3: Square Accent Overlap Top-Right (10vw desktop / 28vw mobile) */}
        {items[2]
          ? renderCollagePhoto(
              items[2],
              'aspect-square',
              'absolute -top-[7vw] right-[5vw] w-[28vw] z-[3] lg:right-[2vw] lg:top-[calc(var(--nav-h)+1vh)] lg:w-[10vw]'
            )
          : null}

        {/* Photo 4: Landscape Overlap Bottom-Right (14vw desktop) */}
        {items[3]
          ? renderCollagePhoto(
              items[3],
              'aspect-[1448/1086]',
              'absolute hidden z-[4] lg:bottom-[5vh] lg:right-[7vw] lg:block lg:w-[14vw]'
            )
          : null}
      </div>
    </section>
  );
}
