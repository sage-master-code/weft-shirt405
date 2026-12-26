import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { DrapePreference } from '../types/store';
import {
  HEIGHT_OPTIONS,
  calculateFitRecommendation,
  type HeightId,
} from '../utils/storeLogic';
import { MaskedLines } from './MaskedText';

export const FitFinder: React.FC = () => {
  const [heightId, setHeightId] = useState<HeightId>('5-9');
  const [drape, setDrape] = useState<DrapePreference>('oversized');

  const rec = calculateFitRecommendation(heightId, drape);

  return (
    <section
      id="fit-guide"
      className="relative w-full bg-[#ECE4D5] border-b border-[#171513]/12 py-20 md:py-24 scroll-mt-16"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-8">
            <div>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#C2411A] mb-2">
                Sizing Tool
              </p>
              <MaskedLines
                as="h2"
                lines={['Find Your Fit']}
                className="font-display font-extrabold text-[#171513] tracking-[-0.03em] leading-[1.0] text-[clamp(1.9rem,3.4vw,3.1rem)]"
              />
              <p className="mt-3 text-[15px] text-[#524C44]">
                Choose your height and drape preference to see garment measurements in centimeters.
              </p>
            </div>

            <div className="space-y-6">
              <div>
                <span className="block text-[13px] font-medium text-[#171513] mb-2.5">
                  Height
                </span>
                <div
                  role="group"
                  aria-label="Height"
                  className="grid grid-cols-2 sm:grid-cols-5 gap-2"
                >
                  {HEIGHT_OPTIONS.map((opt) => {
                    const active = heightId === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setHeightId(opt.id)}
                        aria-pressed={active}
                        className={`relative px-3 py-3 border text-[13px] font-medium tabular-nums transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2411A] ${
                          active
                            ? 'border-[#171513] text-[#F6F1E7]'
                            : 'bg-[#FBF8F2] border-[#171513]/15 text-[#171513] hover:border-[#171513]/45'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="fit-height-pill"
                            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                            className="absolute inset-0 bg-[#171513]"
                          />
                        )}
                        <span className="relative z-10">{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="block text-[13px] font-medium text-[#171513] mb-2.5">
                  Preferred drape
                </span>
                <div
                  role="group"
                  aria-label="Preferred drape"
                  className="grid grid-cols-2 gap-2.5 max-w-[440px]"
                >
                  {(
                    [
                      { id: 'tailored', label: 'Tailored Boxy', sub: 'Closer shoulder line' },
                      { id: 'oversized', label: 'Full Oversized', sub: 'Elbow-length sleeve' },
                    ] as const
                  ).map((opt) => {
                    const active = drape === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setDrape(opt.id)}
                        aria-pressed={active}
                        className={`p-3.5 border text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2411A] ${
                          active
                            ? 'border-[#171513] bg-[#171513] text-[#F6F1E7]'
                            : 'bg-[#FBF8F2] border-[#171513]/15 text-[#171513] hover:border-[#171513]/45'
                        }`}
                      >
                        <span
                          className={`block text-[14px] font-medium ${
                            active ? 'text-[#F6F1E7]' : 'text-[#171513]'
                          }`}
                        >
                          {opt.label}
                        </span>
                        <span
                          className={`block text-[12px] mt-0.5 ${
                            active ? 'text-[#D8D0C2]' : 'text-[#524C44]'
                          }`}
                        >
                          {opt.sub}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-[#FBF8F2] border border-[#171513]/14 p-7 sm:p-8" aria-live="polite">
              <div className="pb-6 border-b border-[#171513]/12">
                <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#524C44]">
                  Recommended size
                </span>
                <div className="h-[68px] flex items-center overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={rec.size}
                      data-testid="fit-size-result"
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -20, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="font-display font-extrabold text-[56px] leading-none tracking-[-0.04em] text-[#C2411A]"
                    >
                      {rec.size}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </div>

              <dl className="grid grid-cols-2 gap-4 py-6 border-b border-[#171513]/12">
                {[
                  { label: 'Chest', value: `${rec.chestCm} cm` },
                  { label: 'Body length', value: `${rec.lengthCm} cm` },
                  { label: 'Shoulder width', value: `${rec.shoulderCm} cm` },
                  { label: 'Sleeve length', value: `${rec.sleeveCm} cm` },
                ].map((metric) => (
                  <div key={metric.label}>
                    <dt className="text-[13px] text-[#524C44]">{metric.label}</dt>
                    <dd className="font-mono text-[17px] font-medium text-[#171513] tabular-nums mt-1">
                      {metric.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <p className="pt-5 text-[14px] leading-[1.55] text-[#3A352F]">
                {rec.note}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
