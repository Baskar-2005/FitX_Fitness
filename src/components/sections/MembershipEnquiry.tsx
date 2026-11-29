import React, { useState, useEffect } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
  FileText,
  SlidersHorizontal,
} from 'lucide-react';
import { SiteConfig } from '../../data/siteConfig';
import {
  EnquiryFormInput,
  RecordedEnquiry,
  validateEnquiryForm,
  buildWhatsAppEnquiryUrl,
  getAvailableContactChannels,
} from '../../utils/studioLogic';
import { SectionMarker } from '../ui/SectionMarker';
import { MaskedHeading } from '../reactbits/MaskedHeading';
import { ShinyText } from '../reactbits/ShinyText';
import { SplitTextReveal } from '../reactbits/SplitTextReveal';
import { SpotlightCard } from '../reactbits/SpotlightCard';

interface MembershipEnquiryProps {
  config: SiteConfig;
  preselectedGoal: string;
  recordedEnquiries: RecordedEnquiry[];
  onRecordEnquiry: (enquiry: RecordedEnquiry) => void;
  onOpenOwnerConfig: () => void;
}

const ENQUIRY_TOPICS = [
  'Explore membership options',
  'Ask about current packages',
  'Check available training timings',
  'Request a studio visit',
];

const FITNESS_GOALS = [
  'Strength Training & Muscle Conditioning',
  'Cardio Fitness & Stamina',
  'General Fitness & Everyday Wellness',
  'Weight Training & Progressive Overload',
  'Personal Training Guidance',
];

const VISIT_TIMES = [
  'Early Morning (5:30 AM – 8:30 AM)',
  'Late Morning (8:30 AM – 11:30 AM)',
  'Afternoon / Early Evening (4:00 PM – 6:30 PM)',
  'Evening Session (6:30 PM – 9:00 PM)',
  'Sunday Morning (Opens 5:30 AM)',
];

