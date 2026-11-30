'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ArrowUpRight } from 'lucide-react';
import { usePrefersReducedMotion } from '@/hooks/useReducedMotion';

interface MagneticButtonProps {
  label: string;
  hoverLabel?: string;
  href?: string;
  onClick?: () => void;
  external?: boolean;
  variant?: 'primary' | 'outline';
  className?: string;
}

export default function MagneticButton({
  label,
  hoverLabel,
  href,
  onClick,
  external = false,
  variant = 'primary',
  className = '',
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement | HTMLButtonElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    gsap.to(ref.current, {
      x: dx * 0.28,
      y: dy * 0.28,
      duration: 0.35,
      ease: 'power3.out',
    });
  };

  const handleMouseLeave = () => {
    if (reducedMotion || !ref.current) return;
    gsap.to(ref.current, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: 'elastic.out(1, 0.4)',
    });
  };

  const baseStyles =
    variant === 'primary'
      ? 'bg-[#2563eb] text-white hover:bg-[#1d4ed8]'
      : 'bg-transparent text-slate-900 border-b-2 border-slate-900 hover:border-[#059669] hover:text-[#059669] px-1';

  const content = (
    <>
      <span className="relative inline-flex h-5 overflow-hidden">
        <span className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
          {label}
        </span>
        <span
          aria-hidden="true"
          className="absolute left-0 top-full inline-block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full"
        >
          {hoverLabel || label}
        </span>
      </span>
      <span className="relative inline-flex h-4 w-4 overflow-hidden">
        <ArrowUpRight
          className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-4 group-hover:-translate-y-4"
          aria-hidden="true"
        />
        <ArrowUpRight
          className="absolute -left-4 top-4 h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-4 group-hover:-translate-y-4"
          aria-hidden="true"
        />
      </span>
    </>
  );

  const sharedClasses = `anime-slash-btn overflow-hidden group relative inline-flex min-h-[44px] items-center justify-center gap-3 px-6 py-3 font-mono text-xs font-semibold tracking-wide transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb] ${baseStyles} ${className}`;

  if (href) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        data-cursor="pointer"
        className={sharedClasses}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type="button"
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-cursor="pointer"
      className={sharedClasses}
    >
      {content}
    </button>
  );
}
