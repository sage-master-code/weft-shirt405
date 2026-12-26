import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { REVIEWS } from '../data/catalog';
import { MaskedLines } from './MaskedText';

export const SocialProofBento: React.FC = () => {
  return (
    <section
      aria-label="Customer reviews"
      className="relative w-full bg-[#F6F1E7] border-b border-[#171513]/12 py-20 md:py-28"
    >
      <div className="max-w-[1360px] mx-auto px-5 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#171513]/12">
          <MaskedLines
            as="h2"
            lines={['Worn by the Community']}
            className="font-display font-extrabold text-[var(--text-primary)] tracking-[-0.03em] leading-[1.0] text-[clamp(1.9rem,3.4vw,3.1rem)]"
          />
          <p className="text-[14px] text-[var(--text-muted)] tabular-nums">
            412 verified reviews from Drops 01 to 03
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 mt-10">
          <div className="md:col-span-4 bg-[#FBF8F2] border border-[#171513]/12 p-7 flex flex-col justify-between gap-6">
            <div>
              <p className="text-[13px] text-[var(--text-muted)]">Average rating</p>
              <div className="mt-3 flex items-baseline gap-2.5">
                <span className="font-sans font-bold text-[56px] leading-none tracking-[-0.04em] text-[var(--text-primary)] tabular-nums">
                  4.9
                </span>
                <span className="text-[17px] text-[var(--text-muted)] tabular-nums">
                  / 5.0
                </span>
              </div>
              <div className="flex items-center gap-1 mt-4" aria-label="4.9 out of 5 stars">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-[#C2411A] text-[#C2411A]"
                    aria-hidden="true"
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="md:col-span-8 bg-[#FBF8F2] border border-[#171513]/12 p-7 flex flex-col justify-between gap-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-[13px] text-[var(--text-muted)]">Fit feedback</p>
                <h3 className="font-display font-bold text-[24px] sm:text-[30px] leading-[1.1] tracking-[-0.02em] text-[var(--text-primary)] mt-2">
                  96% say true to boxy fit
                </h3>
              </div>
              <span className="text-[13px] text-[var(--text-muted)] tabular-nums">
                4% exchanged size
              </span>
            </div>

            <div className="space-y-3">
              <div
                className="w-full h-2.5 bg-[#ECE4D5] border border-[#171513]/12 overflow-hidden"
                role="img"
                aria-label="96 percent of buyers report true to boxy fit"
              >
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 0.96 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full bg-[#C2411A] origin-left"
                />
              </div>
              <div className="flex items-center justify-between text-[13px] text-[var(--text-muted)] tabular-nums">
                <span>Runs tight (1%)</span>
                <span className="text-[var(--text-primary)] font-medium">True to boxy (96%)</span>
                <span>Very loose (3%)</span>
              </div>
            </div>
          </div>

          {REVIEWS.map((rev) => (
            <article
              key={rev.id}
              className="md:col-span-4 bg-[#FBF8F2] border border-[#171513]/12 p-7 flex flex-col justify-between gap-6"
            >
              <div>
                <p className="text-[13px] text-[#C2411A] font-medium mb-4">
                  {rev.garment}
                </p>
                <blockquote className="text-[15px] leading-[1.6] text-[var(--text-primary)]">
                  “{rev.quote}”
                </blockquote>
              </div>

              <div className="pt-4 border-t border-[#171513]/12 flex items-end justify-between gap-3">
                <div>
                  <p className="text-[14px] font-medium text-[var(--text-primary)]">
                    {rev.author}
                  </p>
                  <p className="text-[13px] text-[var(--text-muted)] mt-0.5">
                    {rev.city}
                  </p>
                </div>
                <span className="text-[13px] text-[var(--text-muted)] tabular-nums">
                  {rev.sizeWorn}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
