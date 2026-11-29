import React from 'react';
import { motion } from 'motion/react';
import { ShinyText } from '../reactbits/ShinyText';

interface SectionMarkerProps {
  index: string;
  label: string;
  meta?: string;
}

export const SectionMarker: React.FC<SectionMarkerProps> = ({
  index,
  label,
  meta,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, margin: '-5% 0px' }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="relative flex flex-wrap items-center justify-between gap-4 pb-5 mb-10 border-b border-white/10 text-[#9E9589]"
    >
      {/* Animated scroll-triggered champagne gold line accent */}
      <motion.span
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: false }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className="origin-left absolute bottom-[-1px] left-0 w-28 h-[2px] bg-gradient-to-r from-[#D4A853] to-[#E6C378]"
      />

      <div className="flex items-center gap-3 text-xs tracking-[0.2em] uppercase font-num">
        <span className="text-[#E6C378] font-semibold">{index}</span>
        <span aria-hidden="true" className="text-white/25">
          /
        </span>
        <ShinyText
          text={label}
          variant="silver"
          speed={3.5}
          className="font-medium"
        />
      </div>
      {meta && (
        <div className="text-xs tracking-[0.16em] uppercase font-num">
          <ShinyText text={meta} variant="gold" speed={4.5} />
        </div>
      )}
    </motion.div>
  );
};
