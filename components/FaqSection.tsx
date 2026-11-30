'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import MaskedHeading from './MaskedHeading';

export default function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(
    PORTFOLIO_DATA.faqs.items[0]?.id ?? null
  );

  return (
    <section
      id="faq"
      className="border-b border-slate-200/80 py-24 sm:py-32 px-6 md:px-10 bg-white/35"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 space-y-3">
          <p className="font-mono text-xs tracking-wider text-[#2563eb] font-medium">
            {PORTFOLIO_DATA.faqs.sectionLabel}
          </p>
          <MaskedHeading
            lines={PORTFOLIO_DATA.faqs.headingLines}
            className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-[1.08]"
          />
        </div>

        <div className="lg:col-span-7 divide-y divide-slate-200 border-y border-slate-200">
          {PORTFOLIO_DATA.faqs.items.map((item, idx) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="py-5">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  data-cursor="pointer"
                  className="flex w-full items-center justify-between gap-6 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb]"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="font-mono text-xs font-medium text-[#059669] tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="font-display text-lg sm:text-xl font-semibold text-slate-900">
                      {item.question}
                    </span>
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center transition-colors ${
                      isOpen ? 'text-[#2563eb]' : 'text-slate-600'
                    }`}
                  >
                    <Plus className="h-5 w-5" aria-hidden="true" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      key="faq-body"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <motion.p
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.28, delay: 0.05 }}
                        className="pt-4 pl-8 pr-10 text-sm sm:text-base leading-relaxed text-slate-600"
                      >
                        {item.answer}
                      </motion.p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
