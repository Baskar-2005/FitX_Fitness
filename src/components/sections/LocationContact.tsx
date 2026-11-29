import React from 'react';
import {
  MapPin,
  Clock,
  Phone,
  MessageCircle,
  Instagram,
  Globe,
  ArrowUpRight,
  SlidersHorizontal,
  CheckCircle2,
} from 'lucide-react';
import { SiteConfig } from '../../data/siteConfig';
import { getAvailableContactChannels } from '../../utils/studioLogic';
import { SectionMarker } from '../ui/SectionMarker';
import { MaskedHeading } from '../reactbits/MaskedHeading';
import { ShinyText } from '../reactbits/ShinyText';
import { SpotlightCard } from '../reactbits/SpotlightCard';

interface LocationContactProps {
  config: SiteConfig;
  onOpenOwnerConfig: () => void;
  onNavigateSection: (sectionId: string) => void;
}

export const LocationContact: React.FC<LocationContactProps> = ({
  config,
  onOpenOwnerConfig,
  onNavigateSection,
}) => {
  const channels = getAvailableContactChannels(config.contact);

  return (
    <section
      id="contact"
      className="relative py-24 md:py-32 bg-[#090807] border-b border-white/10 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-10 w-[520px] h-[420px] rounded-full bg-[#D4A853]/10 blur-[140px]"
      />

      <div className="relative z-10 max-w-[1320px] mx-auto px-6 md:px-10">
        <SectionMarker
          index="09"
          label="LOCATION & CONTACT"
          meta="BHARATHI ROAD · PUDUPALAYAM, CUDDALORE"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Column: Verified Address, Configurable Hours & Conditional Contact */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
            <div>
              <p className="font-num text-xs uppercase tracking-[0.18em] mb-3">
                <ShinyText
                  text="STUDIO DIRECTORY"
                  variant="gold"
                  speed={3.2}
                />
              </p>

              <div
                style={{
                  fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)',
                }}
              >
                <MaskedHeading
                  as="h2"
                  className="font-display font-semibold text-white tracking-[-0.03em] leading-[1.08] mb-6"
                  lines={[<span key="l1">{config.brandName}</span>]}
                />
              </div>

              {/* Verified Address Block */}
              <SpotlightCard className="p-6 mb-6">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#E6C378] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-num text-xs uppercase tracking-[0.16em] text-[#9E9589] mb-1.5">
                      VERIFIED STUDIO ADDRESS
                    </p>
                    <address className="not-italic text-base text-white leading-relaxed font-medium">
                      {config.address.line1},
                      <br />
                      {config.address.line2}, {config.address.landmark},
                      <br />
                      {config.address.locality}, {config.address.city},
                      <br />
                      {config.address.state} – {config.address.postalCode},{' '}
                      {config.address.country}.
                    </address>

                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <a
                        href={config.address.directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#D4A853] text-[#090807] font-semibold font-num text-xs uppercase tracking-[0.15em] hover:bg-[#E6C378] transition-colors"
                      >
                        <span>GET DIRECTIONS</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>

                      <button
                        type="button"
                        onClick={() => onNavigateSection('membership')}
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#090807] border border-white/15 hover:border-[#D4A853] text-white font-num text-xs uppercase tracking-[0.15em] transition-colors cursor-pointer"
                      >
                        <span>ENQUIRE ONLINE</span>
                      </button>
                    </div>
                  </div>
                </div>
              </SpotlightCard>

              {/* Editable Opening Hours Table */}
              <SpotlightCard className="p-6 mb-6" delay={0.1}>
                <div className="flex items-center justify-between gap-4 pb-4 mb-4 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#E6C378]" />
                    <h3 className="font-num text-xs uppercase tracking-[0.16em] text-white font-medium">
                      STUDIO OPENING HOURS
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={onOpenOwnerConfig}
                    className="inline-flex items-center gap-1.5 font-num text-[11px] uppercase tracking-[0.14em] text-[#E6C378] hover:underline cursor-pointer"
                  >
                    <SlidersHorizontal className="w-3 h-3" />
                    <span>Edit Hours</span>
                  </button>
                </div>

                <dl className="space-y-2.5 text-xs">
                  {config.businessHours.map((entry) => (
                    <div
                      key={entry.day}
                      className="flex items-center justify-between py-1.5 border-b border-white/10 last:border-0"
                    >
                      <dt className="font-medium text-white flex items-center gap-2">
                        <span>{entry.day}</span>
                        {entry.isVerified && (
                          <span className="inline-flex items-center gap-1 font-num text-[10px] uppercase tracking-[0.14em] text-[#E6C378]">
                            <CheckCircle2 className="w-3 h-3" />
                            VERIFIED
                          </span>
                        )}
                      </dt>
                      <dd
                        className={`font-num ${
                          entry.isVerified
                            ? 'text-white font-semibold'
                            : 'text-[#9E9589]'
                        }`}
                      >
                        {entry.hours}
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-3 text-[11px] text-[#9E9589] leading-relaxed">
                  Sunday opening (5:30 AM) is verified from the supplied listing.
                  Monday–Saturday hours can be updated anytime via Studio Config.
                </p>
              </SpotlightCard>

              {/* Conditional Direct Contact & Social Links — Hidden Until Owner Provides Details */}
              {channels.anyDirectContactConfigured ? (
                <SpotlightCard className="p-6" delay={0.18}>
                  <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
                    <span className="font-num text-xs uppercase tracking-[0.16em] text-white">
                      CONFIGURED DIRECT CONTACT
                    </span>
                    <button
                      type="button"
                      onClick={onOpenOwnerConfig}
                      className="font-num text-[11px] uppercase tracking-[0.14em] text-[#E6C378] hover:underline cursor-pointer"
                    >
                      Edit
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {channels.hasPhone && (
                      <a
                        href={`tel:${config.contact.phone}`}
                        className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#090807] border border-white/15 hover:border-[#D4A853] text-xs font-num text-white"
                      >
                        <Phone className="w-3.5 h-3.5 text-[#E6C378]" />
                        <span>{config.contact.phone}</span>
                      </a>
                    )}
                    {channels.hasWhatsapp && (
                      <a
                        href={`https://wa.me/${(
                          config.contact.whatsapp || config.contact.phone
                        ).replace(/[^\d]/g, '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#090807] border border-white/15 hover:border-[#D4A853] text-xs font-num text-white"
                      >
                        <MessageCircle className="w-3.5 h-3.5 text-[#E6C378]" />
                        <span>WhatsApp Studio</span>
                      </a>
                    )}
                    {channels.hasInstagram && (
                      <a
                        href={config.contact.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#090807] border border-white/15 hover:border-[#D4A853] text-xs font-num text-white"
                      >
                        <Instagram className="w-3.5 h-3.5 text-[#E6C378]" />
                        <span>Instagram</span>
                      </a>
                    )}
                    {channels.hasWebsite && (
                      <a
                        href={config.contact.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#090807] border border-white/15 hover:border-[#D4A853] text-xs font-num text-white"
                      >
                        <Globe className="w-3.5 h-3.5 text-[#E6C378]" />
                        <span>Official Website</span>
                      </a>
                    )}
                  </div>
                </SpotlightCard>
              ) : (
                <div className="p-5 border border-dashed border-white/15 bg-[#171411]/60 flex items-center justify-between gap-4">
                  <p className="text-xs text-[#9E9589]">
                    Phone and social links are currently hidden until configured
                    by the studio owner.
                  </p>
                  <button
                    type="button"
                    onClick={onOpenOwnerConfig}
                    className="shrink-0 px-3.5 py-2 bg-[#090807] border border-white/15 hover:border-[#D4A853] font-num text-[11px] uppercase tracking-[0.14em] text-white cursor-pointer"
                  >
                    Add Contact Info
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Interactive Google Maps Embed for Pudupalayam, Cuddalore */}
          <div className="lg:col-span-6 flex flex-col">
            <SpotlightCard
              className="flex-1 min-h-[460px] p-4 flex flex-col justify-between"
              enableTilt={false}
              delay={0.12}
            >
              <div className="flex items-center justify-between text-xs font-num uppercase tracking-[0.15em] text-[#9E9589] mb-3">
                <span>ARCHITECTURAL MAP VIEW · CUDDALORE 607001</span>
                <ShinyText
                  text="NEAR A2B, BHARATHI ROAD"
                  variant="gold"
                  speed={3.5}
                />
              </div>

              <div className="relative flex-1 w-full min-h-[380px] border border-white/15 bg-[#090807] overflow-hidden">
                <iframe
                  title="FIT X Unisex Fitness Studio Map Location - Bharathi Road, Pudupalayam, Cuddalore"
                  src={`https://www.google.com/maps?q=${config.address.mapsQuery}&output=embed`}
                  className="w-full h-full min-h-[380px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-[#9E9589]">
                <span>
                  2nd Floor, Valli Vilas Commercial Complex, Bharathi Road
                </span>
                <a
                  href={config.address.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-num uppercase tracking-[0.14em] text-[#E6C378] hover:underline"
                >
                  <span>Open in Google Maps</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
};
