import React, { useRef } from 'react';
import { motion, useInView } from 'motion/react';

interface MaskedHeadingProps {
  lines: React.ReactNode[];
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  lineClassName?: string;
  staggerDelay?: number;
  showSweepBar?: boolean;
}

/**
 * @react-bits/MaskedHeading-JS-CSS
 * Scroll-triggered line-by-line clip-mask heading reveal with champagne gold sweep curtain.
 */
export const MaskedHeading: React.FC<MaskedHeadingProps> = ({
  lines,
  as: Tag = 'h2',
  className = '',
  lineClassName = '',
  staggerDelay = 0.11,
  showSweepBar = true,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: false, margin: '-10% 0px -10% 0px' });

  return (
    <div ref={ref} className="relative">
      <Tag className={className}>
        {lines.map((line, index) => (
          <span
            key={index}
            className={`relative block overflow-hidden pb-1.5 ${lineClassName}`}
          >
            <motion.span
              initial={{ y: '112%', rotateZ: 2, opacity: 0 }}
              animate={
                isInView
                  ? { y: '0%', rotateZ: 0, opacity: 1 }
                  : { y: '112%', rotateZ: 2, opacity: 0 }
              }
              transition={{
                duration: 0.78,
                delay: index * staggerDelay,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="block will-change-transform"
            >
              {line}
            </motion.span>

            {showSweepBar && (
              <motion.span
                aria-hidden="true"
                initial={{ scaleX: 1, originX: 0 }}
                animate={
                  isInView
                    ? { scaleX: 0, originX: 1 }
                    : { scaleX: 1, originX: 0 }
                }
                transition={{
                  duration: 0.68,
                  delay: index * staggerDelay + 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#D4A853]/40 via-[#E6C378]/20 to-transparent"
              />
            )}
          </span>
        ))}
      </Tag>
    </div>
  );
};
