import React, { useRef } from 'react';
import { motion, useInView } from 'motion/react';

interface SplitTextRevealProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  mode?: 'words' | 'chars';
}

/**
 * React Bits SplitText + BlurFade scroll-triggered word/character animation.
 */
export const SplitTextReveal: React.FC<SplitTextRevealProps> = ({
  text,
  className = '',
  delay = 0,
  stagger = 0.028,
  mode = 'words',
}) => {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const isInView = useInView(containerRef, {
    once: false,
    margin: '-8% 0px -8% 0px',
  });

  const tokens = mode === 'words' ? text.split(' ') : text.split('');

  return (
    <p ref={containerRef} className={className}>
      {tokens.map((token, idx) => (
        <motion.span
          key={idx}
          initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
          animate={
            isInView
              ? { opacity: 1, y: 0, filter: 'blur(0px)' }
              : { opacity: 0, y: 14, filter: 'blur(6px)' }
          }
          transition={{
            duration: 0.52,
            delay: delay + idx * stagger,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="inline-block will-change-transform"
        >
          {token}
          {mode === 'words' && idx < tokens.length - 1 ? '\u00A0' : ''}
        </motion.span>
      ))}
    </p>
  );
};
