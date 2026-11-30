'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, GitFork, Star, X } from 'lucide-react';
import { PORTFOLIO_DATA, type ProjectItem } from '@/data/portfolio';
import { usePrefersReducedMotion } from '@/hooks/useReducedMotion';
import MaskedHeading from './MaskedHeading';
import ResilientImage from './ResilientImage';

interface ProjectCardProps {
  project: ProjectItem;
  isPinned: boolean;
  onTogglePin: () => void;
  reducedMotion: boolean;
}

function ProjectCard({
  project,
  isPinned,
  onTogglePin,
  reducedMotion,
}: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el || reducedMotion || isPinned) return;
    const rect = el.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    const rotY = ((px - 50) / 50) * 5;
    const rotX = -((py - 50) / 50) * 5;
    gsap.to(el, {
      rotateX: rotX,
      rotateY: rotY,
      transformPerspective: 1000,
      duration: 0.35,
      ease: 'power3.out',
    });
  };

  const handleMouseLeave = () => {
    if (reducedMotion || !cardRef.current) return;
    gsap.to(cardRef.current, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.5,
      ease: 'power3.out',
    });
  };

  return (
    <motion.div
      layout
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`project-card group relative border-t pt-6 pb-8 transition-colors will-change-transform ${
        isPinned
          ? 'md:col-span-2 lg:col-span-2 border-[#2563eb]'
          : 'border-slate-200 hover:border-[#2563eb]'
      }`}
    >
      <div className="flex h-full flex-col bg-transparent">
        <button
          type="button"
          onClick={onTogglePin}
          data-cursor="pointer"
          className="flex flex-1 flex-col text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb]"
        >
          <div className="relative h-52 w-full overflow-hidden">
            <ResilientImage
              src={project.previewImage}
              alt={`${project.name} repository preview`}
              title={project.name}
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="anime-speed-streak pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-2.5 left-2.5 h-3 w-3 border-t-2 border-l-2 border-[#2563eb] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-2.5 right-2.5 h-3 w-3 border-b-2 border-r-2 border-[#10b981] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
            />
          </div>

          <div className="flex flex-1 flex-col justify-between pt-5 space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-3 font-mono text-[11px]">
                <span className="text-[#2563eb] font-medium">{project.language}</span>
                <span className="text-[#059669] font-medium">
                  {isPinned ? 'Pinned' : 'Inspect'}
                </span>
              </div>
              <h3 className="font-display text-xl font-bold tracking-tight text-slate-900 group-hover:text-[#2563eb] transition-colors">
                {project.name}
              </h3>
              <p className="text-sm leading-relaxed text-slate-600">
                {project.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3 font-mono text-xs text-slate-500">
              <div className="flex items-center gap-4 tabular-nums">
                <span className="inline-flex items-center gap-1.5">
                  <Star className="h-3.5 w-3.5 text-[#059669]" aria-hidden="true" />
                  {project.stars}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <GitFork className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  {project.forks}
                </span>
              </div>
              <span className="tabular-nums text-slate-400">{project.updatedAt}</span>
            </div>
          </div>
        </button>

        {/* Pinned Expanding Detail Panel — Unboxed Hairline Extension */}
        <AnimatePresence initial={false}>
          {isPinned ? (
            <motion.div
              key="pinned-detail"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden border-t border-[#2563eb]/30 mt-5 pt-5"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <p className="font-mono text-xs text-[#2563eb] font-medium">
                      Architecture &amp; Notes
                    </p>
                    <p className="text-sm leading-relaxed text-slate-700">
                      {project.details}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onTogglePin}
                    aria-label={`Collapse ${project.name} details`}
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center text-slate-500 hover:text-[#2563eb] cursor-pointer"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <p className="font-mono text-xs text-slate-500">
                    {project.topics.join(' · ')}
                  </p>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="pointer"
                    className="group/link relative inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#2563eb] py-1"
                  >
                    <span>Open on GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-[#059669] transition-transform duration-300 group-hover/link:scale-x-100"
                    />
                  </a>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export default function ProjectsSection({
  initialProjects,
  initialSource,
}: {
  initialProjects: ProjectItem[];
  initialSource: 'github' | 'fallback';
}) {
  const reducedMotion = usePrefersReducedMotion();
  const gridRef = useRef<HTMLDivElement>(null);

  const [projects, setProjects] = useState<ProjectItem[]>(initialProjects);
  const [source, setSource] = useState<'github' | 'fallback'>(initialSource);
  const [pinnedId, setPinnedId] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/github')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data?.projects?.length) {
          setProjects(data.projects);
          setSource(data.source);
        }
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const grid = gridRef.current;
    if (!grid || reducedMotion) return;

    const cards = grid.querySelectorAll('.project-card');
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.09,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: grid,
            start: 'top 84%',
            once: true,
          },
        }
      );
    }, gridRef);

    return () => ctx.revert();
  }, [reducedMotion, projects.length]);

  return (
    <section
      id="projects"
      className="border-b border-slate-200/80 bg-white/35 py-24 sm:py-32 px-6 md:px-10"
    >
      <div className="mx-auto max-w-7xl space-y-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <p className="font-mono text-xs tracking-wider text-[#2563eb] font-medium">
              04 — 制作 · Projects
            </p>
            <MaskedHeading
              lines={['Selected repositories', 'from @izzytech254.']}
              className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-[1.08]"
            />
          </div>

          <div className="flex flex-col sm:items-end gap-2">
            <a
              href="https://github.com/izzytech254"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="pointer"
              className="group relative inline-flex items-center gap-1.5 font-mono text-xs text-slate-900 hover:text-[#2563eb] py-1 transition-colors"
            >
              <span>github.com/izzytech254</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-[#2563eb] transition-transform duration-300 group-hover:scale-x-100"
              />
            </a>
            <span className="font-mono text-[11px] text-slate-500">
              {source === 'github'
                ? 'Synced live from GitHub API'
                : 'Curated repository archive'}
            </span>
          </div>
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              isPinned={pinnedId === project.id}
              onTogglePin={() =>
                setPinnedId((prev) => (prev === project.id ? null : project.id))
              }
              reducedMotion={reducedMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
