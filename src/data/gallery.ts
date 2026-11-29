export interface GalleryItem {
  id: string;
  figureNumber: string;
  title: string;
  zoneLabel: string;
  aspect: 'landscape' | 'portrait';
  image: string;
  alt: string;
  caption: string;
  isActualStudioPhoto: boolean;
}

export const DEFAULT_GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'env-main-floor',
    figureNumber: 'FIG. 01',
    title: 'Climate-Controlled Training Floor',
    zoneLabel: 'MAIN STUDIO ARCHITECTURE · A/C ENVIRONMENT',
    aspect: 'landscape',
    image: '/src/assets/images/interior_fitx_ac_studio_1795885566472.jpg',
    alt: 'Spacious air-conditioned fitness studio interior with cardio and strength zones arranged in natural light',
    caption:
      'Concept visualization of an uncluttered, air-conditioned training floor prioritizing natural light and clear movement lanes. Replaceable with verified studio photography.',
    isActualStudioPhoto: false,
  },
  {
    id: 'env-portrait-community',
    figureNumber: 'FIG. 02',
    title: 'Unisex Training Atmosphere',
    zoneLabel: 'BALANCED MOVEMENT · EVERYDAY PRACTICE',
    aspect: 'portrait',
    image: '/src/assets/images/hero_fitx_editorial_1795885565062.jpg',
    alt: 'Indian male and female fitness enthusiasts practicing strength and functional movement in a bright studio',
    caption:
      'Editorial representation of an inclusive unisex fitness atmosphere designed for calm focus and steady progression.',
    isActualStudioPhoto: false,
  },
  {
    id: 'env-portrait-detail',
    figureNumber: 'FIG. 03',
    title: 'Architectural Calm & Preparation Zone',
    zoneLabel: 'SPATIAL DETAIL · WARM IVORY & COBALT',
    aspect: 'portrait',
    image: '/src/assets/images/environment_lounge_detail_1795885569637.jpg',
    alt: 'Minimalist stretching and preparation space with warm ivory plaster walls and subtle cobalt line detail',
    caption:
      'Architectural study highlighting warm neutral materials, clean floor upkeep, and a calm transition between everyday life and training.',
    isActualStudioPhoto: false,
  },
  {
    id: 'env-strength-bay',
    figureNumber: 'FIG. 04',
    title: 'Free-Weight & Resistance Bay',
    zoneLabel: 'STRENGTH ZONE · ORDER & PRECISION',
    aspect: 'landscape',
    image: '/src/assets/images/training_strength_studio_1795885566918.jpg',
    alt: 'Organized dumbbell rack and strength bay in a daylight-filled fitness studio',
    caption:
      'Dedicated resistance training zone concept emphasizing organized equipment placement and comfortable spacing.',
    isActualStudioPhoto: false,
  },
];
