import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowDownRight,
  ArrowUpRight,
  MapPin,
  Star,
  Wind,
  Compass,
  Sparkles,
} from 'lucide-react';
import { SiteConfig } from '../../data/siteConfig';
import { EditorialImage } from '../ui/EditorialImage';
import { MaskedHeading } from '../reactbits/MaskedHeading';
import { ShinyText } from '../reactbits/ShinyText';
import { SplitTextReveal } from '../reactbits/SplitTextReveal';
import { SpotlightCard } from '../reactbits/SpotlightCard';
import { NumberTicker } from '../reactbits/NumberTicker';

interface HeroProps {
  config: SiteConfig;
  onNavigateSection: (sectionId: string) => void;
}

interface HeroScene {
  id: string;
  code: string;
  label: string;
  title: string;
  subtitle: string;
  image: string;
  spec: string;
}

export const Hero: React.FC<HeroProps> = ({ config, onNavigateSection }) => {
  const scenes: HeroScene[] = [
    {
      id: 'atrium',
      code: '01',
      label: 'Unisex Training Atrium',
      title: 'Calm Focus & Everyday Consistency',
      subtitle: 'Bharathi Road, Near A2B, Pudupalayam',
      image: config.heroImages.portraitHero,
      spec: 'CLIMATE-CONTROLLED A/C · UNISEX FLOOR',
    },
    {
      id: 'ac-floor',
      code: '02',
      label: 'A/C Studio Architecture',
      title: 'Spacious Movement & Cardio Lanes',
      subtitle: '2nd Floor, Valli Vilas Commercial Complex',
      image: config.heroImages.studioInterior,
      spec: 'NATURAL DAYLIGHT · CLEAN DAILY UPKEEP',
    },
    {
      id: 'strength-bay',
      code: '03',
      label: 'Free-Weight & Resistance',
      title: 'Precision Strength & Conditioning',
      subtitle: 'Pudupalayam, Cuddalore – 607001',
      image: '/src/assets/images/training_strength_studio_1795885566918.jpg',
      spec: 'PROGRESSIVE OVERLOAD · FRIENDLY GUIDANCE',
    },
  ];

  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const currentScene = scenes[activeSceneIndex];

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-20 pb-12 md:pt-24 md:pb-14 bg-[#090807] overflow-hidden border-b border-white/10"
    >
      {/* Warm Champagne Gold & Bronze Ambient Architectural Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/4 w-[680px] h-[440px] rounded-full bg-[#D4A853]/12 blur-[150px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-10 w-[560px] h-[420px] rounded-full bg-[#C59341]/10 blur-[140px]"
      />

      {/* Subtle Architectural Grid Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #FAF8F5 1px, transparent 1px), linear-gradient(to bottom, #FAF8F5 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
      />

      <div className="relative z-10 max-w-[1320px] mx-auto px-6 md:px-10">
        {/* Top Architectural Metadata Bar — Zero-Pill Discipline */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-6 border-b border-white/10 text-xs font-num uppercase tracking-[0.18em] text-[#9E9589]"
        >
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <ShinyText
              text="UNISEX FITNESS STUDIO"
              variant="silver"
              speed={3.5}
              className="font-medium"
            />
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <ShinyText
              text="AIR-CONDITIONED GYM"
              variant="gold"
              speed={3}
              className="font-semibold"
            />
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <span className="text-[#D6CFC2]">PUDUPALAYAM, CUDDALORE</span>
          </div>

          <div className="hidden md:flex items-center gap-3 text-[#D6CFC2]">
            <span>11.7480° N, 79.7714° E</span>
            <span aria-hidden="true" className="text-white/25">
              /
            </span>
            <ShinyText
              text="VALLI VILAS COMPLEX · NEAR A2B"
              variant="champagne"
              speed={4}
            />
          </div>
        </motion.div>

        {/* Main Asymmetric Architectural Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch mb-6">
          {/* Left 6 Columns: Monumental Editorial Typography & Interactive Studio Manifesto */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              {/* Kicker with Gold Diamond Accent */}
              <div className="inline-flex items-center gap-2.5 mb-3">
                <Sparkles className="w-3.5 h-3.5 text-[#E6C378]" />
                <ShinyText
                  text="FIT X — FITNESS, REDEFINED."
                  variant="gold"
                  speed={3}
                  className="font-num text-xs uppercase tracking-[0.26em] font-semibold"
                />
              </div>

              {/* Monumental Display Headline with @react-bits/MaskedHeading-JS-CSS */}
              <div
                style={{
                  fontSize: 'clamp(2.75rem, 5.4vw, 4.85rem)',
                }}
              >
                <MaskedHeading
                  as="h1"
                  className="font-display font-bold text-[#FAF8F5] tracking-[-0.04em] leading-[0.96] mb-5"
                  lines={[
                    <span key="h1" className="block">
                      FIND YOUR
                    </span>,
                    <span key="h2" className="block">
                      <span className="shiny-gold-word font-editorial italic font-normal pr-3">
                        FIT.
                      </span>{' '}
                      <span className="font-editorial font-normal text-3xl sm:text-4xl md:text-5xl text-[#D6CFC2] align-middle">
                        OWN IT.
                      </span>
                    </span>,
                  ]}
                />
              </div>

              {/* Editorial Lead Copy with Word-by-Word Blur Reveal */}
              <SplitTextReveal
                text="A modern air-conditioned sanctuary to move, build strength, and make fitness part of your everyday life in Pudupalayam, Cuddalore."
                className="text-base md:text-lg text-[#D6CFC2] leading-[1.65] max-w-[52ch] mb-6"
                delay={0.12}
                stagger={0.022}
              />

              {/* Primary & Secondary Luxury CTAs */}
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onNavigateSection('training')}
                  className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-[#D4A853] via-[#E6C378] to-[#D4A853] text-[#090807] font-num font-semibold text-xs uppercase tracking-[0.18em] transition-all whitespace-nowrap shrink-0 cursor-pointer shadow-[0_0_35px_rgba(212,168,83,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6C378]"
                >
                  <span>DISCOVER FIT X</span>
                  <ArrowDownRight className="w-4 h-4 text-[#090807]" />
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onNavigateSection('contact')}
                  className="inline-flex items-center gap-3 px-7 py-4 bg-[#171411] text-[#FAF8F5] border border-white/15 hover:border-[#D4A853] font-num text-xs uppercase tracking-[0.18em] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6C378]"
                >
                  <span>VISIT OUR STUDIO</span>
                  <ArrowUpRight className="w-4 h-4 text-[#E6C378]" />
                </motion.button>
              </div>
            </div>

            {/* Interactive 3-Scene Architectural Switcher Deck */}
            <div className="pt-5 border-t border-white/10">
              <div className="flex items-center justify-between text-[11px] font-num uppercase tracking-[0.18em] text-[#9E9589] mb-2.5">
                <span>INTERACTIVE STUDIO VIEWPORT</span>
                <span className="text-[#E6C378]">
                  PLATE {currentScene.code} / 03
                </span>
              </div>

              <div
                role="tablist"
                aria-label="Hero studio scenes"
                className="grid grid-cols-3 gap-2.5"
              >
                {scenes.map((scene, idx) => {
                  const isActive = idx === activeSceneIndex;
                  return (
                    <button
                      key={scene.id}
                      type="button"
                      role="tab"
                      data-testid={`hero-scene-tab-${idx}`}
                      aria-selected={isActive}
                      onClick={() => setActiveSceneIndex(idx)}
                      className={`text-left p-3 border transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#1F1B17] border-[#D4A853] shadow-[0_0_20px_rgba(212,168,83,0.14)]'
                          : 'bg-[#110F0D] border-white/10 hover:border-white/25'
                      }`}
                    >
                      <div className="flex items-center justify-between font-num text-[11px] mb-1">
                        <span
                          className={
                            isActive
                              ? 'text-[#E6C378] font-semibold'
                              : 'text-[#9E9589]'
                          }
                        >
                          {scene.code}
                        </span>
                        {isActive && (
                          <span className="text-[10px] uppercase tracking-[0.14em] text-[#E6C378]">
                            LIVE
                          </span>
                        )}
                      </div>
                      <p className="font-display text-xs font-medium text-white truncate">
                        {scene.label}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right 6 Columns: Layered Architectural Showcase Viewport with Animated Scene Transitions */}
          <div className="lg:col-span-6 relative flex flex-col">
            <SpotlightCard
              className="flex-1 p-3.5 flex flex-col justify-between"
              enableTilt
            >
              {/* Top Frame Header */}
              <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-white/10 text-[11px] font-num uppercase tracking-[0.16em] text-[#9E9589]">
                <span className="inline-flex items-center gap-1.5 text-[#E6C378]">
                  <Compass className="w-3.5 h-3.5" />
                  <span>{currentScene.spec}</span>
                </span>
                <span>
                  {config.usingActualPremisesPhotos
                    ? 'VERIFIED STUDIO PHOTO'
                    : 'ARCHITECTURAL STUDY'}
                </span>
              </div>

              {/* Animated Scene Image Canvas */}
              <div className="relative h-[340px] sm:h-[370px] lg:h-[385px] overflow-hidden border border-white/10 bg-[#090807]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentScene.id}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full h-full"
                  >
                    <EditorialImage
                      src={currentScene.image}
                      alt={`${currentScene.label} — ${currentScene.title}`}
                      containerClassName="w-full h-full"
                      className="group-hover:scale-[1.03] object-[center_32%]"
                      priority
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Measured Gradient Scrim for Bottom Overlay Legibility */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090807] via-[#090807]/35 to-transparent"
                />

                {/* Rotating Gold Architectural Emblem in Top-Right Corner */}
                <div
                  aria-hidden="true"
                  className="hidden sm:flex absolute top-4 right-4 w-20 h-20 rounded-full bg-[#090807]/80 backdrop-blur-md border border-[#D4A853]/40 items-center justify-center"
                >
                  <svg
                    viewBox="0 0 100 100"
                    className="w-16 h-16 animate-slow-spin text-[#E6C378]"
                  >
                    <circle
                      cx="50"
                      cy="50"
                      r="38"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="0.75"
                      strokeDasharray="3 4"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="0.6"
                    />
                    <line
                      x1="50"
                      y1="8"
                      x2="50"
                      y2="22"
                      stroke="currentColor"
                      strokeWidth="1"
                    />
                    <line
                      x1="50"
                      y1="78"
                      x2="50"
                      y2="92"
                      stroke="currentColor"
                      strokeWidth="1"
                    />
                    <line
                      x1="8"
                      y1="50"
                      x2="22"
                      y2="50"
                      stroke="currentColor"
                      strokeWidth="1"
                    />
                    <line
                      x1="78"
                      y1="50"
                      x2="92"
                      y2="50"
                      stroke="currentColor"
                      strokeWidth="1"
                    />
                  </svg>
                </div>

                {/* Bottom Overlay Caption Panel */}
                <div className="absolute bottom-4 left-4 right-4 bg-[#110F0D]/92 backdrop-blur-xl border border-white/15 p-4 sm:p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-num text-[11px] uppercase tracking-[0.16em] text-[#E6C378] mb-1">
                        SCENE {currentScene.code} · {currentScene.label}
                      </p>
                      <h2 className="font-display text-sm sm:text-base font-semibold text-white">
                        {currentScene.title}
                      </h2>
                      <p className="text-xs text-[#9E9589] mt-0.5">
                        {currentScene.subtitle}
                      </p>
                    </div>

                    <a
                      href={config.address.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Open studio location in Google Maps"
                      className="w-10 h-10 shrink-0 border border-[#D4A853]/40 bg-[#171411] hover:bg-[#D4A853] hover:text-[#090807] text-[#E6C378] flex items-center justify-center transition-colors"
                    >
                      <MapPin className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </div>
        </div>

        {/* Full-Width 4-Column Architectural Dossier Bar Below Hero Split */}
        <SpotlightCard className="p-5 sm:p-6" enableTilt={false}>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 items-center">
            {/* Column 1: Verified Google Rating */}
            <div>
              <p className="font-num text-[11px] uppercase tracking-[0.16em] text-[#9E9589] mb-1">
                VERIFIED GOOGLE RATING
              </p>
              <div className="flex items-baseline gap-1.5">
                <NumberTicker
                  value={config.rating.score}
                  decimals={1}
                  className="font-num text-2xl sm:text-3xl font-semibold text-white"
                />
                <span className="font-num text-xs text-[#9E9589]">
                  / {config.rating.maxScore}
                </span>
                <Star className="w-3.5 h-3.5 text-[#E6C378] fill-[#E6C378] ml-1 self-center" />
              </div>
              <p className="text-xs text-[#D6CFC2] mt-0.5 font-num">
                <NumberTicker value={config.rating.reviewCount} decimals={0} />{' '}
                Google Reviews
              </p>
            </div>

            {/* Column 2: Climate-Controlled Facility */}
            <div className="border-l border-white/10 pl-4 sm:pl-6">
              <p className="font-num text-[11px] uppercase tracking-[0.16em] text-[#9E9589] mb-1">
                STUDIO ENVIRONMENT
              </p>
              <p className="font-display text-lg sm:text-xl font-medium text-white flex items-center gap-2 whitespace-nowrap">
                <Wind className="w-4 h-4 text-[#E6C378] shrink-0" />
                <span>A/C Unisex Gym</span>
              </p>
              <p className="text-xs text-[#D6CFC2] mt-0.5">
                Cardio & Strength Floor
              </p>
            </div>

            {/* Column 3: Verified Sunday Opening */}
            <div className="border-t lg:border-t-0 lg:border-l border-white/10 pt-4 lg:pt-0 lg:pl-6">
              <p className="font-num text-[11px] uppercase tracking-[0.16em] text-[#9E9589] mb-1">
                VERIFIED SUNDAY TIMING
              </p>
              <p className="font-num text-lg sm:text-xl font-medium text-[#E6C378] whitespace-nowrap">
                Opens 5:30 AM
              </p>
              <p className="text-xs text-[#D6CFC2] mt-0.5">
                Editable Weekday Schedule
              </p>
            </div>

            {/* Column 4: Location & Scroll Trigger */}
            <div className="border-t lg:border-t-0 border-l border-white/10 pt-4 lg:pt-0 pl-4 sm:pl-6 flex flex-col justify-between">
              <p className="font-num text-[11px] uppercase tracking-[0.16em] text-[#9E9589] mb-1">
                BHARATHI ROAD, CUDDALORE
              </p>
              <p className="text-xs text-white font-medium">
                2nd Floor, Valli Vilas Complex, Near A2B
              </p>
              <button
                type="button"
                onClick={() => onNavigateSection('about')}
                className="mt-2 inline-flex items-center gap-1.5 font-num text-[11px] uppercase tracking-[0.16em] text-[#E6C378] hover:underline cursor-pointer"
              >
                <span>Scroll Monograph</span>
                <ArrowDownRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
};
