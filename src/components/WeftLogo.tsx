import React from 'react';
import { motion } from 'framer-motion';

interface WeftLogoProps {
  className?: string;
  showWordmark?: boolean;
  tone?: 'light' | 'dark';
  size?: 'sm' | 'md';
}

export const WeftMonogram: React.FC<{ className?: string; stroke?: string }> = ({
  className = 'w-6 h-6',
  stroke = 'currentColor',
}) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect x="1.5" y="1.5" width="29" height="29" stroke={stroke} strokeWidth="1.5" />
    <path d="M7 7V21.5H20.5" stroke={stroke} strokeWidth="2.4" strokeLinecap="square" />
    <path d="M25 25V10.5H11.5" stroke={stroke} strokeWidth="2.4" strokeLinecap="square" />
    <rect x="14.2" y="14.2" width="3.6" height="3.6" fill="#C2411A" />
  </svg>
);

export const WeftLogo: React.FC<WeftLogoProps> = ({
  className = '',
  showWordmark = true,
  tone = 'dark',
  size = 'md',
}) => {
  const colorClass = tone === 'light' ? 'text-[#F6F1E7]' : 'text-[#171513]';
  const markSize = size === 'sm' ? 'w-5 h-5' : 'w-6 h-6';
  const textSize = size === 'sm' ? 'text-sm' : 'text-[17px]';

  return (
    <motion.span
      className={`group inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0 ${colorClass} ${className}`}
      whileHover="hover"
      initial="rest"
    >
      <motion.span
        variants={{
          rest: { rotate: 0 },
          hover: { rotate: 90 },
        }}
        transition={{ type: 'spring', stiffness: 320, damping: 24 }}
        className="inline-flex shrink-0"
      >
        <WeftMonogram className={markSize} />
      </motion.span>
      {showWordmark && (
        <span
          className={`font-display font-extrabold tracking-[-0.04em] uppercase leading-none ${textSize}`}
        >
          WĒFT<sup className="text-[9px] font-sans font-medium ml-0.5 align-super">®</sup>
        </span>
      )}
    </motion.span>
  );
};

export const WeftFooterWordmark: React.FC = () => (
  <div
    className="w-full flex items-center justify-center gap-[3vw] px-3 sm:px-6 pt-3 pb-2 overflow-hidden select-none"
    aria-hidden="true"
  >
    <WeftMonogram className="w-[clamp(3.6rem,12.5vw,12rem)] h-[clamp(3.6rem,12.5vw,12rem)] shrink-0 text-[#F6F1E7]" />
    <div className="inline-flex items-start leading-none text-[#F6F1E7]">
      <span className="font-display font-extrabold uppercase tracking-[-0.045em] leading-[0.82] text-[clamp(3.8rem,15.2vw,14.5rem)] whitespace-nowrap">
        WĒFT
      </span>
      <span className="font-sans font-semibold text-[#C2411A] text-[clamp(1.2rem,3.4vw,3.1rem)] leading-none mt-[0.2em] ml-[0.12em]">
        ®
      </span>
    </div>
  </div>
);
