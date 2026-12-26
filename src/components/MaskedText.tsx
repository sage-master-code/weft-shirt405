import React, { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

interface MaskedLinesProps {
  lines: string[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
  as?: 'h1' | 'h2' | 'h3';
  immediate?: boolean;
}

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const MaskedLines: React.FC<MaskedLinesProps> = ({
  lines,
  className = '',
  lineClassName = '',
  delay = 0,
  stagger = 0.08,
  as = 'h2',
  immediate = false,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.05 });
  const Tag = as;
  const shouldShow = immediate || prefersReducedMotion || inView;

  return (
    <Tag ref={ref} className={className}>
      {lines.map((line, i) => (
        <React.Fragment key={`${line}-${i}`}>
          <span className="block overflow-hidden pb-[0.1em] -mb-[0.1em]">
            <motion.span
              className={`block ${lineClassName}`}
              initial={prefersReducedMotion ? { y: 0, opacity: 1 } : { y: '104%', opacity: 0.001 }}
              animate={
                shouldShow
                  ? { y: '0%', opacity: 1 }
                  : { y: '104%', opacity: 0.001 }
              }
              transition={{
                duration: prefersReducedMotion ? 0 : 0.72,
                delay: delay + i * stagger,
                ease: EDITORIAL_EASE,
              }}
            >
              {line}
            </motion.span>
          </span>
          {i < lines.length - 1 ? ' ' : ''}
        </React.Fragment>
      ))}
    </Tag>
  );
};
