import React, { useState } from 'react';
import { Pause, Play } from 'lucide-react';

const SPEC_PHRASES = [
  '320 GSM heavyweight cotton',
  'Pre-shrunk before cutting',
  'Drop-shoulder boxy silhouette',
  'Raised puff-ink graphics',
  '2.5 cm recovery rib collar',
  'Limited batch of 300 pieces',
];

export const VelocityMarquee: React.FC = () => {
  const [paused, setPaused] = useState(false);

  return (
    <section
      aria-label="Fabric highlights"
      className="relative w-full bg-transparent border-b border-[#171513]/12 py-5 md:py-6 overflow-hidden"
    >
      {/* Single concise accessible text alternative for screen readers */}
      <p className="sr-only">
        {SPEC_PHRASES.join('. ')}.
      </p>

      <div className="max-w-[1440px] mx-auto px-5 md:px-10 flex items-center gap-4">
        {/* Visual scrolling ticker marked completely aria-hidden so duplicates never flood assistive tech */}
        <div
          aria-hidden="true"
          className="flex-1 overflow-hidden whitespace-nowrap select-none"
        >
          <div
            className={`weft-ticker-track inline-flex items-center ${
              paused ? 'weft-ticker-paused' : ''
            }`}
          >
            {[...SPEC_PHRASES, ...SPEC_PHRASES].map((phrase, idx) => (
              <span
                key={`${phrase}-${idx}`}
                className="inline-flex items-center gap-8 pr-8 font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-[#171513]"
              >
                <span>{phrase}</span>
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#C2411A] shrink-0" />
              </span>
            ))}
          </div>
        </div>

        {/* Accessible pause / resume control */}
        <button
          type="button"
          onClick={() => setPaused((prev) => !prev)}
          aria-pressed={paused}
          aria-label={paused ? 'Play scrolling highlights' : 'Pause scrolling highlights'}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#FBF8F2] border border-[#171513]/16 font-mono text-[11px] font-medium text-[#171513] hover:border-[#C2411A] hover:text-[#C2411A] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2411A]"
        >
          {paused ? (
            <>
              <Play className="w-3 h-3" aria-hidden="true" />
              <span>PLAY</span>
            </>
          ) : (
            <>
              <Pause className="w-3 h-3" aria-hidden="true" />
              <span>PAUSE</span>
            </>
          )}
        </button>
      </div>
    </section>
  );
};
