import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Info,
  ArrowUpRight,
  X,
} from 'lucide-react';
import { TrainingProgram } from '../../data/programs';
import { filterTrainingPrograms } from '../../utils/studioLogic';
import { SectionMarker } from '../ui/SectionMarker';
import { EditorialImage } from '../ui/EditorialImage';
import { MaskedHeading } from '../reactbits/MaskedHeading';
import { ShinyText } from '../reactbits/ShinyText';
import { SplitTextReveal } from '../reactbits/SplitTextReveal';
import { SpotlightCard } from '../reactbits/SpotlightCard';

interface TrainingStylesProps {
  programs: TrainingProgram[];
  onSelectProgramForEnquiry: (programTitle: string) => void;
  onOpenOwnerConfig: () => void;
}

const FILTER_TABS: {
  id: 'all' | 'strength' | 'cardio' | 'guidance';
  label: string;
}[] = [
  { id: 'all', label: 'All Styles' },
  { id: 'strength', label: 'Strength & Weights' },
  { id: 'cardio', label: 'Cardio & General' },
  { id: 'guidance', label: 'Personal Guidance' },
];

export const TrainingStyles: React.FC<TrainingStylesProps> = ({
  programs,
  onSelectProgramForEnquiry,
  onOpenOwnerConfig,
}) => {
  const [activeGroup, setActiveGroup] = useState<
    'all' | 'strength' | 'cardio' | 'guidance'
  >('all');
  const [selectedProgram, setSelectedProgram] =
    useState<TrainingProgram | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const filteredPrograms = filterTrainingPrograms(programs, activeGroup);

  const handleHorizontalScroll = (direction: 'left' | 'right') => {
    if (!scrollContainerRef.current) return;
    const distance = direction === 'left' ? -380 : 380;
    scrollContainerRef.current.scrollBy({
      left: distance,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="training"
      className="relative py-24 md:py-32 bg-[#110F0D] border-b border-white/10 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-1/3 w-[540px] h-[380px] rounded-full bg-[#D4A853]/10 blur-[140px]"
      />

      <div className="relative z-10 max-w-[1320px] mx-auto px-6 md:px-10">
        <SectionMarker
          index="04"
          label="DISCOVER YOUR TRAINING STYLE"
          meta="MOVEMENT DISCIPLINES · CONFIGURABLE"
        />

        {/* Header Row + Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div>
            <div
              style={{
                fontSize: 'clamp(2rem, 3.6vw, 3.25rem)',
              }}
            >
              <MaskedHeading
                as="h2"
                className="font-display font-semibold text-white tracking-[-0.03em] leading-[1.08] mb-4"
                lines={[
                  <span key="t1">
                    EXPLORE YOUR{' '}
                    <span className="font-editorial italic font-normal text-[#E6C378]">
                      RHYTHM.
                    </span>
                  </span>,
                ]}
              />
            </div>
            <SplitTextReveal
              text="Select a training focus below to inspect how different movement disciplines fit into a balanced weekly routine at FIT X."
              className="text-base text-[#9E9589] max-w-[58ch] leading-relaxed"
              delay={0.08}
            />
          </div>

          {/* Interactive Filter Tabs (Functional Buttons) & Scroll Arrows */}
          <div className="flex flex-wrap items-center justify-between lg:justify-end gap-4">
            <div
              role="tablist"
              aria-label="Filter training styles"
              className="flex flex-wrap items-center gap-1 p-1 bg-[#171411] border border-white/10"
            >
              {FILTER_TABS.map((tab) => {
                const active = activeGroup === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveGroup(tab.id)}
                    className={`px-3.5 py-2 text-xs font-num uppercase tracking-[0.12em] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#D4A853] text-[#090807] font-semibold'
                        : 'text-[#9E9589] hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="hidden sm:flex items-center gap-2">
              <button
                type="button"
                aria-label="Scroll training cards left"
                onClick={() => handleHorizontalScroll('left')}
                className="w-10 h-10 border border-white/15 bg-[#171411] hover:border-[#D4A853] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Scroll training cards right"
                onClick={() => handleHorizontalScroll('right')}
                className="w-10 h-10 border border-white/15 bg-[#171411] hover:border-[#D4A853] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Sophisticated Horizontal Card Layout with 3D SpotlightCards */}
        <div
          ref={scrollContainerRef}
          className="flex gap-6 overflow-x-auto pb-6 snap-x snap-mandatory scrollbar-thin"
        >
          {filteredPrograms.map((program, idx) => (
            <div
              key={program.id}
              className="snap-start shrink-0 w-[86vw] sm:w-[340px] md:w-[360px]"
            >
              <SpotlightCard
                delay={idx * 0.08}
                className="group h-full flex flex-col justify-between p-5"
              >
                <div>
                  {/* Top Index & Category Metadata */}
                  <div className="flex items-center justify-between text-xs font-num uppercase tracking-[0.16em] text-[#9E9589] mb-4">
                    <span className="text-[#E6C378] font-medium">
                      {program.number}
                    </span>
                    <ShinyText
                      text={
                        program.ownerVerified
                          ? 'VERIFIED PROGRAM'
                          : 'SUGGESTED DISCIPLINE'
                      }
                      variant="champagne"
                      speed={4}
                    />
                  </div>

                  {/* Large Photographic Image */}
                  <div className="overflow-hidden mb-5 border border-white/10 bg-[#090807]">
                    <EditorialImage
                      src={program.image}
                      alt={program.imageAlt}
                      containerClassName="aspect-[4/3] w-full"
                      className="group-hover:scale-105"
                    />
                  </div>

                  {/* Minimal Title & Short Description */}
                  <h3 className="font-display text-xl font-medium text-white group-hover:translate-x-1 transition-transform duration-300 mb-2.5">
                    {program.title}
                  </h3>

                  <p className="text-sm text-[#9E9589] leading-relaxed mb-5">
                    {program.shortDescription}
                  </p>

                  {/* Unboxed Focus Metadata */}
                  <div className="text-[11px] font-num uppercase tracking-[0.13em] text-[#D6CFC2] pb-5 border-b border-white/10">
                    {program.focusAreas.join(' · ')}
                  </div>
                </div>

                {/* Card Interactive Footer */}
                <div className="pt-4 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProgram(program)}
                    className="inline-flex items-center gap-2 text-xs font-num uppercase tracking-[0.15em] text-white group-hover:text-[#E6C378] transition-colors cursor-pointer"
                  >
                    <span>Explore Discipline</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectProgramForEnquiry(program.title)}
                    aria-label={`Enquire about ${program.title}`}
                    className="text-xs font-num uppercase tracking-[0.14em] text-[#E6C378] hover:underline cursor-pointer"
                  >
                    Enquire
                  </button>
                </div>
              </SpotlightCard>
            </div>
          ))}
        </div>

        {/* Transparent Service Availability Notice */}
        <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-[#9E9589]">
          <div className="flex items-center gap-2">
            <Info className="w-4 h-4 text-[#E6C378] shrink-0" />
            <span>
              Training categories above represent general fitness disciplines.
              Confirm current coaching availability and floor timings directly
              with the studio.
            </span>
          </div>
          <button
            type="button"
            onClick={onOpenOwnerConfig}
            className="font-num text-[11px] uppercase tracking-[0.15em] text-[#E6C378] hover:underline cursor-pointer"
          >
            Customize Categories (Owner)
          </button>
        </div>
      </div>

      {/* Discipline Detail Modal */}
      <AnimatePresence>
        {selectedProgram && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelectedProgram(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="discipline-dialog-title"
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#171411] border border-white/15 max-w-xl w-full p-6 md:p-8 shadow-2xl"
            >
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/10">
                <ShinyText
                  text={`DISCIPLINE ${selectedProgram.number} · FIT X STUDIO`}
                  variant="gold"
                  speed={3}
                  className="font-num text-xs uppercase tracking-[0.18em]"
                />
                <button
                  type="button"
                  aria-label="Close discipline overview"
                  onClick={() => setSelectedProgram(null)}
                  className="w-9 h-9 border border-white/15 bg-[#090807] flex items-center justify-center text-white hover:border-[#D4A853] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="mb-6">
                <EditorialImage
                  src={selectedProgram.image}
                  alt={selectedProgram.imageAlt}
                  containerClassName="aspect-[16/9] w-full border border-white/10"
                />
              </div>

              <h3
                id="discipline-dialog-title"
                className="font-display text-2xl font-semibold text-white mb-3"
              >
                {selectedProgram.title}
              </h3>

              <p className="text-sm text-[#D6CFC2] leading-relaxed mb-4">
                {selectedProgram.editorialDetail}
              </p>

              <div className="py-3 border-y border-white/10 text-xs font-num uppercase tracking-[0.14em] text-[#9E9589] mb-6">
                FOCUS: {selectedProgram.focusAreas.join(' · ')}
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProgram(null)}
                  className="px-5 py-2.5 border border-white/15 bg-[#090807] text-xs font-num uppercase tracking-[0.14em] text-white cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const title = selectedProgram.title;
                    setSelectedProgram(null);
                    onSelectProgramForEnquiry(title);
                  }}
                  className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#D4A853] text-[#090807] font-semibold text-xs font-num uppercase tracking-[0.14em] hover:bg-[#E6C378] transition-colors cursor-pointer"
                >
                  <span>Enquire About Availability</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
