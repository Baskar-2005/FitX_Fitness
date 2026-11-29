/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { DEFAULT_SITE_CONFIG, SiteConfig } from './data/siteConfig';
import { DEFAULT_TRAINING_PROGRAMS } from './data/programs';
import { DEFAULT_GALLERY_ITEMS } from './data/gallery';
import { RecordedEnquiry } from './utils/studioLogic';
import { LoadingScreen } from './components/ui/LoadingScreen';
import { Navbar } from './components/ui/Navbar';
import { Hero } from './components/sections/Hero';
import { PhilosophyAndSpace } from './components/sections/PhilosophyAndSpace';
import { TrainingStyles } from './components/sections/TrainingStyles';
import { FitnessJourney } from './components/sections/FitnessJourney';
import { EnvironmentGallery } from './components/sections/EnvironmentGallery';
import { WhyFitX } from './components/sections/WhyFitX';
import { MembershipEnquiry } from './components/sections/MembershipEnquiry';
import { LocationContact } from './components/sections/LocationContact';
import { EditorialFooter } from './components/sections/EditorialFooter';
import { OwnerConfigModal } from './components/sections/OwnerConfigModal';
import { VelocityMarquee } from './components/reactbits/VelocityMarquee';

const CONFIG_STORAGE_KEY = 'fitx_cuddalore_site_config_v1';
const ENQUIRIES_STORAGE_KEY = 'fitx_cuddalore_enquiries_v1';

export default function App() {
  const [config, setConfig] = useState<SiteConfig>(() => {
    try {
      const saved = localStorage.getItem(CONFIG_STORAGE_KEY);
      return saved ? JSON.parse(saved) : DEFAULT_SITE_CONFIG;
    } catch {
      return DEFAULT_SITE_CONFIG;
    }
  });

  const [recordedEnquiries, setRecordedEnquiries] = useState<RecordedEnquiry[]>(
    () => {
      try {
        const saved = localStorage.getItem(ENQUIRIES_STORAGE_KEY);
        return saved ? JSON.parse(saved) : [];
      } catch {
        return [];
      }
    }
  );

  const [preselectedGoal, setPreselectedGoal] = useState<string>('');
  const [ownerModalOpen, setOwnerModalOpen] = useState<boolean>(false);

  useEffect(() => {
    try {
      localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(config));
    } catch {
      // Ignore storage quota errors
    }
  }, [config]);

  useEffect(() => {
    try {
      localStorage.setItem(
        ENQUIRIES_STORAGE_KEY,
        JSON.stringify(recordedEnquiries)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [recordedEnquiries]);

  const handleNavigateSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectProgramForEnquiry = (programTitle: string) => {
    const goalMapping: Record<string, string> = {
      'Strength Training': 'Strength Training & Muscle Conditioning',
      'Cardio Fitness': 'Cardio Fitness & Stamina',
      'General Fitness': 'General Fitness & Everyday Wellness',
      'Weight Training': 'Weight Training & Progressive Overload',
      'Personal Training': 'Personal Training Guidance',
    };
    setPreselectedGoal(
      goalMapping[programTitle] || 'General Fitness & Everyday Wellness'
    );
    handleNavigateSection('membership');
  };

  const handleRecordEnquiry = (enquiry: RecordedEnquiry) => {
    setRecordedEnquiries((prev) => [enquiry, ...prev]);
  };

  return (
    <div className="min-h-screen bg-[#090807] text-[#FAF8F5] flex flex-col">
      {/* CINEMATIC ARCHITECTURAL LOADING SCREEN */}
      <LoadingScreen />

      <Navbar
        brandShortName={config.shortName}
        onNavigateSection={handleNavigateSection}
      />

      <main className="flex-1">
        {/* SECTION 01 — THE ARCHITECTURAL ATRIUM HERO */}
        <Hero config={config} onNavigateSection={handleNavigateSection} />

        {/* KINETIC ARCHITECTURAL MARQUEE */}
        <VelocityMarquee
          items={[
            'FIT X UNISEX FITNESS STUDIO',
            'AIR-CONDITIONED GYM IN PUDUPALAYAM',
            'BHARATHI ROAD · NEAR A2B · CUDDALORE',
            '4.7 / 5 GOOGLE RATING (89 REVIEWS)',
            'SUNDAY OPENS 5:30 AM',
          ]}
        />

        {/* SECTION 02 — THE FIT X PHILOSOPHY & SECTION 03 — A SPACE DESIGNED FOR MOVEMENT */}
        <PhilosophyAndSpace
          config={config}
          onOpenOwnerConfig={() => setOwnerModalOpen(true)}
        />

        {/* SECTION 04 — DISCOVER YOUR TRAINING STYLE */}
        <TrainingStyles
          programs={DEFAULT_TRAINING_PROGRAMS}
          onSelectProgramForEnquiry={handleSelectProgramForEnquiry}
          onOpenOwnerConfig={() => setOwnerModalOpen(true)}
        />

        {/* SECTION 05 — THE FITNESS JOURNEY */}
        <FitnessJourney />

        {/* KINETIC MOVEMENT MARQUEE */}
        <VelocityMarquee
          items={[
            'STRENGTH TRAINING',
            'CARDIO FITNESS',
            'GENERAL FITNESS',
            'WEIGHT TRAINING',
            'PERSONAL GUIDANCE',
            'CLIMATE-CONTROLLED COMFORT',
          ]}
        />

        {/* SECTION 06 — THE FIT X ENVIRONMENT */}
        <EnvironmentGallery
          items={DEFAULT_GALLERY_ITEMS}
          onOpenOwnerConfig={() => setOwnerModalOpen(true)}
        />

        {/* SECTION 07 — WHY PEOPLE CHOOSE FIT X */}
        <WhyFitX config={config} />

        {/* SECTION 08 — MEMBERSHIP ENQUIRY */}
        <MembershipEnquiry
          config={config}
          preselectedGoal={preselectedGoal}
          recordedEnquiries={recordedEnquiries}
          onRecordEnquiry={handleRecordEnquiry}
          onOpenOwnerConfig={() => setOwnerModalOpen(true)}
        />

        {/* SECTION 09 — LOCATION & CONTACT */}
        <LocationContact
          config={config}
          onOpenOwnerConfig={() => setOwnerModalOpen(true)}
          onNavigateSection={handleNavigateSection}
        />
      </main>

      {/* SECTION 10 — EDITORIAL FOOTER */}
      <EditorialFooter
        config={config}
        onNavigateSection={handleNavigateSection}
        onOpenOwnerConfig={() => setOwnerModalOpen(true)}
      />

      {/* STUDIO OWNER CONFIGURATION MODAL */}
      <OwnerConfigModal
        isOpen={ownerModalOpen}
        config={config}
        onClose={() => setOwnerModalOpen(false)}
        onSaveConfig={(updated) => setConfig(updated)}
      />
    </div>
  );
}
