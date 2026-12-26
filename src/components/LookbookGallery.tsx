import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { LOOKBOOK_ENTRIES, PRODUCTS } from '../data/catalog';
import type { LookbookEntry, Product } from '../types/store';
import { EditorialImage } from './EditorialImage';
import { MaskedLines } from './MaskedText';

interface LookbookGalleryProps {
  onShopLook: (product: Product) => void;
}

export const LookbookGallery: React.FC<LookbookGalleryProps> = ({
  onShopLook,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const col0Y = useTransform(scrollYProgress, [0, 1], [24, -24]);
  const col1Y = useTransform(scrollYProgress, [0, 1], [-28, 28]);
  const col2Y = useTransform(scrollYProgress, [0, 1], [32, -32]);

  const columns: [LookbookEntry[], LookbookEntry[], LookbookEntry[]] = [
    LOOKBOOK_ENTRIES.filter((e) => e.column === 0),
    LOOKBOOK_ENTRIES.filter((e) => e.column === 1),
    LOOKBOOK_ENTRIES.filter((e) => e.column === 2),
  ];

  const colTransforms = [col0Y, col1Y, col2Y];

  const handleOpenLook = (productId: string) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (product) onShopLook(product);
  };

  return (
    <section
      id="lookbook"
      ref={sectionRef}
      className="relative w-full bg-[#F6F1E7] border-b border-[#171513]/12 py-20 md:py-28 overflow-x-clip scroll-mt-16"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#171513]/12">
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#C2411A] mb-2">
              Campaign Studies
            </p>
            <MaskedLines
              as="h2"
              lines={['Editorial Lookbook']}
              className="font-display font-extrabold text-[#171513] tracking-[-0.03em] leading-[1.0] text-[clamp(1.9rem,3.4vw,3.1rem)]"
            />
          </div>
          <p className="text-[15px] text-[#524C44]">
            Detail crops across Drop 04. Select any frame to shop the look.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-7 mt-12">
          {columns.map((items, colIndex) => (
            <motion.div
              key={colIndex}
              style={prefersReducedMotion ? undefined : { y: colTransforms[colIndex] }}
              className={`flex flex-col gap-6 md:gap-7 ${
                colIndex === 1 ? 'md:mt-10' : colIndex === 2 ? 'md:mt-3' : ''
              }`}
            >
              {items.map((entry) => (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => handleOpenLook(entry.productId)}
                  aria-label={`Shop ${entry.productLabel}, size ${entry.wearingSize}`}
                  className={`group relative ${entry.aspect} w-full overflow-hidden bg-[#EFE8DA] border border-[#171513]/12 hover:border-[#171513]/35 transition-colors cursor-pointer text-left block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2411A]`}
                >
                  <div className={`w-full h-full ${entry.imgScale ?? ''}`}>
                    <EditorialImage
                      src={entry.image}
                      alt={`${entry.lookNumber}: ${entry.productLabel}, ${entry.caption}`}
                      objectPosition={entry.objectPosition}
                      fallbackLabel={entry.productLabel}
                      fallbackMeta={`Size ${entry.wearingSize}`}
                      imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  </div>

                  {/* Subtle hover reveal badge */}
                  <span
                    aria-hidden="true"
                    className="absolute top-3.5 right-3.5 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 px-3 py-1.5 bg-[#171513] text-[#F6F1E7] font-mono text-[11px] font-medium tracking-[0.04em]"
                  >
                    SHOP THIS LOOK
                  </span>

                  <div className="absolute inset-x-0 bottom-0 bg-[#FBF8F2]/94 backdrop-blur-sm border-t border-[#171513]/12 px-4 py-3.5 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[14px] font-semibold text-[#171513] truncate">
                        {entry.productLabel}
                      </p>
                      <p className="text-[12px] text-[#524C44] truncate">
                        {entry.lookNumber} · {entry.caption}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[#C2411A] shrink-0">
                      <span>VIEW</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              ))}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
