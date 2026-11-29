import React from 'react';
import { ArrowUpRight, SlidersHorizontal } from 'lucide-react';
import { SiteConfig } from '../../data/siteConfig';
import { MaskedHeading } from '../reactbits/MaskedHeading';
import { ShinyText } from '../reactbits/ShinyText';

interface EditorialFooterProps {
  config: SiteConfig;
  onNavigateSection: (sectionId: string) => void;
  onOpenOwnerConfig: () => void;
}

export const EditorialFooter: React.FC<EditorialFooterProps> = ({
  config,
  onNavigateSection,
  onOpenOwnerConfig,
}) => {
  return (
    <footer className="relative pt-20 pb-14 bg-[#110F0D] text-white overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[780px] h-[280px] rounded-full bg-[#D4A853]/10 blur-[150px]"
      />

      <div className="relative z-10 max-w-[1320px] mx-auto px-6 md:px-10">
        {/* Top Row: Brand Message + Champagne Gold CTA */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-16 border-b border-white/10">
          <div>
            <p className="font-num text-xs uppercase tracking-[0.2em] mb-3">
              <ShinyText
                text={config.brandName}
                variant="gold"
                speed={3.2}
              />
            </p>
            <div
              style={{
                fontSize: 'clamp(2rem, 3.8vw, 3.5rem)',
              }}
            >
              <MaskedHeading
                as="h2"
                className="font-editorial text-white tracking-[-0.02em] leading-[1.08]"
                lines={[
                  <span key="f1">
                    MAKE FITNESS PART OF YOUR{' '}
                    <span className="italic text-[#E6C378]">EVERYDAY.</span>
                  </span>,
                ]}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigateSection('membership')}
              className="inline-flex items-center gap-3 px-7 py-4 bg-gradient-to-r from-[#D4A853] to-[#E6C378] hover:from-[#E6C378] hover:to-[#F3D999] text-[#090807] font-num font-semibold text-xs uppercase tracking-[0.16em] transition-all cursor-pointer shadow-[0_0_25px_rgba(212,168,83,0.25)]"
            >
              <span>VISIT STUDIO & ENQUIRE</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onOpenOwnerConfig}
              className="inline-flex items-center gap-2 px-5 py-4 bg-[#171411] border border-white/15 hover:border-[#D4A853] text-white font-num text-xs uppercase tracking-[0.15em] transition-colors cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#E6C378]" />
              <span>Studio Config</span>
            </button>
          </div>
        </div>

        {/* Middle Row: Minimal Navigation & Address */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-white/10">
          <div className="md:col-span-5 space-y-2">
            <p className="font-num text-xs uppercase tracking-[0.16em] text-[#9E9589]">
              LOCATION
            </p>
            <p className="text-sm text-[#FAF8F5] leading-relaxed max-w-sm">
              {config.address.fullFormatted}
            </p>
            <p className="text-xs text-[#9E9589] pt-1 font-num">
              4.7 / 5 Rating · 89 Google Reviews · Sunday Opens 5:30 AM
            </p>
          </div>

          <div className="md:col-span-4 space-y-2">
            <p className="font-num text-xs uppercase tracking-[0.16em] text-[#9E9589]">
              INDEX
            </p>
            <ul className="grid grid-cols-2 gap-2 text-sm">
              {[
                { id: 'about', label: 'About Philosophy' },
                { id: 'experience', label: 'A/C Studio' },
                { id: 'training', label: 'Training Styles' },
                { id: 'gallery', label: 'Environment' },
                { id: 'membership', label: 'Membership Enquiry' },
                { id: 'contact', label: 'Location & Hours' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigateSection(link.id)}
                    className="text-[#D6CFC2] hover:text-[#E6C378] transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 flex flex-col justify-between">
            <div>
              <p className="font-num text-xs uppercase tracking-[0.16em] text-[#9E9589] mb-2">
                ARCHITECTURAL MARK
              </p>
              <svg
                viewBox="0 0 120 40"
                className="w-28 h-10 text-[#E6C378]"
                aria-hidden="true"
              >
                <rect
                  x="1"
                  y="1"
                  width="118"
                  height="38"
                  fill="none"
                  stroke="rgba(255,255,255,0.18)"
                  strokeWidth="1"
                />
                <line
                  x1="40"
                  y1="1"
                  x2="40"
                  y2="39"
                  stroke="rgba(255,255,255,0.18)"
                  strokeWidth="1"
                />
                <line
                  x1="80"
                  y1="1"
                  x2="80"
                  y2="39"
                  stroke="rgba(255,255,255,0.18)"
                  strokeWidth="1"
                />
                <circle
                  cx="20"
                  cy="20"
                  r="8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <line
                  x1="52"
                  y1="28"
                  x2="68"
                  y2="12"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <line
                  x1="52"
                  y1="12"
                  x2="68"
                  y2="28"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <circle cx="100" cy="20" r="3" fill="currentColor" />
              </svg>
            </div>
            <p className="text-xs text-[#9E9589] mt-4">
              <ShinyText
                text={config.tagline}
                variant="champagne"
                speed={4}
              />
            </p>
          </div>
        </div>

        {/* Oversized FIT X Editorial Wordmark */}
        <div className="pt-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div
            className="font-display font-bold tracking-[-0.05em] leading-[0.86] text-white select-none"
            style={{ fontSize: 'clamp(4.2rem, 13vw, 10.5rem)' }}
          >
            FIT <span className="shiny-gold-word">X</span>
          </div>

          <div className="text-xs text-[#9E9589] sm:text-right space-y-1 pb-2">
            <p className="font-num uppercase tracking-[0.15em] text-white">
              FIT X UNISEX FITNESS STUDIO – A/C GYM
            </p>
            <p>
              Pudupalayam, Cuddalore, Tamil Nadu – 607001 · All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
