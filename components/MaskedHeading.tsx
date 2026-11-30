'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePrefersReducedMotion } from '@/hooks/useReducedMotion';

interface MaskedHeadingProps {
  lines: string[];
  className?: string;
  as?: 'h1' | 'h2' | 'h3';
}

export default function MaskedHeading({
  lines,
  className = '',
  as: Tag = 'h2',
}: MaskedHeadingProps) {
  const containerRef = useRef<HTMLHeadingElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = containerRef.current;
    if (!el || reducedMotion) return;

    const lineNodes = el.querySelectorAll('.masked-line-inner');
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineNodes,
        { yPercent: 115, rotate: 2.5, opacity: 0 },
        {
          yPercent: 0,
          rotate: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.11,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion, lines]);

  return (
    <Tag ref={containerRef} className={`[text-wrap:balance] ${className}`}>
      {lines.map((line, idx) => (
        <span key={`${line}-${idx}`} className="block overflow-hidden pb-1">
          <span className="masked-line-inner block origin-left will-change-transform">
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
}
