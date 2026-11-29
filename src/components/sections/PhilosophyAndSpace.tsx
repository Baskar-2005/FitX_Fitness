import React from 'react';
import { Wind, Compass, ShieldCheck, SlidersHorizontal } from 'lucide-react';
import { SiteConfig } from '../../data/siteConfig';
import { SectionMarker } from '../ui/SectionMarker';
import { EditorialImage } from '../ui/EditorialImage';
import { MaskedHeading } from '../reactbits/MaskedHeading';
import { ShinyText } from '../reactbits/ShinyText';
import { SplitTextReveal } from '../reactbits/SplitTextReveal';
import { SpotlightCard } from '../reactbits/SpotlightCard';

interface PhilosophyAndSpaceProps {
  config: SiteConfig;
  onOpenOwnerConfig: () => void;
}

export const PhilosophyAndSpace: React.FC<PhilosophyAndSpaceProps> = ({
  config,
  onOpenOwnerConfig,
}) => {
  return (
    <>
      {/* SECTION 02 — THE FIT X PHILOSOPHY */}
      <section
        id="about"
        className="relative py-24 md:py-32 bg-[#110F0D] border-b border-white/10 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/3 right-0 w-[500px] h-[500px] rounded-full bg-[#D4A853]/8 blur-[140px]"
        />

        <div className="relative z-10 max-w-[1320px] mx-auto px-6 md:px-10">
          <SectionMarker
            index="02"
            label="THE FIT X PHILOSOPHY"
            meta="BALANCE · CONSISTENCY · CLARITY"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Editorial Narrative with MaskedHeading & SplitTextReveal */}
            <div className="lg:col-span-7">
              <div
                style={{
                  fontSize: 'clamp(2.25rem, 4.2vw, 3.75rem)',
                }}
              >
                <MaskedHeading
                  as="h2"
                  className="font-editorial text-white tracking-[-0.02em] leading-[1.08] mb-8"
                  lines={[
                    <span key="p1">FITNESS SHOULD FEEL</span>,
                    <span key="p2">
                      LIKE{' '}
                      <span className="italic text-[#E6C378]">YOUR SPACE.</span>
                    </span>,
                  ]}
                />
              </div>

              <SplitTextReveal
                text="Every fitness journey is different. Find your rhythm, build consistency, and create a routine that works for you."
                className="text-lg md:text-xl text-[#FAF8F5] leading-[1.7] max-w-[60ch] mb-6"
                delay={0.08}
              />

              <SplitTextReveal
                text="Located on the 2nd Floor of Valli Vilas Commercial Complex on Bharathi Road, FIT X was conceived as a calm, air-conditioned training sanctuary in Pudupalayam, Cuddalore. Free from visual noise and intimidation, the studio brings together essential cardio and resistance training in a welcoming unisex setting."
                className="text-base text-[#9E9589] leading-[1.75] max-w-[62ch] mb-12"
                delay={0.16}
                stagger={0.015}
              />

              {/* Three Architectural Pillars as Interactive SpotlightCards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-4">
                {[
                  {
                    index: '01. RHYTHM',
                    title: 'Personal Pacing',
                    desc: 'Train at a sustainable cadence tailored to your schedule and current fitness baseline.',
                  },
                  {
                    index: '02. ENVIRONMENT',
                    title: 'Clean & Air-Conditioned',
                    desc: 'A well-maintained, climate-controlled indoor space designed for year-round training comfort in Cuddalore.',
                  },
                  {
                    index: '03. COMMUNITY',
                    title: 'Unisex Inclusivity',
                    desc: 'A respectful, friendly atmosphere where men and women train with confidence and mutual focus.',
                  },
                ].map((pillar, idx) => (
                  <SpotlightCard
                    key={pillar.index}
                    delay={idx * 0.1}
                    className="p-5"
                  >
                    <span className="font-num text-xs text-[#E6C378] uppercase tracking-[0.16em] block mb-2">
                      <ShinyText
                        text={pillar.index}
                        variant="gold"
                        speed={3.5}
                      />
                    </span>
                    <h3 className="font-display text-base font-medium text-white mb-1.5">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#9E9589] leading-relaxed">
                      {pillar.desc}
                    </p>
                  </SpotlightCard>
                ))}
              </div>
            </div>

            {/* Right Scroll-Linked Monograph SpotlightCard */}
            <div className="lg:col-span-5">
              <SpotlightCard className="p-6" delay={0.15}>
                <div className="flex items-center justify-between text-xs font-num uppercase tracking-[0.16em] text-[#9E9589] mb-4">
                  <span>MONOGRAPH PLATE · I</span>
                  <ShinyText
                    text="UNISEX STUDIO"
                    variant="champagne"
                    speed={3.5}
                  />
                </div>
                <EditorialImage
                  src="/src/assets/images/training_personal_wellness_1795885570468.jpg"
                  alt="Guided functional movement and personal attention in a calm studio"
                  containerClassName="aspect-[4/3] w-full border border-white/10"
                  className="group-hover:scale-105"
                  figureNumber="FIG. 02.1"
                  figureCaption="Attentive guidance and everyday balance"
                />
                <blockquote className="mt-6 pt-5 border-t border-white/10 font-editorial italic text-lg text-[#FAF8F5] leading-snug">
                  “Consistency flourishes when the space around you feels calm,
                  ordered, and genuinely welcoming.”
                </blockquote>
              </SpotlightCard>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03 — A SPACE DESIGNED FOR MOVEMENT */}
      <section
        id="experience"
        className="relative py-24 md:py-32 bg-[#090807] border-b border-white/10 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-10 left-10 w-[520px] h-[420px] rounded-full bg-[#D4A853]/10 blur-[140px]"
        />

        <div className="relative z-10 max-w-[1320px] mx-auto px-6 md:px-10">
          <SectionMarker
            index="03"
            label="A SPACE DESIGNED FOR MOVEMENT"
            meta="AIR-CONDITIONED STUDIO · PUDUPALAYAM"
          />

          {/* Two-Column Composition: Left Large Horizontal Image, Right Editorial Specs */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-7 flex flex-col">
              <SpotlightCard className="p-4 flex-1 flex flex-col justify-between">
                <EditorialImage
                  src={config.heroImages.studioInterior}
                  alt="Air-conditioned contemporary fitness studio interior with clean architectural lines"
                  containerClassName="aspect-[16/10] w-full border border-white/10"
                  className="group-hover:scale-[1.03]"
                />

                {/* Explicit Transparency Banner regarding Studio Photography */}
                <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-[#9E9589]">
                  <div className="flex items-center gap-2">
                    <Compass className="w-3.5 h-3.5 text-[#E6C378] shrink-0" />
                    <span>
                      {config.usingActualPremisesPhotos
                        ? 'Showing owner-supplied photographs of FIT X Pudupalayam.'
                        : 'Architectural concept visualization shown. Replaceable with verified premises photography.'}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={onOpenOwnerConfig}
                    className="inline-flex items-center gap-1.5 font-num text-[11px] uppercase tracking-[0.14em] text-[#E6C378] hover:underline cursor-pointer"
                  >
                    <SlidersHorizontal className="w-3 h-3" />
                    <span>Update Studio Photos</span>
                  </button>
                </div>
              </SpotlightCard>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between py-2">
              <div>
                <p className="font-num text-xs uppercase tracking-[0.18em] mb-3">
                  <ShinyText
                    text="CLIMATE-CONTROLLED ARCHITECTURE"
                    variant="gold"
                    speed={3.2}
                  />
                </p>

                <div
                  style={{
                    fontSize: 'clamp(2rem, 3.4vw, 3rem)',
                  }}
                >
                  <MaskedHeading
                    as="h2"
                    className="font-display font-semibold text-white tracking-[-0.03em] leading-[1.08] mb-6"
                    lines={[
                      <span key="c1">COMFORT MEETS</span>,
                      <span
                        key="c2"
                        className="font-editorial italic font-normal text-[#E6C378]"
                      >
                        COMMITMENT.
                      </span>,
                    ]}
                  />
                </div>

                <SplitTextReveal
                  text="Training in coastal Tamil Nadu demands an indoor climate where you can focus entirely on your breathing, posture, and effort. FIT X provides a dedicated air-conditioned unisex floor right on Bharathi Road, near A2B in Pudupalayam."
                  className="text-base text-[#D6CFC2] leading-[1.72] mb-6"
                  delay={0.1}
                  stagger={0.018}
                />

                <div className="space-y-4 border-t border-white/10 pt-6">
                  <SpotlightCard className="p-4" enableTilt={false} delay={0.12}>
                    <div className="flex items-start gap-3.5">
                      <Wind className="w-5 h-5 text-[#E6C378] shrink-0 mt-0.5" />
                      <div>
                        <h3 className="font-display text-sm font-medium text-white">
                          Air-Conditioned Training Floor
                        </h3>
                        <p className="text-xs text-[#9E9589] leading-relaxed mt-0.5">
                          Steady indoor climate control supporting longer, more
                          comfortable cardio and weight training sessions.
                        </p>
                      </div>
                    </div>
                  </SpotlightCard>

                  <SpotlightCard className="p-4" enableTilt={false} delay={0.2}>
                    <div className="flex items-start gap-3.5">
                      <ShieldCheck className="w-5 h-5 text-[#E6C378] shrink-0 mt-0.5" />
                      <div>
                        <h3 className="font-display text-sm font-medium text-white">
                          Clean & Well-Maintained Upkeep
                        </h3>
                        <p className="text-xs text-[#9E9589] leading-relaxed mt-0.5">
                          Consistently noted across community reviews for neat
                          arrangement and attentive daily maintenance.
                        </p>
                      </div>
                    </div>
                  </SpotlightCard>
                </div>
              </div>

              {/* Architectural Ledger Box */}
              <SpotlightCard className="mt-6 p-5" enableTilt={false} delay={0.25}>
                <p className="font-num text-[11px] uppercase tracking-[0.16em] text-[#E6C378] mb-2">
                  VERIFIED PREMISES DIRECTORY
                </p>
                <dl className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <dt className="text-[#9E9589]">Building</dt>
                    <dd className="font-medium text-white mt-0.5">
                      Valli Vilas Commercial Complex (2nd Floor)
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#9E9589]">Landmark</dt>
                    <dd className="font-medium text-white mt-0.5">
                      Near A2B, Bharathi Road, Pudupalayam
                    </dd>
                  </div>
                </dl>
              </SpotlightCard>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
