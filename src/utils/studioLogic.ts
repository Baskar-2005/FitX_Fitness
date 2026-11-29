import { SiteConfig } from '../data/siteConfig';
import { TrainingProgram } from '../data/programs';

export interface EnquiryFormInput {
  name: string;
  phone: string;
  fitnessGoal: string;
  preferredTime: string;
  enquiryTopic: string;
  message: string;
}

export interface EnquiryValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof EnquiryFormInput, string>>;
}

export interface RecordedEnquiry extends EnquiryFormInput {
  id: string;
  createdAt: string;
  deliveryChannel: 'whatsapp_and_ledger' | 'studio_ledger';
}

export function sanitizePhoneDigits(raw: string): string {
  return raw.replace(/[^\d]/g, '');
}

export function validateEnquiryForm(input: EnquiryFormInput): EnquiryValidationResult {
  const errors: Partial<Record<keyof EnquiryFormInput, string>> = {};

  const trimmedName = input.name.trim();
  if (!trimmedName) {
    errors.name = 'Please enter your full name.';
  } else if (trimmedName.length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  const digits = sanitizePhoneDigits(input.phone);
  if (!input.phone.trim()) {
    errors.phone = 'Please enter a valid contact phone number.';
  } else if (digits.length < 10 || digits.length > 15) {
    errors.phone = 'Please enter a valid 10-digit mobile number.';
  }

  if (!input.fitnessGoal.trim()) {
    errors.fitnessGoal = 'Please select your primary fitness goal.';
  }

  if (!input.preferredTime.trim()) {
    errors.preferredTime = 'Please select a preferred studio visit timing.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildWhatsAppEnquiryUrl(
  input: EnquiryFormInput,
  configuredPhoneOrWhatsapp: string
): string | null {
  const cleanTarget = sanitizePhoneDigits(configuredPhoneOrWhatsapp);
  if (cleanTarget.length < 10) {
    return null;
  }
  const normalizedTarget = cleanTarget.length === 10 ? `91${cleanTarget}` : cleanTarget;

  const lines = [
    'Hello FIT X Unisex Fitness Studio (Pudupalayam, Cuddalore),',
    '',
    `I would like to enquire about: ${input.enquiryTopic || 'Membership & Studio Visit'}`,
    `• Name: ${input.name.trim()}`,
    `• Phone: ${input.phone.trim()}`,
    `• Fitness Goal: ${input.fitnessGoal.trim()}`,
    `• Preferred Visit Time: ${input.preferredTime.trim()}`,
  ];

  if (input.message.trim()) {
    lines.push(`• Note: ${input.message.trim()}`);
  }

  const encoded = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${normalizedTarget}?text=${encoded}`;
}

export interface AvailableContactChannels {
  hasPhone: boolean;
  hasWhatsapp: boolean;
  hasInstagram: boolean;
  hasWebsite: boolean;
  hasGoogleReviews: boolean;
  anyDirectContactConfigured: boolean;
}

export function getAvailableContactChannels(
  contact: SiteConfig['contact']
): AvailableContactChannels {
  const hasPhone = sanitizePhoneDigits(contact.phone).length >= 10;
  const hasWhatsapp =
    sanitizePhoneDigits(contact.whatsapp).length >= 10 || hasPhone;
  const hasInstagram = /^https?:\/\/.+/i.test(contact.instagramUrl.trim());
  const hasWebsite = /^https?:\/\/.+/i.test(contact.websiteUrl.trim());
  const hasGoogleReviews = /^https?:\/\/.+/i.test(contact.googleReviewsUrl.trim());

  return {
    hasPhone,
    hasWhatsapp,
    hasInstagram,
    hasWebsite,
    hasGoogleReviews,
    anyDirectContactConfigured:
      hasPhone || hasWhatsapp || hasInstagram || hasWebsite,
  };
}

export function filterTrainingPrograms(
  programs: TrainingProgram[],
  group: 'all' | 'strength' | 'cardio' | 'guidance'
): TrainingProgram[] {
  if (group === 'all') {
    return programs;
  }
  return programs.filter((item) => item.categoryGroup === group);
}
