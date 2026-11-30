'use client';

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import dynamic from 'next/dynamic';
import { Calendar, Eye, Layers, MapPin } from 'lucide-react';
import { PORTFOLIO_DATA, type EventItem } from '@/data/portfolio';
import { usePrefersReducedMotion } from '@/hooks/useReducedMotion';
import ResilientImage from './ResilientImage';

const GalleryScene3D = dynamic(() => import('./GalleryScene3D'), {
  ssr: false,
});

interface FlyThroughGalleryProps {
  onSelectEvent: (event: EventItem) => void;
}

interface GlProbeResult {
  supported: boolean;
  isSoftwareGl: boolean;
}

const SERVER_GL_PROBE: GlProbeResult = { supported: false, isSoftwareGl: false };
let cachedGlProbe: GlProbeResult | null = null;

function getClientGlProbe(): GlProbeResult {
  if (typeof document === 'undefined') return SERVER_GL_PROBE;
  if (cachedGlProbe) return cachedGlProbe;

  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) {
      cachedGlProbe = { supported: false, isSoftwareGl: true };
      return cachedGlProbe;
    }
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(
      gpu
    );
    cachedGlProbe = { supported: true, isSoftwareGl };
    return cachedGlProbe;
  } catch {
    cachedGlProbe = { supported: false, isSoftwareGl: true };
    return cachedGlProbe;
  }
}

