'use client';

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA, type SkillCategory, type SkillItem } from '@/data/portfolio';
import { usePrefersReducedMotion } from '@/hooks/useReducedMotion';
import MaskedHeading from './MaskedHeading';

const CATEGORIES: SkillCategory[] = [
  'All',
  'Languages',
  'ML & Data',
  'Frontend & Motion',
  'Backend & Ops',
];

interface BubbleState {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

export default function SkillsSection() {
  const reducedMotion = usePrefersReducedMotion();
  const arenaRef = useRef<HTMLDivElement>(null);
  const bubbleRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -9999,
    y: -9999,
    active: false,
  });

  const [activeCategory, setActiveCategory] = useState<SkillCategory>('All');

  const isDesktop = useSyncExternalStore(
    (onStoreChange) => {
      const mql = window.matchMedia('(min-width: 768px)');
      mql.addEventListener('change', onStoreChange);
      return () => mql.removeEventListener('change', onStoreChange);
    },
    () => window.innerWidth >= 768,
    () => false
  );

  const visibleSkills = useMemo(() => {
    if (activeCategory === 'All') return PORTFOLIO_DATA.skills.items;
    return PORTFOLIO_DATA.skills.items.filter(
      (item) => item.category === activeCategory
    );
  }, [activeCategory]);

  const isFreeFloating =
    activeCategory === 'All' && isDesktop && !reducedMotion;

  // Lightweight 60fps floating + cursor-repel physics in "All" free-float mode
  useEffect(() => {
    const arena = arenaRef.current;
    if (!arena || !isFreeFloating) return;

    const items = PORTFOLIO_DATA.skills.items;
    const width = arena.clientWidth;
    const height = arena.clientHeight;
    const cols = 6;
    const cellW = Math.max(140, width / cols);
    const cellH = Math.max(90, height / 3);

    const states: Record<string, BubbleState> = {};
    items.forEach((item, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const baseX = col * cellW + 40 + ((idx * 37) % 36);
      const baseY = row * cellH + 34 + ((idx * 29) % 28);
      states[item.id] = {
        x: Math.min(width - 170, Math.max(16, baseX)),
        y: Math.min(height - 64, Math.max(16, baseY)),
        vx: (idx % 2 === 0 ? 1 : -1) * (0.28 + (idx % 3) * 0.08),
        vy: (idx % 3 === 0 ? 1 : -1) * (0.22 + (idx % 4) * 0.06),
      };
    });

    let rafId = 0;

    const tick = () => {
      const w = arena.clientWidth;
      const h = arena.clientHeight;
      const ptr = pointerRef.current;

      for (const item of items) {
        const st = states[item.id];
        const el = bubbleRefs.current[item.id];
        if (!st || !el) continue;

        const elW = el.offsetWidth || 150;
        const elH = el.offsetHeight || 46;

        // Cursor repulsion
        if (ptr.active) {
          const cx = st.x + elW / 2;
          const cy = st.y + elH / 2;
          const dx = cx - ptr.x;
          const dy = cy - ptr.y;
          const dist = Math.hypot(dx, dy);
          const radius = 140;
          if (dist > 0 && dist < radius) {
            const force = ((radius - dist) / radius) * 1.45;
            st.vx += (dx / dist) * force;
            st.vy += (dy / dist) * force;
          }
        }

        // Subtle damping & gentle drift floor
        st.vx *= 0.985;
        st.vy *= 0.985;
        if (Math.abs(st.vx) < 0.16) st.vx += st.vx >= 0 ? 0.015 : -0.015;
        if (Math.abs(st.vy) < 0.14) st.vy += st.vy >= 0 ? 0.012 : -0.012;

        st.x += st.vx;
        st.y += st.vy;

        // Soft arena bounds
        if (st.x < 12) {
          st.x = 12;
          st.vx = Math.abs(st.vx);
        } else if (st.x > w - elW - 12) {
          st.x = Math.max(12, w - elW - 12);
          st.vx = -Math.abs(st.vx);
        }

        if (st.y < 12) {
          st.y = 12;
          st.vy = Math.abs(st.vy);
        } else if (st.y > h - elH - 12) {
          st.y = Math.max(12, h - elH - 12);
          st.vy = -Math.abs(st.vy);
        }

        el.style.transform = `translate3d(${st.x.toFixed(1)}px, ${st.y.toFixed(1)}px, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isFreeFloating]);

  return (
    <section
      id="skills"
      className="border-b border-slate-200/80 py-24 sm:py-32 px-6 md:px-10 bg-transparent"
    >
      <div className="mx-auto max-w-7xl space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3">
            <p className="font-mono text-xs tracking-wider text-[#2563eb] font-medium">
              {PORTFOLIO_DATA.skills.sectionLabel}
            </p>
            <MaskedHeading
              lines={PORTFOLIO_DATA.skills.headingLines}
              className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-[1.08]"
            />
          </div>

          {/* Unboxed Underlined Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap items-center gap-6 border-b border-slate-200 pb-2"
          >
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  data-cursor="pointer"
                  className={`pb-2 -mb-[9px] border-b-2 font-mono text-xs transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'border-[#2563eb] text-[#2563eb] font-semibold'
                      : 'border-transparent text-slate-500 hover:text-slate-900'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Open Hairline Physics Stage — Unboxed Typography */}
        <div
          ref={arenaRef}
          onPointerMove={(e) => {
            if (!arenaRef.current) return;
            const rect = arenaRef.current.getBoundingClientRect();
            pointerRef.current = {
              x: e.clientX - rect.left,
              y: e.clientY - rect.top,
              active: true,
            };
          }}
          onPointerLeave={() => {
            pointerRef.current.active = false;
          }}
          className={`relative overflow-hidden border-y border-slate-200/80 bg-white/35 transition-[min-height] duration-300 ${
            isFreeFloating ? 'h-[360px]' : 'py-8'
          }`}
        >
          {isFreeFloating ? (
            <>
              <p className="pointer-events-none absolute bottom-3 right-0 font-mono text-[11px] text-slate-400">
                Move cursor to repel · select a category to group
              </p>
              {PORTFOLIO_DATA.skills.items.map((skill: SkillItem) => (
                <div
                  key={skill.id}
                  ref={(el) => {
                    bubbleRefs.current[skill.id] = el;
                  }}
                  onClick={() => setActiveCategory(skill.category)}
                  data-cursor="pointer"
                  className="absolute left-0 top-0 inline-flex items-center gap-2 py-1.5 text-base font-display font-semibold text-slate-900 hover:text-[#2563eb] transition-colors cursor-pointer select-none will-change-transform"
                >
                  <span className="font-mono text-xs text-[#059669]" aria-hidden="true">
                    /
                  </span>
                  <span className="whitespace-nowrap">{skill.name}</span>
                </div>
              ))}
            </>
          ) : (
            <motion.div layout className="flex flex-wrap gap-x-8 gap-y-5">
              {visibleSkills.map((skill) => (
                <motion.div
                  layout
                  key={skill.id}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="inline-flex items-baseline gap-2.5 text-base text-slate-900"
                >
                  <span className="font-mono text-xs text-[#059669]" aria-hidden="true">
                    /
                  </span>
                  <span className="font-display font-semibold">{skill.name}</span>
                  <span className="font-mono text-[11px] text-[#2563eb]">
                    {skill.level}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
