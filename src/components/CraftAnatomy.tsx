import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Layers } from 'lucide-react';
import { CRAFT_POINTS } from '../data/catalog';
import { MaskedLines } from './MaskedText';

interface CraftAnatomyProps {
  onOpenFigmaExport?: () => void;
}

export const CraftAnatomy: React.FC<CraftAnatomyProps> = ({
  onOpenFigmaExport,
}) => {
  const [activeId, setActiveId] = useState<number>(1);
  const activePoint =
    CRAFT_POINTS.find((point) => point.id === activeId) ?? CRAFT_POINTS[0];

  return (
    <section
      id="craft"
      className="relative w-full bg-[#ECE4D5] text-[#171513] border-b border-[#171513]/12 py-20 md:py-28 scroll-mt-16"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#171513]/12">
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#C2411A] mb-2">
              Construction Blueprint
            </p>
            <MaskedLines
              as="h2"
              lines={['Anatomy of 320 GSM']}
              className="font-display font-extrabold text-[#171513] tracking-[-0.03em] leading-[1.0] text-[clamp(1.9rem,3.4vw,3.1rem)]"
            />
          </div>
          <div className="flex flex-col items-start md:items-end gap-3">
            <p className="text-[15px] leading-[1.6] text-[#524C44] md:text-right">
              Select a numbered point to inspect construction details.
            </p>
            {onOpenFigmaExport && (
              <button
                type="button"
                onClick={onOpenFigmaExport}
                className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#FBF8F2] border border-[#171513]/18 hover:border-[#C2411A] hover:text-[#C2411A] text-[#171513] font-mono text-[11px] font-medium tracking-[0.04em] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2411A]"
              >
                <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                <span>EXPORT FOR FIGMA (.SVG)</span>
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pt-12 items-start">
          {/* Left Sticky Technical Garment Blueprint */}
          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <div className="relative bg-[#FBF8F2] border border-[#171513]/12 p-6 sm:p-8 aspect-[4/4.2] flex flex-col justify-between overflow-hidden">
              <div className="flex items-center justify-between text-[12px] text-[#524C44]">
                <span className="font-mono">WFT-BOXY-04</span>
                <span>Size L dimensions (cm)</span>
              </div>

              <div className="flex-1 flex items-center justify-center my-4">
                <div className="relative w-full max-w-[400px] aspect-[1/1]">
                  <svg
                    viewBox="0 0 400 400"
                    className="w-full h-full"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    role="img"
                    aria-label="Oversized boxy T-shirt technical pattern diagram"
                  >
                    <line x1="88" y1="358" x2="312" y2="358" stroke="#171513" strokeOpacity="0.4" strokeWidth="1" strokeDasharray="3 3" />
                    <line x1="88" y1="352" x2="88" y2="364" stroke="#171513" strokeOpacity="0.55" strokeWidth="1" />
                    <line x1="312" y1="352" x2="312" y2="364" stroke="#171513" strokeOpacity="0.55" strokeWidth="1" />
                    <text x="200" y="376" textAnchor="middle" fill="#171513" fontSize="11" fontFamily="DM Sans, sans-serif">
                      Width 62 cm
                    </text>

                    <line x1="344" y1="54" x2="344" y2="334" stroke="#171513" strokeOpacity="0.4" strokeWidth="1" strokeDasharray="3 3" />
                    <line x1="338" y1="54" x2="350" y2="54" stroke="#171513" strokeOpacity="0.55" strokeWidth="1" />
                    <line x1="338" y1="334" x2="350" y2="334" stroke="#171513" strokeOpacity="0.55" strokeWidth="1" />
                    <text
                      x="362"
                      y="194"
                      textAnchor="middle"
                      fill="#171513"
                      fontSize="11"
                      fontFamily="DM Sans, sans-serif"
                      transform="rotate(90 362 194)"
                    >
                      Length 73 cm
                    </text>

                    <path
                      d="M150 58 C170 84, 230 84, 250 58 L302 74 L356 168 L298 198 L282 162 L286 334 L114 334 L118 162 L102 198 L44 168 L98 74 Z"
                      fill="#F6F1E7"
                      stroke="#171513"
                      strokeWidth="2.2"
                      strokeLinejoin="miter"
                    />

                    <path
                      d="M144 62 C168 95, 232 95, 256 62"
                      stroke="#171513"
                      strokeWidth={activeId === 1 ? '3.4' : '2'}
                    />
                    <path
                      d="M152 58 C173 84, 227 84, 248 58"
                      stroke={activeId === 1 ? '#C2411A' : '#171513'}
                      strokeOpacity={activeId === 1 ? '1' : '0.45'}
                      strokeWidth="1.5"
                      strokeDasharray="2 2"
                    />

                    <line
                      x1="98"
                      y1="74"
                      x2="118"
                      y2="162"
                      stroke={activeId === 2 ? '#C2411A' : '#171513'}
                      strokeWidth={activeId === 2 ? '2.6' : '1.4'}
                      strokeDasharray="4 3"
                    />
                    <line
                      x1="302"
                      y1="74"
                      x2="282"
                      y2="162"
                      stroke={activeId === 2 ? '#C2411A' : '#171513'}
                      strokeWidth={activeId === 2 ? '2.6' : '1.4'}
                      strokeDasharray="4 3"
                    />

                    <g opacity={activeId === 3 ? '0.9' : '0.28'}>
                      <rect x="180" y="182" width="90" height="72" stroke={activeId === 3 ? '#C2411A' : '#171513'} strokeWidth="1.2" strokeDasharray="3 3" />
                      <line x1="180" y1="200" x2="270" y2="200" stroke={activeId === 3 ? '#C2411A' : '#171513'} strokeWidth="0.9" />
                      <line x1="180" y1="218" x2="270" y2="218" stroke={activeId === 3 ? '#C2411A' : '#171513'} strokeWidth="0.9" />
                      <line x1="180" y1="236" x2="270" y2="236" stroke={activeId === 3 ? '#C2411A' : '#171513'} strokeWidth="0.9" />
                      <line x1="202" y1="182" x2="202" y2="254" stroke={activeId === 3 ? '#C2411A' : '#171513'} strokeWidth="0.9" />
                      <line x1="225" y1="182" x2="225" y2="254" stroke={activeId === 3 ? '#C2411A' : '#171513'} strokeWidth="0.9" />
                      <line x1="248" y1="182" x2="248" y2="254" stroke={activeId === 3 ? '#C2411A' : '#171513'} strokeWidth="0.9" />
                    </g>

                    <g opacity={activeId === 4 ? '1' : '0.55'}>
                      <rect
                        x="136"
                        y="148"
                        width="44"
                        height="44"
                        stroke={activeId === 4 ? '#C2411A' : '#171513'}
                        strokeWidth={activeId === 4 ? '2.2' : '1.2'}
                      />
                      <path
                        d="M148 148V180H168 M168 192V160H148"
                        stroke={activeId === 4 ? '#C2411A' : '#171513'}
                        strokeWidth="1.5"
                      />
                      <rect x="155" y="167" width="6" height="6" fill="#C2411A" />
                    </g>

                    <line x1="115" y1="322" x2="285" y2="322" stroke="#171513" strokeOpacity="0.45" strokeWidth="1" strokeDasharray="3 3" />
                  </svg>

                  {CRAFT_POINTS.map((point) => {
                    const isActive = point.id === activeId;
                    return (
                      <button
                        key={point.id}
                        type="button"
                        onClick={() => setActiveId(point.id)}
                        onMouseEnter={() => setActiveId(point.id)}
                        aria-label={`Highlight ${point.title}`}
                        aria-pressed={isActive}
                        style={{
                          left: `${point.hotspot.x}%`,
                          top: `${point.hotspot.y}%`,
                        }}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center w-8 h-8 rounded-full font-mono text-[11px] font-medium transition-transform duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2411A] ${
                          isActive
                            ? 'bg-[#C2411A] text-[#FBF8F2] scale-110'
                            : 'bg-[#171513] text-[#F6F1E7] hover:bg-[#C2411A] hover:text-[#FBF8F2]'
                        }`}
                      >
                        {isActive && (
                          <span
                            className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C2411A] opacity-50"
                            aria-hidden="true"
                          />
                        )}
                        <span className="relative z-10">0{point.index}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="border-t border-[#171513]/12 pt-4 flex items-center justify-between gap-4 text-[14px]">
                <span className="font-semibold text-[#171513]">
                  0{activePoint.index}. {activePoint.title}
                </span>
                <span className="font-mono text-[12px] text-[#524C44] shrink-0">
                  {activePoint.metric}
                </span>
              </div>
            </div>
          </div>

          {/* Right Craft Cards */}
          <div className="lg:col-span-6 space-y-4">
            {CRAFT_POINTS.map((point) => {
              const isActive = point.id === activeId;
              return (
                <motion.button
                  key={point.id}
                  type="button"
                  onClick={() => setActiveId(point.id)}
                  onMouseEnter={() => setActiveId(point.id)}
                  onViewportEnter={() => setActiveId(point.id)}
                  viewport={{ once: false, amount: 0.45 }}
                  aria-pressed={isActive}
                  className={`w-full text-left p-7 border transition-colors duration-200 block cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2411A] ${
                    isActive
                      ? 'bg-[#171513] text-[#F6F1E7] border-[#171513]'
                      : 'bg-[#FBF8F2] text-[#171513] border-[#171513]/12 hover:border-[#171513]/40'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-4 mb-3 font-mono text-[12px]">
                    <span className={isActive ? 'text-[#F08C66]' : 'text-[#C2411A]'}>
                      0{point.index}
                    </span>
                    <span className={isActive ? 'text-[#C9C0B1]' : 'text-[#524C44]'}>
                      {point.metric}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-[22px] tracking-[-0.02em] leading-[1.15]">
                    {point.title}
                  </h3>
                  <p
                    className={`mt-2.5 text-[15px] leading-[1.6] ${
                      isActive ? 'text-[#D8D0C2]' : 'text-[#524C44]'
                    }`}
                  >
                    {point.detail}
                  </p>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
