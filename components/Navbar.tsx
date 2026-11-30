'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import { usePrefersReducedMotion } from '@/hooks/useReducedMotion';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Archive', href: '#gallery' },
  { label: 'Projects', href: '#projects' },
  { label: 'Journey', href: '#journey' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const reducedMotion = usePrefersReducedMotion();
  const headerRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const header = headerRef.current;
    const progress = progressRef.current;
    if (!header || !progress) return;

    let lastY = window.scrollY;
    let hidden = false;

    const handleScroll = () => {
      const currentY = window.scrollY;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, currentY / maxScroll)) : 0;

      gsap.set(progress, { scaleX: ratio });

      if (reducedMotion || mobileOpen) return;

      if (currentY > 140 && currentY > lastY + 8 && !hidden) {
        hidden = true;
        gsap.to(header, {
          y: -110,
          opacity: 0,
          duration: 0.32,
          ease: 'power3.out',
        });
      } else if ((currentY < lastY - 8 || currentY < 90) && hidden) {
        hidden = false;
        gsap.to(header, {
          y: 0,
          opacity: 1,
          duration: 0.36,
          ease: 'power3.out',
        });
      }
      lastY = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [reducedMotion, mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [mobileOpen]);

  return (
    <>
      {/* Editorial Full-Width Top Navigation Bar (matching Web3Privacy hairline structure) */}
      <header
        ref={headerRef}
        className="fixed top-0 inset-x-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-[var(--gutter)] h-[var(--nav-h)]">
          {/* Zone 1: Wordmark */}
          <a
            href="#hero"
            data-cursor="pointer"
            className="font-display text-sm sm:text-base font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 hover:text-[#2563eb] transition-colors"
          >
            {PORTFOLIO_DATA.profile.handle}
          </a>

          {/* Zone 2: Clean single-line links */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-8 text-sm font-medium text-slate-600"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                data-cursor="pointer"
                className="group relative py-1 whitespace-nowrap shrink-0 hover:text-slate-950 transition-colors"
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-[#2563eb] transition-transform duration-300 ease-out group-hover:scale-x-100"
                />
              </a>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Toggle */}
          <div className="flex items-center gap-4 shrink-0">
            <a
              href="#contact"
              data-cursor="pointer"
              className="group hidden sm:inline-flex items-center gap-2 font-mono text-[13px] font-semibold tracking-wide text-[#2563eb] hover:text-[#059669] transition-colors whitespace-nowrap shrink-0"
            >
              <span className="relative inline-flex h-5 overflow-hidden">
                <span className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
                  Let&apos;s Talk
                </span>
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-full inline-block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full"
                >
                  Let&apos;s Talk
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
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center text-slate-900 hover:text-[#2563eb] lg:hidden cursor-pointer"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Hairline Scroll Progress Track */}
        <div className="h-[2px] w-full bg-slate-100">
          <div
            ref={progressRef}
            aria-hidden="true"
            className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-[#2563eb] to-[#10b981]"
          />
        </div>
      </header>

      {/* Fullscreen Light Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            key="mobile-nav"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="fixed inset-0 z-50 flex flex-col justify-between bg-white p-6 sm:p-10"
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <span className="font-display text-lg font-bold text-slate-900">
                {PORTFOLIO_DATA.profile.handle}
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center text-slate-900 hover:text-[#2563eb] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav className="flex flex-col gap-4 py-8">
              {NAV_LINKS.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{
                    duration: 0.35,
                    delay: idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 hover:text-[#2563eb] transition-colors"
                >
                  <span className="mr-4 font-mono text-sm font-medium text-[#059669]">
                    0{idx + 1}
                  </span>
                  {item.label}
                </motion.a>
              ))}
            </nav>

            <div className="flex flex-wrap items-center gap-6 border-t border-slate-200 pt-5 font-mono text-xs text-slate-500">
              {PORTFOLIO_DATA.profile.socials.map((soc) => (
                <a
                  key={soc.label}
                  href={soc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#2563eb] transition-colors"
                >
                  {soc.label}
                </a>
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
