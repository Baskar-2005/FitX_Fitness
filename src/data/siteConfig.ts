export interface DayHours {
  day: string;
  hours: string;
  isVerified: boolean;
  note?: string;
}

export interface SiteConfig {
  brandName: string;
  shortName: string;
  category: string;
  tagline: string;
  creativeConcept: string;
  rating: {
    score: number;
    maxScore: number;
    reviewCount: number;
    source: string;
  };
  address: {
    line1: string;
    line2: string;
    landmark: string;
    locality: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    fullFormatted: string;
    mapsQuery: string;
    directionsUrl: string;
  };
  contact: {
    phone: string; // Empty by default — hidden until owner provides details
    whatsapp: string; // Empty by default — hidden until owner provides details
    instagramUrl: string; // Empty by default — hidden until owner provides details
    websiteUrl: string; // Empty by default — hidden until owner provides details
    googleReviewsUrl: string; // Empty by default — hidden until business profile URL is provided
  };
  businessHours: DayHours[];
  heroImages: {
    portraitHero: string;
    studioInterior: string;
  };
  usingActualPremisesPhotos: boolean;
}

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  brandName: 'FIT X UNISEX FITNESS STUDIO – A/C GYM',
  shortName: 'FIT X',
  category: 'Fitness Center / Unisex Gym',
  tagline: 'FIND YOUR FIT. OWN YOUR JOURNEY.',
  creativeConcept: 'FIT X — FITNESS, REDEFINED.',
  rating: {
    score: 4.7,
    maxScore: 5,
    reviewCount: 89,
    source: 'Google Reviews',
  },
  address: {
    line1: '189/2, 2nd Floor, Bharathi Road',
    line2: 'Valli Vilas Commercial Complex',
    landmark: 'Near A2B',
    locality: 'Pudupalayam',
    city: 'Cuddalore',
    state: 'Tamil Nadu',
    postalCode: '607001',
    country: 'India',
    fullFormatted:
      '189/2, 2nd Floor, Bharathi Road, Valli Vilas Commercial Complex, Near A2B, Pudupalayam, Cuddalore, Tamil Nadu – 607001, India.',
    mapsQuery:
      'FIT+X+UNISEX+FITNESS+STUDIO+189/2+Bharathi+Road+Valli+Vilas+Commercial+Complex+Pudupalayam+Cuddalore+Tamil+Nadu+607001',
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=FIT+X+UNISEX+FITNESS+STUDIO+Bharathi+Road+Valli+Vilas+Commercial+Complex+Pudupalayam+Cuddalore+607001',
  },
  contact: {
    phone: '',
    whatsapp: '',
    instagramUrl: '',
    websiteUrl: '',
    googleReviewsUrl: '',
  },
  businessHours: [
    {
      day: 'Sunday',
      hours: 'Opens 5:30 AM',
      isVerified: true,
      note: 'Verified from business listing',
    },
    {
      day: 'Monday',
      hours: 'Confirm at studio',
      isVerified: false,
      note: 'Editable by studio owner',
    },
    {
      day: 'Tuesday',
      hours: 'Confirm at studio',
      isVerified: false,
      note: 'Editable by studio owner',
    },
    {
      day: 'Wednesday',
      hours: 'Confirm at studio',
      isVerified: false,
      note: 'Editable by studio owner',
    },
    {
      day: 'Thursday',
      hours: 'Confirm at studio',
      isVerified: false,
      note: 'Editable by studio owner',
    },
    {
      day: 'Friday',
      hours: 'Confirm at studio',
      isVerified: false,
      note: 'Editable by studio owner',
    },
    {
      day: 'Saturday',
      hours: 'Confirm at studio',
      isVerified: false,
      note: 'Editable by studio owner',
    },
  ],
  heroImages: {
    portraitHero: '/src/assets/images/hero_fitx_editorial_1795885565062.jpg',
    studioInterior: '/src/assets/images/interior_fitx_ac_studio_1795885566472.jpg',
  },
  usingActualPremisesPhotos: false,
};
