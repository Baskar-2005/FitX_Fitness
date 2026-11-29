import React from 'react';
import { Star, ExternalLink } from 'lucide-react';
import { SiteConfig } from '../../data/siteConfig';
import {
  VERIFIED_REVIEW_THEMES,
  WHY_FITX_FEATURES,
} from '../../data/reviews';
import { getAvailableContactChannels } from '../../utils/studioLogic';
import { SectionMarker } from '../ui/SectionMarker';
import { MaskedHeading } from '../reactbits/MaskedHeading';
import { ShinyText } from '../reactbits/ShinyText';
import { SplitTextReveal } from '../reactbits/SplitTextReveal';
import { SpotlightCard } from '../reactbits/SpotlightCard';
import { NumberTicker } from '../reactbits/NumberTicker';

interface WhyFitXProps {
  config: SiteConfig;
}

export const WhyFitX: React.FC<WhyFitXProps> = ({ config }) => {
  const channels = getAvailableContactChannels(config.contact);

  return (
    <section className="relative py-24 md:py-32 bg-[#090807] border-b border-white/10 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/4 w-[600px] h-[360px] rounded-full bg-[#D4A853]/10 blur-[140px]"
      />

      <div className="relative z-10 max-w-[1320px] mx-auto px-6 md:px-10">
        <SectionMarker
          index="07"
          label="WHY PEOPLE CHOOSE FIT X"
          meta="COMMUNITY FEEDBACK THEMES · VERIFIED RATING"
        />

        {/* Top Split: MaskedHeading Left, Verified Rating SpotlightCard Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-16">
          <div className="lg:col-span-7">
            <div
              style={{
                fontSize: 'clamp(2.1rem, 3.8vw, 3.4rem)',
              }}
            >
              <MaskedHeading
                as="h2"
                className="font-display font-semibold text-white tracking-[-0.03em] leading-[1.08] mb-5"
                lines={[
                  <span key="w1">A BETTER WAY TO</span>,
                  <span key="w2">
                    STAY{' '}
                    <span className="font-editorial italic font-normal text-[#E6C378]">
                      CONSISTENT.
                    </span>
                  </span>,
                ]}
              />
            </div>
            <SplitTextReveal
              text="Grounded in verified member rating data from Pudupalayam, Cuddalore. We highlight recurring community themes rather than fabricated testimonials."
              className="text-base text-[#9E9589] max-w-[60ch] leading-relaxed"
              delay={0.08}
            />
          </div>

          {/* Verified Google Rating Summary Box with NumberTicker */}
          <div className="lg:col-span-5">
            <SpotlightCard className="p-6 md:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div>
                  <p className="font-num text-xs uppercase tracking-[0.16em] text-[#9E9589] mb-1">
                    <ShinyText
                      text="VERIFIED GOOGLE RATING"
                      variant="gold"
                      speed={3.5}
                    />
                  </p>
                  <div className="flex items-baseline gap-2">
                    <NumberTicker
                      value={config.rating.score}
                      decimals={1}
                      className="font-num text-4xl md:text-5xl font-semibold text-white"
                    />
                    <span className="font-num text-base text-[#9E9589]">
                      / {config.rating.maxScore}
                    </span>
                  </div>
                  <div
                    aria-label="4.7 out of 5 stars"
                    className="flex items-center gap-1 mt-2 text-[#E6C378]"
                  >
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i <= 4
                            ? 'fill-[#E6C378] text-[#E6C378]'
                            : 'fill-[#E6C378]/60 text-[#E6C378]'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="sm:border-l border-white/10 sm:pl-6">
                  <p className="font-num text-2xl font-semibold text-white">
                    <NumberTicker value={config.rating.reviewCount} decimals={0} />
                  </p>
                  <p className="text-xs font-num uppercase tracking-[0.14em] text-[#9E9589] mt-0.5">
                    GOOGLE REVIEWS
                  </p>
                  {channels.hasGoogleReviews ? (
                    <a
                      href={config.contact.googleReviewsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-num uppercase tracking-[0.14em] text-[#E6C378] hover:underline mt-3"
                    >
                      <span>View Business Profile</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <p className="text-[11px] text-[#9E9589] mt-2">
                      Pudupalayam, Cuddalore
                    </p>
                  )}
                </div>
              </div>
            </SpotlightCard>
          </div>
        </div>

        {/* Unboxed Verified Review Themes Bar (Zero-Pill Discipline) */}
        <SpotlightCard className="py-5 px-6 mb-12" enableTilt={false}>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <ShinyText
              text="SUPPLIED REVIEW THEMES"
              variant="gold"
              speed={3.5}
              className="font-num text-xs uppercase tracking-[0.16em] font-medium"
            />
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-[#FAF8F5]">
              {VERIFIED_REVIEW_THEMES.map((theme, idx) => (
                <React.Fragment key={theme}>
                  <span>{theme}</span>
                  {idx < VERIFIED_REVIEW_THEMES.length - 1 && (
                    <span aria-hidden="true" className="text-white/30">
                      ·
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </SpotlightCard>

        {/* Four Clean Editorial Feature Blocks as 3D SpotlightCards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_FITX_FEATURES.map((feature, idx) => (
            <SpotlightCard
              key={feature.id}
              delay={idx * 0.08}
              className="p-6 md:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between font-num text-xs uppercase tracking-[0.16em] text-[#9E9589] pb-4 mb-5 border-b border-white/10">
                  <span className="text-[#E6C378] font-medium">
                    {feature.index}
                  </span>
                  <ShinyText text="VERIFIED THEME" variant="silver" speed={4} />
                </div>

                <h3 className="font-display text-lg font-semibold text-white mb-3">
                  {feature.title}
                </h3>

                <p className="text-sm text-[#9E9589] leading-relaxed">
                  {feature.description}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-white/10 font-num text-[11px] uppercase tracking-[0.14em] text-[#E6C378]">
                {feature.themeTag}
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
};
