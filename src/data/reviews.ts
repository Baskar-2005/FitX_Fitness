export interface EditorialFeatureBlock {
  id: string;
  index: string;
  title: string;
  themeTag: string;
  description: string;
}

export const VERIFIED_REVIEW_THEMES: string[] = [
  'Friendly trainers',
  'Clean and well-maintained environment',
  'Cardio and strength training',
  'Friendly atmosphere',
  'Reasonable pricing',
];

export const WHY_FITX_FEATURES: EditorialFeatureBlock[] = [
  {
    id: 'ac-environment',
    index: '01',
    title: 'A/C Fitness Environment',
    themeTag: 'CLIMATE COMFORT · CLEAN UPKEEP',
    description:
      'An air-conditioned, well-maintained training space in Pudupalayam that keeps workouts comfortable and refreshing across every season.',
  },
  {
    id: 'friendly-atmosphere',
    index: '02',
    title: 'Friendly Training Atmosphere',
    themeTag: 'SUPPORTIVE GUIDANCE · UNISEX STUDIO',
    description:
      'Members consistently highlight the approachable trainers and welcoming unisex environment where newcomers and regulars feel at ease.',
  },
  {
    id: 'cardio-strength',
    index: '03',
    title: 'Cardio & Strength Training',
    themeTag: 'BALANCED CONDITIONING · DAILY ROUTINE',
    description:
      'Dedicated space for both cardiovascular endurance and progressive resistance training so you can build a complete weekly routine.',
  },
  {
    id: 'member-focused',
    index: '04',
    title: 'Member-Focused Experience',
    themeTag: 'ACCESSIBLE VALUE · CONSISTENT HABITS',
    description:
      'Recognized across 89 Google Reviews (4.7 / 5 rating) for reasonable pricing, attentive upkeep, and a practical focus on everyday consistency.',
  },
];
