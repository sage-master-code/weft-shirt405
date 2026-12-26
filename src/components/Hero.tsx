import React, { useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { HERO_FINISHES } from '../data/catalog';
import { MagneticButton } from './MagneticButton';
import { MaskedLines } from './MaskedText';

type HeroFinishId = (typeof HERO_FINISHES)[number]['id'];

interface HeroProps {
  onShopDrop: () => void;
  onInspectTee: (color: 'Obsidian' | 'Bone' | 'Olive') => void;
}

const FINISH_TO_COLOR: Record<HeroFinishId, 'Obsidian' | 'Bone' | 'Olive'> = {
  obsidian: 'Obsidian',
  bone: 'Bone',
  olive: 'Olive',
};

export const Hero: React.FC<HeroProps> = ({ onShopDrop, onInspectTee }) => {
  const [activeFinish, setActiveFinish] = useState<HeroFinishId>('obsidian');
  const prefersReducedMotion = useReducedMotion();

  const { scrollY } = useScroll();
  const scale = useTransform(scrollY, [0, 760], [1, 0.94]);
  const opacity = useTransform(scrollY, [0, 760], [1, 0.35]);
  const y = useTransform(scrollY, [0, 760], [0, -24]);

  const current =
    HERO_FINISHES.find((f) => f.id === activeFinish) ?? HERO_FINISHES[0];

  return (
    <div className="sticky top-0 z-0 h-[100svh] min-h-[680px] w-full overflow-hidden bg-[#F6F1E7]">
      <motion.section
        id="top"
        aria-label="WĒFT® Drop 04 Heavyweight Tee Showcase"
        style={prefersReducedMotion ? undefined : { scale, opacity, y }}
        className="relative h-full w-full flex flex-col justify-between pt-20 pb-6 md:pt-[76px] md:pb-8 px-5 md:px-10 max-w-[1440px] mx-auto origin-center will-change-transform"
      >
        {/* Top Editorial Framing (kept compact so the garment commands center stage) */}
        <div className="flex flex-col items-center text-center gap-2.5 md:gap-3 shrink-0">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FBF8F2] border border-[#171513]/12">
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C2411A] opacity-65" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C2411A]" />
            </span>
            <span className="font-mono text-[11px] font-medium tracking-[0.06em] text-[#524C44]">
              DROP 04 // 320 GSM HEAVYWEIGHT
            </span>
          </div>

          <MaskedLines
            as="h1"
            immediate
            lines={['Heavyweight tees', 'cut at 320 GSM']}
            className="font-display font-extrabold text-[#171513] tracking-[-0.03em] leading-[1.05] text-[clamp(1.38rem,3.3vw,3.15rem)]"
            delay={0.04}
            stagger={0.07}
          />
        </div>

        {/* Centerpiece Full-Garment T-Shirt Stage */}
        <div className="flex-1 min-h-0 flex flex-col items-center justify-center py-3 md:py-4">
          <button
            type="button"
            onClick={() => onInspectTee(FINISH_TO_COLOR[activeFinish])}
            aria-label={`Inspect Monolith 320 Tee in ${current.label}`}
            className="group relative w-full max-w-[336px] sm:max-w-[420px] md:max-w-[min(52svh,490px)] aspect-square flex items-center justify-center overflow-hidden border border-[#171513]/10 bg-[#EFE8DA] shadow-[0_18px_48px_rgba(23,21,19,0.06)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2411A]"
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={current.id}
                src={current.image}
                alt={current.alt}
                loading="eager"
                initial={
                  prefersReducedMotion
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, scale: 0.98 }
                }
                animate={{ opacity: 1, scale: 1 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 1.015 }
                }
                transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </AnimatePresence>
          </button>

          {/* Interactive Finish Switcher directly below the garment */}
          <div
            role="group"
            aria-label="Preview garment finish"
            className="mt-4 inline-flex flex-nowrap items-center justify-center gap-1 p-1 bg-[#FBF8F2] border border-[#171513]/12 max-w-full"
          >
            {HERO_FINISHES.map((finish) => {
              const isSelected = finish.id === activeFinish;
              return (
                <button
                  key={finish.id}
                  type="button"
                  onClick={() => setActiveFinish(finish.id)}
                  aria-pressed={isSelected}
                  className={`relative inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1.5 font-mono text-[10.5px] sm:text-[11px] font-medium tracking-[0.04em] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2411A] ${
                    isSelected
                      ? 'bg-[#171513] text-[#F6F1E7]'
                      : 'text-[#524C44] hover:text-[#171513]'
                  }`}
                >
                  <span
                    className={`w-2.5 h-2.5 rounded-full shrink-0 border ${
                      isSelected ? 'border-[#F6F1E7]/50' : 'border-[#171513]/25'
                    }`}
                    style={{ backgroundColor: finish.swatch }}
                    aria-hidden="true"
                  />
                  <span>{finish.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Pinned Bar inside 100svh */}
        <div className="shrink-0 flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-4 border-t border-[#171513]/12">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-6">
            <p className="text-[13px] md:text-[14px] text-[#524C44] tabular-nums">
              100% Combed Cotton · Boxy Drop-Shoulder Cut ·{' '}
              <span className="font-mono font-medium text-[#171513]">₹1,899</span>
            </p>

            <MagneticButton
              onClick={onShopDrop}
              className="group inline-flex items-center justify-center gap-2.5 px-6 py-3 bg-[#C2411A] text-[#FBF8F2] hover:bg-[#171513] transition-colors font-mono text-[12px] font-medium tracking-[0.05em] whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2411A]"
            >
              <span>SHOP DROP 04</span>
              <ArrowRight
                className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </MagneticButton>
          </div>

          <div
            className="hidden sm:flex flex-col items-center gap-2 text-[#524C44] shrink-0"
            aria-hidden="true"
          >
            <span className="font-mono text-[11px] tracking-[0.08em]">
              SCROLL TO EXPLORE
            </span>
            <span className="relative w-px h-7 bg-[#171513]/18 overflow-hidden block">
              <span className="weft-scroll-line absolute inset-x-0 top-0 h-full bg-[#C2411A] block" />
            </span>
          </div>
        </div>
      </motion.section>
    </div>
  );
};
