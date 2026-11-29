import React, { useState } from 'react';
import { X, RotateCcw, Check } from 'lucide-react';
import { SiteConfig, DEFAULT_SITE_CONFIG } from '../../data/siteConfig';
import { ShinyText } from '../reactbits/ShinyText';

interface OwnerConfigModalProps {
  isOpen: boolean;
  config: SiteConfig;
  onClose: () => void;
  onSaveConfig: (updated: SiteConfig) => void;
}

export const OwnerConfigModal: React.FC<OwnerConfigModalProps> = ({
  isOpen,
  config,
  onClose,
  onSaveConfig,
}) => {
  const [draft, setDraft] = useState<SiteConfig>(config);

  if (!isOpen) return null;

  const handleHourChange = (dayIndex: number, value: string) => {
    const nextHours = draft.businessHours.map((item, idx) =>
      idx === dayIndex ? { ...item, hours: value } : item
    );
    setDraft({ ...draft, businessHours: nextHours });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveConfig(draft);
    onClose();
  };

  const handleReset = () => {
    setDraft(DEFAULT_SITE_CONFIG);
    onSaveConfig(DEFAULT_SITE_CONFIG);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="owner-config-title"
        onClick={(e) => e.stopPropagation()}
        className="bg-[#110F0D] border border-white/15 max-w-2xl w-full p-6 md:p-8 max-h-[90vh] overflow-y-auto shadow-2xl text-white"
      >
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/10">
          <div>
            <p className="font-num text-xs uppercase tracking-[0.18em]">
              <ShinyText
                text="STUDIO OWNER CONFIGURATION"
                variant="gold"
                speed={3}
              />
            </p>
            <h2
              id="owner-config-title"
              className="font-display text-xl font-semibold text-white mt-0.5"
            >
              Editable Business Details, Hours & Contact Channels
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close studio configuration"
            onClick={onClose}
            className="w-9 h-9 bg-[#171411] border border-white/15 flex items-center justify-center text-white hover:border-[#D4A853] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSave} className="space-y-6">
          {/* Contact & Social Channels (Hidden when blank) */}
          <div className="bg-[#171411] border border-white/10 p-5 space-y-4">
            <h3 className="font-num text-xs uppercase tracking-[0.16em] text-white font-medium">
              1. CONFIGURABLE PHONE, WHATSAPP & SOCIAL LINKS
            </h3>
            <p className="text-xs text-[#9E9589]">
              Leave any field empty to keep it hidden on the public website
              until verified details are ready.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="cfg-phone"
                  className="block font-num text-[11px] uppercase tracking-[0.14em] text-[#D6CFC2] mb-1"
                >
                  Studio Phone Number
                </label>
                <input
                  id="cfg-phone"
                  type="tel"
                  value={draft.contact.phone}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      contact: { ...draft.contact, phone: e.target.value },
                    })
                  }
                  placeholder="Not provided (hidden)"
                  className="w-full px-3.5 py-2.5 bg-[#090807] border border-white/15 text-xs text-white"
                />
              </div>

              <div>
                <label
                  htmlFor="cfg-whatsapp"
                  className="block font-num text-[11px] uppercase tracking-[0.14em] text-[#D6CFC2] mb-1"
                >
                  WhatsApp Enquiry Number
                </label>
                <input
                  id="cfg-whatsapp"
                  type="tel"
                  value={draft.contact.whatsapp}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      contact: { ...draft.contact, whatsapp: e.target.value },
                    })
                  }
                  placeholder="e.g. 919876543210 (enables WhatsApp flow)"
                  className="w-full px-3.5 py-2.5 bg-[#090807] border border-white/15 text-xs text-white"
                />
              </div>

              <div>
                <label
                  htmlFor="cfg-instagram"
                  className="block font-num text-[11px] uppercase tracking-[0.14em] text-[#D6CFC2] mb-1"
                >
                  Instagram Profile URL
                </label>
                <input
                  id="cfg-instagram"
                  type="url"
                  value={draft.contact.instagramUrl}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      contact: {
                        ...draft.contact,
                        instagramUrl: e.target.value,
                      },
                    })
                  }
                  placeholder="https://instagram.com/..."
                  className="w-full px-3.5 py-2.5 bg-[#090807] border border-white/15 text-xs text-white"
                />
              </div>

              <div>
                <label
                  htmlFor="cfg-gmb"
                  className="block font-num text-[11px] uppercase tracking-[0.14em] text-[#D6CFC2] mb-1"
                >
                  Google Business Profile Reviews URL
                </label>
                <input
                  id="cfg-gmb"
                  type="url"
                  value={draft.contact.googleReviewsUrl}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      contact: {
                        ...draft.contact,
                        googleReviewsUrl: e.target.value,
                      },
                    })
                  }
                  placeholder="https://maps.google.com/..."
                  className="w-full px-3.5 py-2.5 bg-[#090807] border border-white/15 text-xs text-white"
                />
              </div>
            </div>
          </div>

          {/* Editable Business Hours */}
          <div className="bg-[#171411] border border-white/10 p-5 space-y-4">
            <h3 className="font-num text-xs uppercase tracking-[0.16em] text-white font-medium">
              2. EDITABLE OPENING HOURS SCHEDULE
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {draft.businessHours.map((entry, idx) => (
                <div key={entry.day}>
                  <label
                    htmlFor={`cfg-hour-${entry.day}`}
                    className="block font-num text-[11px] uppercase tracking-[0.13em] text-[#9E9589] mb-1"
                  >
                    {entry.day} {entry.isVerified ? '(Verified Listing)' : ''}
                  </label>
                  <input
                    id={`cfg-hour-${entry.day}`}
                    type="text"
                    value={entry.hours}
                    onChange={(e) => handleHourChange(idx, e.target.value)}
                    className="w-full px-3 py-2 bg-[#090807] border border-white/15 text-xs text-white"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Studio Photography Verification Toggle */}
          <div className="bg-[#171411] border border-white/10 p-5 flex items-center justify-between gap-4">
            <div>
              <h3 className="font-num text-xs uppercase tracking-[0.16em] text-white font-medium">
                3. ACTUAL PREMISES PHOTOGRAPHY STATUS
              </h3>
              <p className="text-xs text-[#9E9589] mt-0.5">
                Mark as verified once actual FIT X Pudupalayam photographs are
                uploaded.
              </p>
            </div>
            <label className="inline-flex items-center gap-2 text-xs font-num cursor-pointer">
              <input
                type="checkbox"
                checked={draft.usingActualPremisesPhotos}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    usingActualPremisesPhotos: e.target.checked,
                  })
                }
                className="w-4 h-4 accent-[#D4A853]"
              />
              <span>Verified Photos</span>
            </label>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#171411] border border-white/15 text-xs font-num uppercase tracking-[0.14em] text-[#D6CFC2] hover:text-white cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset to Verified Defaults</span>
            </button>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 bg-[#171411] border border-white/15 text-xs font-num uppercase tracking-[0.14em] text-white cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#D4A853] text-[#090807] font-semibold text-xs font-num uppercase tracking-[0.14em] hover:bg-[#E6C378] cursor-pointer"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Save Studio Configuration</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
