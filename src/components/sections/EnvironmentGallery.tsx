import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
} from 'lucide-react';
import { GalleryItem } from '../../data/gallery';
import { SectionMarker } from '../ui/SectionMarker';
import { EditorialImage } from '../ui/EditorialImage';
import { MaskedHeading } from '../reactbits/MaskedHeading';
import { ShinyText } from '../reactbits/ShinyText';
import { SplitTextReveal } from '../reactbits/SplitTextReveal';
import { SpotlightCard } from '../reactbits/SpotlightCard';

interface EnvironmentGalleryProps {
  items: GalleryItem[];
  onOpenOwnerConfig: () => void;
}

export const EnvironmentGallery: React.FC<EnvironmentGalleryProps> = ({
  items,
  onOpenOwnerConfig,
}) => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const primaryLandscape = items[0];
  const portraitLeft = items[1];
  const portraitRight = items[2];
  const secondaryLandscape = items[3];

  const handleNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % items.length);
  };

  const handlePrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + items.length) % items.length);
  };

  return (
    <section
      id="gallery"
      className="relative py-24 md:py-32 bg-[#110F0D] border-b border-white/10 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 right-10 w-[500px] h-[500px] rounded-full bg-[#D4A853]/10 blur-[140px]"
      />

      <div className="relative z-10 max-w-[1320px] mx-auto px-6 md:px-10">
        <SectionMarker
          index="06"
          label="THE FIT X ENVIRONMENT"
          meta="ARCHITECTURAL PHOTO SHOWCASE · EDITABLE GALLERY"
        />

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div
              style={{
                fontSize: 'clamp(2rem, 3.6vw, 3.25rem)',
              }}
            >
              <MaskedHeading
                as="h2"
                className="font-display font-semibold text-white tracking-[-0.03em] leading-[1.08] mb-3"
                lines={[
                  <span key="g1">
                    LIGHT, ORDER &{' '}
                    <span className="font-editorial italic font-normal text-[#E6C378]">
                      FOCUS.
                    </span>
                  </span>,
                ]}
              />
            </div>
            <SplitTextReveal
              text="An asymmetric visual study of calm training spaces. Click any plate to inspect in full-frame lightbox view."
              className="text-base text-[#9E9589] max-w-[58ch]"
              delay={0.08}
            />
          </div>

          <button
            type="button"
            onClick={onOpenOwnerConfig}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#171411] border border-white/15 hover:border-[#D4A853] text-xs font-num uppercase tracking-[0.14em] text-white transition-colors self-start md:self-auto cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#E6C378]" />
            <ShinyText text="Manage Studio Gallery" variant="silver" speed={3.5} />
          </button>
        </div>

        {/* Asymmetric Architectural Grid: Large Landscape + Two Smaller Portraits */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Primary Large Landscape Photograph */}
          {primaryLandscape && (
            <div className="lg:col-span-8">
              <SpotlightCard className="p-5">
                <div className="flex items-center justify-between text-xs font-num uppercase tracking-[0.15em] text-[#9E9589] mb-3">
                  <span className="text-[#E6C378] font-medium">
                    {primaryLandscape.figureNumber}
                  </span>
                  <ShinyText
                    text={primaryLandscape.zoneLabel}
                    variant="champagne"
                    speed={4}
                  />
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxIndex(0)}
                  aria-label={`Inspect ${primaryLandscape.title} in lightbox`}
                  className="group relative block w-full text-left overflow-hidden cursor-pointer border border-white/10"
                >
                  <EditorialImage
                    src={primaryLandscape.image}
                    alt={primaryLandscape.alt}
                    containerClassName="aspect-[16/10] w-full"
                    className="group-hover:scale-[1.04]"
                  />
                  <span className="absolute bottom-4 right-4 w-10 h-10 bg-[#090807]/90 border border-white/20 flex items-center justify-center text-white group-hover:bg-[#D4A853] group-hover:text-[#090807] transition-colors">
                    <Maximize2 className="w-4 h-4" />
                  </span>
                </button>

                <div className="mt-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg font-medium text-white">
                    {primaryLandscape.title}
                  </h3>
                  <p className="text-xs text-[#9E9589] font-editorial italic">
                    {primaryLandscape.isActualStudioPhoto
                      ? 'Verified Premises Photograph'
                      : 'Architectural Concept Plate'}
                  </p>
                </div>
              </SpotlightCard>
            </div>
          )}

          {/* First Smaller Portrait Image */}
          {portraitLeft && (
            <div className="lg:col-span-4">
              <SpotlightCard className="p-5" delay={0.1}>
                <div className="flex items-center justify-between text-xs font-num uppercase tracking-[0.15em] text-[#9E9589] mb-3">
                  <span className="text-[#E6C378] font-medium">
                    {portraitLeft.figureNumber}
                  </span>
                  <span>PORTRAIT STUDY</span>
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxIndex(1)}
                  aria-label={`Inspect ${portraitLeft.title} in lightbox`}
                  className="group relative block w-full text-left overflow-hidden cursor-pointer border border-white/10"
                >
                  <EditorialImage
                    src={portraitLeft.image}
                    alt={portraitLeft.alt}
                    containerClassName="aspect-[3/4] w-full"
                    className="group-hover:scale-[1.04]"
                  />
                  <span className="absolute bottom-4 right-4 w-10 h-10 bg-[#090807]/90 border border-white/20 flex items-center justify-center text-white group-hover:bg-[#D4A853] group-hover:text-[#090807] transition-colors">
                    <Maximize2 className="w-4 h-4" />
                  </span>
                </button>

                <h3 className="font-display text-base font-medium text-white mt-4">
                  {portraitLeft.title}
                </h3>
                <p className="text-xs text-[#9E9589] mt-1">
                  {portraitLeft.zoneLabel}
                </p>
              </SpotlightCard>
            </div>
          )}

          {/* Second Row Asymmetric Offset: Portrait Left + Landscape Right */}
          {portraitRight && (
            <div className="lg:col-span-5">
              <SpotlightCard className="p-5" delay={0.14}>
                <div className="flex items-center justify-between text-xs font-num uppercase tracking-[0.15em] text-[#9E9589] mb-3">
                  <span className="text-[#E6C378] font-medium">
                    {portraitRight.figureNumber}
                  </span>
                  <span>ARCHITECTURAL DETAIL</span>
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxIndex(2)}
                  aria-label={`Inspect ${portraitRight.title} in lightbox`}
                  className="group relative block w-full text-left overflow-hidden cursor-pointer border border-white/10"
                >
                  <EditorialImage
                    src={portraitRight.image}
                    alt={portraitRight.alt}
                    containerClassName="aspect-[4/4] w-full"
                    className="group-hover:scale-[1.04]"
                  />
                  <span className="absolute bottom-4 right-4 w-10 h-10 bg-[#090807]/90 border border-white/20 flex items-center justify-center text-white group-hover:bg-[#D4A853] group-hover:text-[#090807] transition-colors">
                    <Maximize2 className="w-4 h-4" />
                  </span>
                </button>

                <h3 className="font-display text-base font-medium text-white mt-4">
                  {portraitRight.title}
                </h3>
                <p className="text-xs text-[#9E9589] mt-1">
                  {portraitRight.zoneLabel}
                </p>
              </SpotlightCard>
            </div>
          )}

          {secondaryLandscape && (
            <div className="lg:col-span-7">
              <SpotlightCard className="p-5" delay={0.2}>
                <div className="flex items-center justify-between text-xs font-num uppercase tracking-[0.15em] text-[#9E9589] mb-3">
                  <span className="text-[#E6C378] font-medium">
                    {secondaryLandscape.figureNumber}
                  </span>
                  <span>{secondaryLandscape.zoneLabel}</span>
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxIndex(3)}
                  aria-label={`Inspect ${secondaryLandscape.title} in lightbox`}
                  className="group relative block w-full text-left overflow-hidden cursor-pointer border border-white/10"
                >
                  <EditorialImage
                    src={secondaryLandscape.image}
                    alt={secondaryLandscape.alt}
                    containerClassName="aspect-[16/10] w-full"
                    className="group-hover:scale-[1.04]"
                  />
                  <span className="absolute bottom-4 right-4 w-10 h-10 bg-[#090807]/90 border border-white/20 flex items-center justify-center text-white group-hover:bg-[#D4A853] group-hover:text-[#090807] transition-colors">
                    <Maximize2 className="w-4 h-4" />
                  </span>
                </button>

                <div className="mt-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg font-medium text-white">
                    {secondaryLandscape.title}
                  </h3>
                  <p className="text-xs text-[#9E9589]">
                    {secondaryLandscape.zoneLabel}
                  </p>
                </div>
              </SpotlightCard>
            </div>
          )}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && items[lightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 md:p-10"
            onClick={() => setLightboxIndex(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Architectural gallery lightbox"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#171411] border border-white/15 max-w-4xl w-full p-5 md:p-8"
            >
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/10">
                <div className="flex items-center gap-3 font-num text-xs uppercase tracking-[0.16em]">
                  <span className="text-[#E6C378] font-medium">
                    {items[lightboxIndex].figureNumber}
                  </span>
                  <span aria-hidden="true" className="text-white/30">
                    ·
                  </span>
                  <span className="text-white">
                    {items[lightboxIndex].title}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous gallery photograph"
                    onClick={handlePrev}
                    className="w-9 h-9 border border-white/15 bg-[#090807] flex items-center justify-center text-white hover:border-[#D4A853] cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next gallery photograph"
                    onClick={handleNext}
                    className="w-9 h-9 border border-white/15 bg-[#090807] flex items-center justify-center text-white hover:border-[#D4A853] cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Close gallery lightbox"
                    onClick={() => setLightboxIndex(null)}
                    className="w-9 h-9 border border-white/15 bg-[#D4A853] text-[#090807] flex items-center justify-center cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="max-h-[65vh] overflow-hidden bg-[#090807] border border-white/10">
                <EditorialImage
                  src={items[lightboxIndex].image}
                  alt={items[lightboxIndex].alt}
                  containerClassName="w-full h-[50vh] md:h-[58vh]"
                />
              </div>

              <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#9E9589]">
                <p className="max-w-2xl leading-relaxed">
                  {items[lightboxIndex].caption}
                </p>
                <span className="font-num uppercase tracking-[0.14em] text-[#E6C378] shrink-0">
                  PLATE {lightboxIndex + 1} OF {items.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
