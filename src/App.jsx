import React, { useState } from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HeroSection from './components/sections/HeroSection';
import MarqueeStrip from './components/sections/MarqueeStrip';
import ParallaxStoryBand from './components/sections/ParallaxStoryBand';
import ServicesStorySection from './components/sections/ServicesStorySection';
import LearningJourneySection from './components/sections/LearningJourneySection';
import ProgramsSection from './components/sections/ProgramsSection';
import GraphicsMetricsSection from './components/sections/GraphicsMetricsSection';
import DailyScheduleSection from './components/sections/DailyScheduleSection';
import FacilitiesSection from './components/sections/FacilitiesSection';
import InteractivePlaySection from './components/sections/InteractivePlaySection';
import TestimonialsFaqSection from './components/sections/TestimonialsFaqSection';
import AdmissionCtaSection from './components/sections/AdmissionCtaSection';
import AdmissionModal from './components/ui/AdmissionModal';
import { ScrollCompass } from './components/animations/ParallaxLayer';

export default function App() {
  const [isAdmissionModalOpen, setIsAdmissionModalOpen] = useState(false);
  const [selectedGrade, setSelectedGrade] = useState('Nursery (Age 3+)');

  const handleOpenAdmission = (grade = 'Nursery (Age 3+)') => {
    setSelectedGrade(grade);
    setIsAdmissionModalOpen(true);
  };

  const handleCloseAdmission = () => {
    setIsAdmissionModalOpen(false);
  };

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#F6F1E7] text-[#152C22] selection:bg-[#E89D16] selection:text-[#152C22] flex flex-col font-sans">
      {/* Global Scroll Progress Bar & Floating Botanical Compass */}
      <ScrollCompass />

      {/* 1. Editorial Folio Navigation */}
      <Navbar onOpenAdmission={() => handleOpenAdmission()} />

      <main className="flex-grow w-full min-w-0 overflow-x-clip">
        {/* 2. Asymmetric Storybook Hero with Multi-Plane Clouds, Plane, Balloon & Peeling Branches */}
        <HeroSection onOpenAdmission={() => handleOpenAdmission()} />

        {/* 3. Architectural Forest Ticker */}
        <MarqueeStrip variant="forest" />

        {/* 4. Multi-Layer Opposing Horizontal Parallax Panorama Showcase */}
        <ParallaxStoryBand />

        {/* 5. Chapter I: Deep Forest Canopy Spotlight & 8-Pillar Hairline Index */}
        <ServicesStorySection />

        {/* 6. Chapter II: Open Field-Guide Milestone Corridor (Ages 3–14) */}
        <LearningJourneySection onOpenAdmission={(grade) => handleOpenAdmission(grade)} />

        {/* 7. Chapter III: Staggered Color-Toned Montessori Program Folios */}
        <ProgramsSection onOpenAdmission={(grade) => handleOpenAdmission(grade)} />

        {/* 8. Terracotta Accent Ticker */}
        <MarqueeStrip
          variant="terracotta"
          items={[
            '1:12 Nursery Cohort Ratio',
            '100% Foundational Literacy',
            'Robotics & Junior STEM Atelier',
            'GPS-Tracked Air-Conditioned Buses',
            'Nutritionist Steam Kitchen',
            '28+ Co-Curricular Societies'
          ]}
        />

        {/* 9. Chapter IV: Outcomes & Ratio Almanac */}
        <GraphicsMetricsSection />

        {/* 10. Chapter V: Interactive Sun-Path Clock & Daily Rhythm */}
        <DailyScheduleSection />

        {/* 11. Chapter VI: Parting-Curtain Treehouse Illustration & 4-Acre Directory */}
        <FacilitiesSection />

        {/* 12. Chapter VII: Tactile Montessori Birchwood Table & Emblem Morph */}
        <InteractivePlaySection />

        {/* 13. Chapter VIII: Family Postcard Stories & Hairline Q&A */}
        <TestimonialsFaqSection />

        {/* 14. Admissions Desk & Instant Age Eligibility Pass */}
        <AdmissionCtaSection onOpenAdmission={(grade) => handleOpenAdmission(grade)} />
      </main>

      {/* 15. Almanac Footer */}
      <Footer onOpenAdmission={(grade) => handleOpenAdmission(grade)} />

      {/* 16. Admission Enquiry Modal */}
      <AdmissionModal
        isOpen={isAdmissionModalOpen}
        onClose={handleCloseAdmission}
        initialGrade={selectedGrade}
      />
    </div>
  );
}
