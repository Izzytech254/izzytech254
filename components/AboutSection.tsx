'use client';

import { useEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import { usePrefersReducedMotion } from '@/hooks/useReducedMotion';
import MaskedHeading from './MaskedHeading';

interface WordToken {
  text: string;
  isHighlight: boolean;
}

function tokenizeParagraph(paragraph: string, keywords: string[]): WordToken[] {
  const loweredKeywords = keywords.map((k) => k.toLowerCase());
  const words = paragraph.split(' ');
  return words.map((word) => {
    const clean = word.toLowerCase().replace(/[.,;:!?()]/g, '');
    const isHighlight = loweredKeywords.some(
      (kw) => kw === clean || kw.split(' ').includes(clean)
    );
    return { text: word, isHighlight };
  });
}

export default function AboutSection() {
  const reducedMotion = usePrefersReducedMotion();
  const wrapperRef = useRef<HTMLDivElement>(null);

  const tokenizedParagraphs = useMemo(
    () =>
      PORTFOLIO_DATA.about.paragraphs.map((p) =>
        tokenizeParagraph(p, PORTFOLIO_DATA.about.highlightKeywords)
      ),
    []
  );

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = wrapperRef.current;
    if (!el || reducedMotion) return;

    const words = el.querySelectorAll<HTMLElement>('.scrub-word');
    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        { opacity: 0.18 },
        {
          opacity: 1,
          stagger: 0.04,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top 78%',
            end: 'bottom 52%',
            scrub: 0.6,
          },
        }
      );

      const highlights = el.querySelectorAll<HTMLElement>('.scrub-highlight');
      highlights.forEach((node) => {
        gsap.fromTo(
          node,
          { color: '#0f172a' },
          {
            color: '#059669',
            duration: 0.4,
            scrollTrigger: {
              trigger: node,
              start: 'top 72%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }, wrapperRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="about"
      className="border-b border-slate-200/80 bg-transparent py-24 sm:py-32 px-6 md:px-10"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        <div className="lg:col-span-4 space-y-4">
          <p className="font-mono text-xs font-medium tracking-wider text-[#2563eb]">
            {PORTFOLIO_DATA.about.sectionLabel}
          </p>
          <MaskedHeading
            lines={PORTFOLIO_DATA.about.headingLines}
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-[1.1]"
          />
          <p className="font-mono text-xs text-slate-500 pt-2">
            {PORTFOLIO_DATA.profile.degree} · {PORTFOLIO_DATA.profile.location}
          </p>
        </div>

        <div ref={wrapperRef} className="lg:col-span-8 space-y-8">
          {tokenizedParagraphs.map((tokens, pIdx) => (
            <p
              key={pIdx}
              className="text-xl sm:text-2xl lg:text-[1.75rem] font-medium leading-[1.45] text-slate-900"
            >
              {tokens.map((tok, tIdx) => (
                <span
                  key={`${tok.text}-${tIdx}`}
                  className={`scrub-word inline-block mr-[0.28em] transition-colors ${
                    tok.isHighlight
                      ? reducedMotion
                        ? 'text-[#059669] font-semibold'
                        : 'scrub-highlight font-semibold'
                      : ''
                  }`}
                >
                  {tok.text}
                </span>
              ))}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
