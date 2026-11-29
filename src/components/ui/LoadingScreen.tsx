import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShinyText } from '../reactbits/ShinyText';

interface LoadingScreenProps {
  onFinished?: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onFinished }) => {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') {
        return false;
      }
    }
    return true;
  });

  useEffect(() => {
    if (!isVisible) {
      onFinished?.();
      return;
    }

    const duration = 2100; // 2.1s smooth architectural counter
    const startTime = performance.now();
    let frameId: number;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const ratio = Math.min(elapsed / duration, 1);
      // Ease out quart
      const eased = 1 - Math.pow(1 - ratio, 4);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        frameId = window.requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setIsVisible(false);
          onFinished?.();
        }, 260);
      }
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [isVisible, onFinished]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="fitx-loading-screen"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: '-100%',
            transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] bg-[#090807] text-[#FAF8F5] flex flex-col justify-between p-6 md:p-12 select-none overflow-hidden"
        >
          {/* Ambient warm champagne radial glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full bg-[#D4A853]/12 blur-[150px]"
          />

          {/* Architectural Grid Lines */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-6 md:inset-12 border border-white/10"
          />

          {/* Top Bar inside Loader */}
          <div className="relative z-10 flex items-center justify-between text-xs font-num uppercase tracking-[0.22em] text-[#9E9589] px-2 pt-2">
            <span>FIT X UNISEX FITNESS STUDIO</span>
            <span className="hidden sm:inline text-[#E6C378]">
              A/C GYM · PUDUPALAYAM, CUDDALORE
            </span>
            <button
              type="button"
              onClick={() => {
                setIsVisible(false);
                onFinished?.();
              }}
              className="text-[11px] font-num uppercase tracking-[0.18em] text-[#E6C378] hover:text-white transition-colors cursor-pointer"
            >
              Skip Intro →
            </button>
          </div>

          {/* Center Monumental Brand Reveal */}
          <div className="relative z-10 my-auto flex flex-col items-center text-center px-4">
            {/* Animated Architectural Geometric Mark */}
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="mb-8 relative w-20 h-20 flex items-center justify-center"
            >
              <svg
                viewBox="0 0 100 100"
                className="w-full h-full text-[#D4A853]"
              >
                <circle
                  cx="50"
                  cy="50"
                  r="46"
                  fill="none"
                  stroke="rgba(212,168,83,0.22)"
                  strokeWidth="1"
                />
                <motion.circle
                  cx="50"
                  cy="50"
                  r="46"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeDasharray="290"
                  strokeDashoffset={290 - (290 * progress) / 100}
                />
                <line
                  x1="32"
                  y1="68"
                  x2="68"
                  y2="32"
                  stroke="currentColor"
                  strokeWidth="1.75"
                />
                <line
                  x1="32"
                  y1="32"
                  x2="68"
                  y2="68"
                  stroke="currentColor"
                  strokeWidth="1.75"
                />
              </svg>
            </motion.div>

            <div className="overflow-hidden mb-3">
              <motion.p
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="font-num text-xs uppercase tracking-[0.28em] text-[#E6C378]"
              >
                <ShinyText
                  text="ARCHITECTURAL WELLNESS & STRENGTH"
                  variant="champagne"
                  speed={2.5}
                />
              </motion.p>
            </div>

            <div className="overflow-hidden">
              <motion.div
                initial={{ y: '105%' }}
                animate={{ y: 0 }}
                transition={{
                  duration: 0.7,
                  delay: 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="font-display font-bold tracking-[-0.04em] leading-none text-white"
                style={{ fontSize: 'clamp(3.2rem, 8vw, 6.5rem)' }}
              >
                FIT <span className="shiny-gold-word font-editorial italic font-normal">X</span>
              </motion.div>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25, duration: 0.5 }}
              className="mt-4 font-editorial italic text-base md:text-lg text-[#D6CFC2]"
            >
              “Find your fit. Own your journey.”
            </motion.p>
          </div>

          {/* Bottom Progress Bar & Large Tabular Percentage Counter */}
          <div className="relative z-10 px-2 pb-2">
            <div className="flex items-end justify-between gap-4 mb-3">
              <div className="text-xs font-num uppercase tracking-[0.18em] text-[#9E9589]">
                <span>BHARATHI ROAD · NEAR A2B · CUDDALORE</span>
              </div>
              <div className="font-num text-3xl md:text-5xl font-semibold text-[#E6C378] tabular-nums leading-none">
                {String(progress).padStart(3, '0')}
                <span className="text-base text-[#9E9589] ml-1">%</span>
              </div>
            </div>

            <div className="h-[2px] w-full bg-white/10 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[#C59341] via-[#E6C378] to-[#FAF8F5]"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