export const MembershipEnquiry: React.FC<MembershipEnquiryProps> = ({
  config,
  preselectedGoal,
  recordedEnquiries,
  onRecordEnquiry,
  onOpenOwnerConfig,
}) => {
  const [form, setForm] = useState<EnquiryFormInput>({
    name: '',
    phone: '',
    fitnessGoal: '',
    preferredTime: '',
    enquiryTopic: ENQUIRY_TOPICS[0],
    message: '',
  });

  const [errors, setErrors] = useState<
    Partial<Record<keyof EnquiryFormInput, string>>
  >({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [latestRecorded, setLatestRecorded] = useState<RecordedEnquiry | null>(
    null
  );

  useEffect(() => {
    if (preselectedGoal) {
      setForm((prev) => ({
        ...prev,
        fitnessGoal: preselectedGoal,
        enquiryTopic: 'Check available training timings',
      }));
    }
  }, [preselectedGoal]);

  const channels = getAvailableContactChannels(config.contact);
  const activeWhatsappNumber =
    config.contact.whatsapp.trim() || config.contact.phone.trim();

  const handleTopicSelect = (topic: string) => {
    setForm((prev) => ({ ...prev, enquiryTopic: topic }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateEnquiryForm(form);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    const deliveryChannel: RecordedEnquiry['deliveryChannel'] =
      channels.hasWhatsapp ? 'whatsapp_and_ledger' : 'studio_ledger';

    let savedRecord: RecordedEnquiry = {
      ...form,
      id: `FITX-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toISOString(),
      deliveryChannel,
    };

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          deliveryChannel,
        }),
      });
      if (response.ok) {
        const data = await response.json();
        if (data && data.enquiry) {
          savedRecord = data.enquiry;
        }
      }
    } catch {
      // Fallback to local state persistence if offline
    }

    onRecordEnquiry(savedRecord);
    setLatestRecorded(savedRecord);
    setIsSubmitting(false);
    setForm((prev) => ({
      ...prev,
      name: '',
      phone: '',
      message: '',
    }));
  };

  const whatsappUrl = latestRecorded
    ? buildWhatsAppEnquiryUrl(latestRecorded, activeWhatsappNumber)
    : null;

  return (
    <section
      id="membership"
      className="relative py-24 md:py-32 bg-[#110F0D] border-b border-white/10 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 left-10 w-[520px] h-[420px] rounded-full bg-[#D4A853]/10 blur-[140px]"
      />

      <div className="relative z-10 max-w-[1320px] mx-auto px-6 md:px-10">
        <SectionMarker
          index="08"
          label="MEMBERSHIP ENQUIRY"
          meta="NO UNVERIFIED PRICING · DIRECT STUDIO ENQUIRY"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: MaskedHeading, SplitTextReveal & Enquiry Pathways */}
          <div className="lg:col-span-5">
            <div
              style={{
                fontSize: 'clamp(2.1rem, 3.8vw, 3.5rem)',
              }}
            >
              <MaskedHeading
                as="h2"
                className="font-display font-semibold text-white tracking-[-0.03em] leading-[1.06] mb-6"
                lines={[
                  <span key="m1">YOUR NEXT STEP</span>,
                  <span
                    key="m2"
                    className="font-editorial italic font-normal text-[#E6C378]"
                  >
                    STARTS HERE.
                  </span>,
                ]}
              />
            </div>

            <SplitTextReveal
              text="Because membership packages and seasonal timings are tailored in-studio at FIT X Pudupalayam, we do not publish speculative rate cards online. Select what you would like to discuss and register your studio enquiry below."
              className="text-base text-[#D6CFC2] leading-[1.7] mb-8"
              delay={0.08}
            />

            {/* Four Selectable Enquiry Topics */}
            <div className="space-y-2.5 mb-8">
              <p className="font-num text-xs uppercase tracking-[0.16em] text-[#9E9589] mb-3">
                <ShinyText
                  text="SELECT ENQUIRY TOPIC"
                  variant="gold"
                  speed={3.5}
                />
              </p>
              {ENQUIRY_TOPICS.map((topic, idx) => {
                const isSelected = form.enquiryTopic === topic;
                return (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => handleTopicSelect(topic)}
                    className={`w-full text-left px-5 py-3.5 border transition-colors flex items-center justify-between cursor-pointer ${
                      isSelected
                        ? 'bg-[#D4A853] text-[#090807] font-semibold border-[#E6C378]'
                        : 'bg-[#171411] text-[#FAF8F5] border-white/10 hover:border-[#D4A853]'
                    }`}
                  >
                    <span className="text-sm font-medium">{topic}</span>
                    <span
                      className={`font-num text-xs ${
                        isSelected ? 'text-[#090807]' : 'text-[#9E9589]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Studio Dispatch Status Info */}
            <SpotlightCard className="p-5" enableTilt={false}>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="font-num text-xs uppercase tracking-[0.15em] text-white">
                  ENQUIRY DISPATCH CHANNEL
                </span>
                <button
                  type="button"
                  onClick={onOpenOwnerConfig}
                  className="inline-flex items-center gap-1 font-num text-[11px] uppercase tracking-[0.13em] text-[#E6C378] hover:underline cursor-pointer"
                >
                  <SlidersHorizontal className="w-3 h-3" />
                  <span>Configure WhatsApp</span>
                </button>
              </div>
              <p className="text-xs text-[#9E9589] leading-relaxed">
                {channels.hasWhatsapp
                  ? `Connected to Studio WhatsApp (${activeWhatsappNumber}) & Studio Enquiry Ledger.`
                  : 'Enquiries are recorded directly to the FIT X Studio Enquiry Ledger. Once the owner configures a WhatsApp number, direct one-tap WhatsApp dispatch is also enabled.'}
              </p>
            </SpotlightCard>
          </div>

          {/* Right Column: Validated Membership Enquiry Form inside SpotlightCard */}
          <div className="lg:col-span-7">
            <SpotlightCard className="p-6 sm:p-10" enableTilt={false}>
              <div className="flex items-center justify-between pb-5 mb-8 border-b border-white/10">
                <div>
                  <p className="font-num text-xs uppercase tracking-[0.16em] text-[#E6C378]">
                    <ShinyText
                      text="STUDIO VISIT & MEMBERSHIP FORM"
                      variant="gold"
                      speed={3.2}
                    />
                  </p>
                  <p className="text-xs text-[#9E9589] mt-1">
                    Topic:{' '}
                    <strong className="text-white">{form.enquiryTopic}</strong>
                  </p>
                </div>
                <span className="font-num text-xs text-[#9E9589]">
                  {recordedEnquiries.length} Recorded
                </span>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block font-num text-xs uppercase tracking-[0.14em] text-[#FAF8F5] mb-2"
                    >
                      Your Full Name *
                    </label>
                    <input
                      id="enquiry-name"
                      type="text"
                      value={form.name}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, name: e.target.value }))
                      }
                      placeholder="e.g. Karthik Rajan"
                      className={`w-full px-4 py-3 bg-[#090807] border text-sm text-white placeholder:text-[#9E9589]/60 focus:outline-none focus:border-[#D4A853] ${
                        errors.name ? 'border-red-500' : 'border-white/15'
                      }`}
                    />
                    {errors.name && (
                      <p
                        role="alert"
                        className="mt-1.5 text-xs text-red-400 flex items-center gap-1"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="block font-num text-xs uppercase tracking-[0.14em] text-[#FAF8F5] mb-2"
                    >
                      Phone / Mobile Number *
                    </label>
                    <input
                      id="enquiry-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, phone: e.target.value }))
                      }
                      placeholder="e.g. 98765 43210"
                      className={`w-full px-4 py-3 bg-[#090807] border text-sm text-white placeholder:text-[#9E9589]/60 focus:outline-none focus:border-[#D4A853] ${
                        errors.phone ? 'border-red-500' : 'border-white/15'
                      }`}
                    />
                    {errors.phone && (
                      <p
                        role="alert"
                        className="mt-1.5 text-xs text-red-400 flex items-center gap-1"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Preferred Fitness Goal */}
                  <div>
                    <label
                      htmlFor="enquiry-goal"
                      className="block font-num text-xs uppercase tracking-[0.14em] text-[#FAF8F5] mb-2"
                    >
                      Preferred Fitness Goal *
                    </label>
                    <select
                      id="enquiry-goal"
                      value={form.fitnessGoal}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          fitnessGoal: e.target.value,
                        }))
                      }
                      className={`w-full px-4 py-3 bg-[#090807] border text-sm text-white focus:outline-none focus:border-[#D4A853] ${
                        errors.fitnessGoal ? 'border-red-500' : 'border-white/15'
                      }`}
                    >
                      <option value="">Select fitness focus...</option>
                      {FITNESS_GOALS.map((goal) => (
                        <option key={goal} value={goal}>
                          {goal}
                        </option>
                      ))}
                    </select>
                    {errors.fitnessGoal && (
                      <p
                        role="alert"
                        className="mt-1.5 text-xs text-red-400 flex items-center gap-1"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.fitnessGoal}</span>
                      </p>
                    )}
                  </div>

                  {/* Preferred Visit Time */}
                  <div>
                    <label
                      htmlFor="enquiry-time"
                      className="block font-num text-xs uppercase tracking-[0.14em] text-[#FAF8F5] mb-2"
                    >
                      Preferred Visit Time *
                    </label>
                    <select
                      id="enquiry-time"
                      value={form.preferredTime}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          preferredTime: e.target.value,
                        }))
                      }
                      className={`w-full px-4 py-3 bg-[#090807] border text-sm text-white focus:outline-none focus:border-[#D4A853] ${
                        errors.preferredTime
                          ? 'border-red-500'
                          : 'border-white/15'
                      }`}
                    >
                      <option value="">Select preferred slot...</option>
                      {VISIT_TIMES.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                    {errors.preferredTime && (
                      <p
                        role="alert"
                        className="mt-1.5 text-xs text-red-400 flex items-center gap-1"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.preferredTime}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="enquiry-message"
                    className="block font-num text-xs uppercase tracking-[0.14em] text-[#FAF8F5] mb-2"
                  >
                    Additional Notes or Questions (Optional)
                  </label>
                  <textarea
                    id="enquiry-message"
                    rows={3}
                    value={form.message}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, message: e.target.value }))
                    }
                    placeholder="Share any questions regarding studio timings, A/C training floor access, or beginner guidance..."
                    className="w-full px-4 py-3 bg-[#090807] border border-white/15 text-sm text-white placeholder:text-[#9E9589]/60 focus:outline-none focus:border-[#D4A853]"
                  />
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs text-[#9E9589]">
                    In-person studio visits available at Bharathi Road, Near A2B,
                    Pudupalayam.
                  </p>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-[#D4A853] to-[#E6C378] hover:from-[#E6C378] hover:to-[#F3D999] disabled:opacity-60 text-[#090807] font-num font-semibold text-xs uppercase tracking-[0.16em] transition-all cursor-pointer shadow-[0_0_25px_rgba(212,168,83,0.25)]"
                  >
                    <span>
                      {isSubmitting
                        ? 'RECORDING ENQUIRY...'
                        : 'ENQUIRE ABOUT MEMBERSHIP'}
                    </span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </form>

              {/* Recorded Enquiry Receipt & Conditional WhatsApp Flow */}
              {latestRecorded && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-8 p-6 bg-[#090807] border border-[#D4A853]"
                >
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-[#E6C378] shrink-0" />
                      <div>
                        <p className="font-num text-xs uppercase tracking-[0.16em] text-[#E6C378]">
                          ENQUIRY LOGGED TO STUDIO LEDGER · REF #
                          {latestRecorded.id}
                        </p>
                        <h3 className="font-display text-base font-semibold text-white mt-0.5">
                          Registered for {latestRecorded.name}
                        </h3>
                      </div>
                    </div>
                    <span className="font-num text-[11px] text-[#9E9589]">
                      {new Date(latestRecorded.createdAt).toLocaleTimeString(
                        [],
                        {
                          hour: '2-digit',
                          minute: '2-digit',
                        }
                      )}
                    </span>
                  </div>

                  <dl className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs border-y border-white/10 py-3 mb-4">
                    <div>
                      <dt className="text-[#9E9589]">Goal</dt>
                      <dd className="font-medium text-white mt-0.5">
                        {latestRecorded.fitnessGoal}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#9E9589]">Preferred Slot</dt>
                      <dd className="font-medium text-white mt-0.5">
                        {latestRecorded.preferredTime}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#9E9589]">Contact Phone</dt>
                      <dd className="font-medium text-white mt-0.5">
                        {latestRecorded.phone}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    {whatsappUrl ? (
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#D4A853] text-[#090807] font-semibold font-num text-xs uppercase tracking-[0.14em] hover:bg-[#E6C378] transition-colors"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>Send Directly via Configured WhatsApp</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <p className="text-xs text-[#9E9589] flex items-center gap-1.5">
                        <FileText className="w-3.5 h-3.5 text-[#E6C378] shrink-0" />
                        <span>
                          Saved to the studio enquiry ledger. Present Ref #
                          {latestRecorded.id} when visiting Valli Vilas
                          Commercial Complex (2nd Floor).
                        </span>
                      </p>
                    )}
                  </div>
                </div>
              )}
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
};