export default function FlyThroughGallery({ onSelectEvent }: FlyThroughGalleryProps) {
  const reducedMotion = usePrefersReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef(0);

  const [hoveredEvent, setHoveredEvent] = useState<EventItem | null>(null);
  const [depthPercent, setDepthPercent] = useState(0);
  const [force2D, setForce2D] = useState(false);

  const isMobileViewport = useSyncExternalStore(
    (onStoreChange) => {
      const mql = window.matchMedia('(max-width: 767px)');
      mql.addEventListener('change', onStoreChange);
      return () => mql.removeEventListener('change', onStoreChange);
    },
    () => window.innerWidth < 768,
    () => false
  );

  const glInfo = useSyncExternalStore(
    () => () => undefined,
    () => getClientGlProbe(),
    () => SERVER_GL_PROBE
  );

  const totalPhotos = useMemo(
    () =>
      PORTFOLIO_DATA.events.reduce(
        (sum, evt) => sum + Math.max(1, evt.photos.length),
        0
      ),
    []
  );

  const use2DFallback =
    force2D || reducedMotion || isMobileViewport || !glInfo.supported;

  useEffect(() => {
    if (use2DFallback) return;
    const track = trackRef.current;
    if (!track) return;

    const updateProgress = () => {
      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const raw = -rect.top / scrollable;
      const clamped = Math.min(1, Math.max(0, raw));
      scrollProgressRef.current = clamped;
      setDepthPercent(Math.round(clamped * 100));
    };

    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
    return () => window.removeEventListener('scroll', updateProgress);
  }, [use2DFallback]);

  if (use2DFallback) {
    return (
      <section
        id="gallery"
        className="border-b border-slate-200/80 py-20 sm:py-24 bg-white/35"
      >
        <div className="mx-auto max-w-7xl px-6 md:px-10 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="font-mono text-xs tracking-wider text-[#2563eb] font-medium">
                03 — 記録 · Event Archive
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900">
                Field &amp; Community Gallery
              </h2>
              <p className="font-mono text-xs text-slate-500 tabular-nums">
                {PORTFOLIO_DATA.events.length} events · {totalPhotos} photos
              </p>
            </div>

            {glInfo.supported && !reducedMotion && !isMobileViewport ? (
              <button
                type="button"
                onClick={() => setForce2D(false)}
                className="inline-flex items-center gap-2 border-b border-slate-300 pb-1 font-mono text-xs text-slate-700 hover:border-[#2563eb] hover:text-[#2563eb] transition-colors cursor-pointer self-start sm:self-auto"
              >
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Switch to 3D Fly-Through</span>
              </button>
            ) : null}
          </div>

          {/* 2D Horizontal Scroll Fallback — Unboxed */}
          <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory">
            {PORTFOLIO_DATA.events.map((evt, idx) => (
              <button
                key={evt.id}
                type="button"
                onClick={() => onSelectEvent(evt)}
                data-cursor="view"
                className="group relative flex w-80 sm:w-96 shrink-0 snap-start flex-col text-left cursor-pointer"
              >
                <div className="relative h-56 w-full overflow-hidden">
                  <ResilientImage
                    src={evt.coverImage}
                    alt={evt.title}
                    title={evt.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="space-y-1.5 pt-4 border-t border-slate-200 mt-4">
                  <div className="flex items-center justify-between font-mono text-[11px] text-slate-500">
                    <span className="text-[#059669] font-medium">
                      {String(idx + 1).padStart(2, '0')} · {evt.category}
                    </span>
                    <span>{evt.date}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-900 group-hover:text-[#2563eb] transition-colors">
                    {evt.title}
                  </h3>
                  <p className="font-mono text-xs text-slate-500">{evt.place}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="gallery"
      ref={trackRef}
      className="relative h-[320vh] border-b border-slate-200/80 bg-transparent"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* WebGL Scene */}
        <div
          data-cursor={hoveredEvent ? 'view' : undefined}
          className="absolute inset-0"
        >
          <GalleryScene3D
            events={PORTFOLIO_DATA.events}
            scrollProgressRef={scrollProgressRef}
            hoveredId={hoveredEvent?.id ?? null}
            onHoverEvent={setHoveredEvent}
            onSelectEvent={onSelectEvent}
            isSoftwareGl={glInfo.isSoftwareGl}
          />
        </div>

        {/* Unboxed Top Editorial HUD */}
        <div className="pointer-events-none absolute inset-x-0 top-24 z-20 mx-auto flex max-w-7xl items-start justify-between gap-4 px-6 md:px-10">
          <div>
            <p className="font-mono text-[11px] tracking-wider text-[#2563eb] font-medium">
              03 — 記録 · 3D Event Archive
            </p>
            <p className="mt-1 font-display text-lg font-bold text-slate-900">
              Fly-Through Gallery
            </p>
            <p className="mt-0.5 font-mono text-xs text-slate-500 tabular-nums">
              {PORTFOLIO_DATA.events.length} events · {totalPhotos} photos · Depth{' '}
              <span className="text-[#059669] font-medium">
                {String(depthPercent).padStart(3, '0')}%
              </span>
            </p>
          </div>

          <button
            type="button"
            onClick={() => setForce2D(true)}
            className="pointer-events-auto inline-flex items-center gap-2 border-b border-slate-300 pb-1 font-mono text-xs text-slate-700 hover:border-[#2563eb] hover:text-[#2563eb] transition-colors cursor-pointer"
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            <span>2D Grid View</span>
          </button>
        </div>

        {/* Unboxed Hovered Event Caption */}
        {hoveredEvent ? (
          <div className="pointer-events-none absolute bottom-14 left-1/2 z-20 w-[min(92vw,460px)] -translate-x-1/2 border-t border-slate-300 bg-white/95 pt-3 pb-1 text-center">
            <div className="flex items-center justify-center gap-4 font-mono text-[11px] text-[#2563eb] font-medium">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3 w-3" aria-hidden="true" />
                {hoveredEvent.place}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#059669]">
                <Calendar className="h-3 w-3" aria-hidden="true" />
                {hoveredEvent.date}
              </span>
            </div>
            <p className="mt-1 font-display text-base font-bold text-slate-900">
              {hoveredEvent.title}
            </p>
          </div>
        ) : null}

        {/* Bottom Hint */}
        <p className="pointer-events-none absolute bottom-5 left-1/2 z-20 -translate-x-1/2 font-mono text-[11px] text-slate-500 whitespace-nowrap">
          Scroll to fly through · move to look around · click to open
        </p>
      </div>
    </section>
  );
}
