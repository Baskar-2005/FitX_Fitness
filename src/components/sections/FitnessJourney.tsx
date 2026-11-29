import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FITNESS_JOURNEY_STAGES } from '../../data/programs';
import { SectionMarker } from '../ui/SectionMarker';
import { EditorialImage } from '../ui/EditorialImage';
import { MaskedHeading } from '../reactbits/MaskedHeading';
import { ShinyText } from '../reactbits/ShinyText';
import { SplitTextReveal } from '../reactbits/SplitTextReveal';
import { SpotlightCard } from '../reactbits/SpotlightCard';

gsap.registerPlugin(ScrollTrigger);

export const FitnessJourney: React.FC = () => {
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || !sectionRef.current || !progressLineRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressLineRef.current,
        { scaleX: 0.25 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
            end: 'bottom 35%',
            scrub: true,
            onUpdate: (self) => {
              const idx = Math.min(
                FITNESS_JOURNEY_STAGES.length - 1,
                Math.floor(self.progress * FITNESS_JOURNEY_STAGES.length)
              );
              setActiveStageIdx(idx);
            },
          },
        }
      );
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  const currentStage = FITNESS_JOURNEY_STAGES[activeStageIdx];

  return (
    <section
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-[#090807] text-white border-b border-white/10 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[360px] rounded-full bg-[#D4A853]/10 blur-[150px]"
      />

      <div className="relative z-10 max-w-[1320px] mx-auto px-6 md:px-10">
        <SectionMarker
          index="05"
          label="THE FITNESS JOURNEY"
          meta="FOUR STAGES OF CONSISTENCY"
        />

        {/* Editorial Headline & Active Stage Counter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div
            style={{
              fontSize: 'clamp(2.25rem, 4.2vw, 3.75rem)',
            }}
          >
            <MaskedHeading
              as="h2"
              className="font-display font-semibold text-white tracking-[-0.03em] leading-[1.05]"
              lines={[
                <span key="j1">SMALL STEPS.</span>,
                <span
                  key="j2"
                  className="font-editorial italic font-normal text-[#E6C378]"
                >
                  STRONGER HABITS.
                </span>,
              ]}
            />
          </div>

          <div className="flex items-baseline gap-3 font-num">
            <ShinyText
              text="ACTIVE STAGE"
              variant="silver"
              speed={3}
              className="text-xs uppercase tracking-[0.18em]"
            />
            <span className="text-3xl font-semibold text-[#E6C378]">
              {currentStage.number}
            </span>
            <span className="text-sm text-white/50">/ 04</span>
          </div>
        </div>

        {/* Horizontal Progress Line */}
        <div className="relative h-[2px] w-full bg-white/15 mb-12 overflow-hidden">
          <div
            ref={progressLineRef}
            className="origin-left h-full w-full bg-gradient-to-r from-[#C59341] via-[#D4A853] to-[#E6C378] transition-transform duration-300"
            style={{
              transform: `scaleX(${(activeStageIdx + 1) / FITNESS_JOURNEY_STAGES.length})`,
            }}
          />
        </div>

        {/* Four Horizontal Interactive Story Stages */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {FITNESS_JOURNEY_STAGES.map((stage, idx) => {
            const isSelected = idx === activeStageIdx;
            return (
              <SpotlightCard
                key={stage.number}
                delay={idx * 0.08}
                className={
                  isSelected
                    ? 'border-[#D4A853] shadow-[0_0_30px_rgba(212,168,83,0.18)]'
                    : ''
                }
              >
                <button
                  type="button"
                  onClick={() => setActiveStageIdx(idx)}
                  className="w-full h-full text-left p-6 cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between font-num text-xs uppercase tracking-[0.18em] mb-6">
                      <span
                        className={
                          isSelected
                            ? 'text-[#E6C378] font-medium'
                            : 'text-white/50'
                        }
                      >
                        {stage.number} — {stage.stage}
                      </span>
                      {isSelected && (
                        <ShinyText
                          text="ACTIVE"
                          variant="gold"
                          speed={2.5}
                          className="text-[11px]"
                        />
                      )}
                    </div>

                    <p className="font-display text-4xl font-semibold tracking-[-0.03em] text-white mb-4">
                      {stage.stage}
                    </p>

                    <h3 className="font-editorial italic text-xl text-white/95 mb-3">
                      “{stage.headline}”
                    </h3>

                    <p className="text-sm text-[#9E9589] leading-relaxed">
                      {stage.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/10 font-num text-[11px] uppercase tracking-[0.15em] text-[#9E9589]">
                    {stage.editorialNote}
                  </div>
                </button>
              </SpotlightCard>
            );
          })}
        </div>

        {/* Featured Stage Visual Panel */}
        <SpotlightCard className="p-6 md:p-8" enableTilt={false}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <EditorialImage
                src={currentStage.image}
                alt={`${currentStage.stage} — ${currentStage.headline}`}
                containerClassName="aspect-[16/9] w-full border border-white/15"
              />
            </div>
            <div className="lg:col-span-5 space-y-4">
              <p className="font-num text-xs uppercase tracking-[0.2em]">
                <ShinyText
                  text={`STAGE ${currentStage.number} — ${currentStage.stage}`}
                  variant="gold"
                  speed={3}
                />
              </p>
              <h3 className="font-editorial text-2xl md:text-3xl text-white leading-snug">
                {currentStage.headline}
              </h3>
              <SplitTextReveal
                key={currentStage.number}
                text={currentStage.description}
                className="text-sm md:text-base text-[#D6CFC2] leading-relaxed"
                stagger={0.02}
              />
              <p className="text-xs text-[#9E9589] pt-2 font-num uppercase tracking-[0.14em]">
                GROUNDED IN PERSONAL PACE · NO UNREALISTIC GUARANTEES
              </p>
            </div>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
};
