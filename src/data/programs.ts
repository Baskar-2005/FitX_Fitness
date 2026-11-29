export interface TrainingProgram {
  id: string;
  number: string;
  title: string;
  categoryGroup: 'strength' | 'cardio' | 'guidance';
  shortDescription: string;
  editorialDetail: string;
  focusAreas: string[];
  image: string;
  imageAlt: string;
  ownerVerified: boolean;
}

export const DEFAULT_TRAINING_PROGRAMS: TrainingProgram[] = [
  {
    id: 'strength-training',
    number: '01',
    title: 'Strength Training',
    categoryGroup: 'strength',
    shortDescription:
      'Progressive resistance routines designed to build foundational strength, posture, and everyday physical resilience.',
    editorialDetail:
      'Focus on controlled movement mechanics and balanced muscle engagement in an air-conditioned setting suitable for beginners and experienced lifters alike.',
    focusAreas: ['Foundational Resistance', 'Controlled Tempo', 'Postural Stability'],
    image: '/src/assets/images/training_strength_studio_1795885566918.jpg',
    imageAlt: 'Architectural strength training area with neatly racked free weights in daylight',
    ownerVerified: false,
  },
  {
    id: 'cardio-fitness',
    number: '02',
    title: 'Cardio Fitness',
    categoryGroup: 'cardio',
    shortDescription:
      'Endurance and aerobic conditioning sessions supporting heart health, stamina, and sustainable daily energy.',
    editorialDetail:
      'Climate-controlled cardiovascular training allows you to maintain steady pacing and breathing comfort throughout every session.',
    focusAreas: ['Aerobic Stamina', 'Steady Pacing', 'Climate-Controlled Comfort'],
    image: '/src/assets/images/training_cardio_movement_1795885567968.jpg',
    imageAlt: 'Contemporary cardio machines facing bright windows in an air-conditioned fitness studio',
    ownerVerified: false,
  },
  {
    id: 'general-fitness',
    number: '03',
    title: 'General Fitness',
    categoryGroup: 'cardio',
    shortDescription:
      'Balanced full-body movement combining mobility, core conditioning, and light resistance for consistent wellness.',
    editorialDetail:
      'Designed for members seeking an approachable, well-rounded fitness rhythm that integrates effortlessly into daily life in Cuddalore.',
    focusAreas: ['Daily Mobility', 'Functional Balance', 'Consistent Habits'],
    image: '/src/assets/images/environment_lounge_detail_1795885569637.jpg',
    imageAlt: 'Minimalist functional movement and stretching floor space with warm ivory walls',
    ownerVerified: false,
  },
  {
    id: 'weight-training',
    number: '04',
    title: 'Weight Training',
    categoryGroup: 'strength',
    shortDescription:
      'Structured free-weight and machine-assisted work focused on form, progressive overload, and strength consistency.',
    editorialDetail:
      'Train at your own pace in a clean, organized floor layout that encourages focus and proper technique.',
    focusAreas: ['Free-Weight Form', 'Progressive Routines', 'Focused Floor Layout'],
    image: '/src/assets/images/interior_fitx_ac_studio_1795885566472.jpg',
    imageAlt: 'Spacious weight and strength training studio interior with modern equipment',
    ownerVerified: false,
  },
  {
    id: 'personal-training',
    number: '05',
    title: 'Personal Training',
    categoryGroup: 'guidance',
    shortDescription:
      'Attentive guidance and personalized workout structuring tailored to your individual starting point and schedule.',
    editorialDetail:
      'Connect with the studio team to discuss individualized coaching availability, form feedback, and goal-oriented routine planning.',
    focusAreas: ['Individual Pacing', 'Technique Feedback', 'Goal Alignment'],
    image: '/src/assets/images/training_personal_wellness_1795885570468.jpg',
    imageAlt: 'Fitness coach guiding a member through balanced functional movement in a sunlit studio',
    ownerVerified: false,
  },
];

export interface JourneyStage {
  number: string;
  stage: string;
  headline: string;
  description: string;
  editorialNote: string;
  image: string;
}

export const FITNESS_JOURNEY_STAGES: JourneyStage[] = [
  {
    number: '01',
    stage: 'BEGIN',
    headline: 'Start with your personal fitness goals.',
    description:
      'Every routine begins with clarity. Step into a welcoming, air-conditioned unisex environment where your starting point is respected.',
    editorialNote: 'ORIENTATION · PERSONAL BASELINE',
    image: '/src/assets/images/environment_lounge_detail_1795885569637.jpg',
  },
  {
    number: '02',
    stage: 'MOVE',
    headline: 'Build a consistent movement routine.',
    description:
      'Establish a weekly cadence combining cardio conditioning and strength training without pressure or overcrowded intimidation.',
    editorialNote: 'CADENCE · WEEKLY RHYTHM',
    image: '/src/assets/images/training_cardio_movement_1795885567968.jpg',
  },
  {
    number: '03',
    stage: 'GROW',
    headline: 'Stay committed and keep progressing.',
    description:
      'Refine your form, gradually challenge your endurance and strength, and enjoy a supportive community atmosphere.',
    editorialNote: 'PROGRESSION · STEADY FOCUS',
    image: '/src/assets/images/training_strength_studio_1795885566918.jpg',
  },
  {
    number: '04',
    stage: 'REPEAT',
    headline: 'Make healthy habits part of your lifestyle.',
    description:
      'When your training environment feels calm, clean, and comfortable, showing up becomes a natural part of every week.',
    editorialNote: 'CONTINUITY · EVERYDAY WELLNESS',
    image: '/src/assets/images/hero_fitx_editorial_1795885565062.jpg',
  },
];
