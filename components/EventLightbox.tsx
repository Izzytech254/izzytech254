'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, MapPin, Calendar, X } from 'lucide-react';
import type { EventItem } from '@/data/portfolio';
import ResilientImage from './ResilientImage';

interface EventLightboxProps {
  event: EventItem | null;
  onClose: () => void;
}

export default function EventLightbox({ event, onClose }: EventLightboxProps) {
  const [photoIndex, setPhotoIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const photos = event ? (event.photos.length > 0 ? event.photos : [event.coverImage]) : [];
  const safeIndex = photos.length > 0 ? photoIndex % photos.length : 0;

  const goPrev = () => {
    if (photos.length <= 1) return;
    setPhotoIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const goNext = () => {
    if (photos.length <= 1) return;
    setPhotoIndex((prev) => (prev + 1) % photos.length);
  };

  useEffect(() => {
    if (!event) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPhotoIndex(0);
        onClose();
      } else if (e.key === 'ArrowLeft') {
        if (photos.length > 1) {
          setPhotoIndex((prev) => (prev - 1 + photos.length) % photos.length);
        }
      } else if (e.key === 'ArrowRight') {
        if (photos.length > 1) {
          setPhotoIndex((prev) => (prev + 1) % photos.length);
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [event, photos.length, onClose]);

  const handleClose = () => {
    setPhotoIndex(0);
    onClose();
  };

  return (
    <AnimatePresence>
      {event ? (
        <motion.div
          key="event-lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          role="dialog"
          aria-modal="true"
          aria-label={`${event.title} photo gallery`}
          className="fixed inset-0 z-[85] flex flex-col bg-[#0B1120]/95 backdrop-blur-md"
        >
          {/* Top bar */}
          <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
            <div className="min-w-0">
              <p className="font-mono text-xs text-[#60a5fa]">
                {event.category} · Frame {String(safeIndex + 1).padStart(2, '0')} /{' '}
                {String(photos.length).padStart(2, '0')}
              </p>
              <h3 className="truncate font-display text-lg sm:text-xl font-bold text-white">
                {event.title}
              </h3>
            </div>

            <button
              type="button"
              onClick={handleClose}
              aria-label="Close event lightbox"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-slate-900/80 text-white hover:border-[#60a5fa] hover:text-[#60a5fa] transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Center Media Stage with Swipe */}
          <div
            className="relative flex flex-1 items-center justify-center p-4 sm:p-8 overflow-hidden"
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
              const delta = endX - touchStartX.current;
              if (Math.abs(delta) > 45) {
                if (delta > 0) goPrev();
                else goNext();
              }
              touchStartX.current = null;
            }}
          >
            {photos.length > 1 ? (
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous event photo"
                className="absolute left-3 sm:left-6 top-1/2 z-10 -translate-y-1/2 inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-slate-900/85 text-white hover:border-[#60a5fa] hover:text-[#60a5fa] transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
            ) : null}

            <motion.div
              key={`${event.id}-${safeIndex}`}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex max-h-[60vh] sm:max-h-[66vh] w-full max-w-5xl items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-slate-950 shadow-2xl"
            >
              <ResilientImage
                src={photos[safeIndex]}
                alt={`${event.title} photo ${safeIndex + 1}`}
                title={event.title}
                loading="eager"
                className="max-h-[60vh] sm:max-h-[66vh] w-auto max-w-full object-contain"
              />
            </motion.div>

            {photos.length > 1 ? (
              <button
                type="button"
                onClick={goNext}
                aria-label="Next event photo"
                className="absolute right-3 sm:right-6 top-1/2 z-10 -translate-y-1/2 inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-slate-900/85 text-white hover:border-[#60a5fa] hover:text-[#60a5fa] transition-colors cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            ) : null}
          </div>

          {/* Bottom metadata + thumbnails */}
          <div className="border-t border-white/10 bg-[#0F172A]/95 px-6 py-4">
            <div className="mx-auto flex max-w-6xl flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1 max-w-2xl">
                <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-slate-300">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#60a5fa]" aria-hidden="true" />
                    {event.place}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-[#34d399]" aria-hidden="true" />
                    {event.date}
                  </span>
                </div>
                <p className="text-sm text-slate-200">{event.description}</p>
              </div>

              {photos.length > 1 ? (
                <div className="flex items-center gap-2 overflow-x-auto py-1">
                  {photos.map((src, idx) => (
                    <button
                      key={`${src}-${idx}`}
                      type="button"
                      onClick={() => setPhotoIndex(idx)}
                      aria-label={`View photo ${idx + 1}`}
                      className={`h-14 w-20 shrink-0 overflow-hidden rounded-lg border transition-all cursor-pointer ${
                        idx === safeIndex
                          ? 'border-[#34d399] ring-1 ring-[#34d399]'
                          : 'border-white/15 opacity-55 hover:opacity-100'
                      }`}
                    >
                      <ResilientImage
                        src={src}
                        alt={`${event.title} thumbnail ${idx + 1}`}
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
