import React, { useRef, useState } from 'react';
import { motion, AnimatePresence, useTransform } from 'framer-motion';
import { Check, Compass, BookOpen, Smile, Award } from 'lucide-react';
import { schoolContent } from '../../data/schoolContent';
import MotionPathGuide from '../animations/MotionPathGuide';
import Button from '../ui/Button';
import {
  useSmoothSectionScroll,
  BotanicalHillRidgeGraphic,
  PaperPlaneGraphic,
  BotanicalCloudGraphic
} from '../animations/ParallaxLayer';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export default function LearningJourneySection({ onOpenAdmission }) {
  const [activeStage, setActiveStage] = useState(0);
  const sectionRef = useRef(null);
  const prefersReduced = usePrefersReducedMotion();
  const { smoothProgress } = useSmoothSectionScroll(sectionRef, ['start end', 'end start']);

  // Pop-up storybook depth layers:
  // - Far meadow ridges glide in opposite horizontal directions
  // - Origami plane drifts Left -> Right; Cloud drifts Right -> Left
  // - Foreground Field-Guide Folio gently lifts vertically relative to horizon
  const hillLeftX = useTransform(smoothProgress, [0, 1], [-100, 75]);
  const hillRightX = useTransform(smoothProgress, [0, 1], [100, -75]);
  const planeX = useTransform(smoothProgress, [0, 1], [-120, 165]);
  const cloudX = useTransform(smoothProgress, [0, 1], [115, -115]);
  const folioY = useTransform(smoothProgress, [0, 1], [18, -16]);

  const stages = schoolContent.learningJourney;
  const currentStage = stages[activeStage];

  const getStageIcon = (idx) => {
    switch (idx) {
      case 0:
        return <Smile className="w-4 h-4" />;
      case 1:
        return <BookOpen className="w-4 h-4" />;
      case 2:
        return <Compass className="w-4 h-4" />;
      default:
        return <Award className="w-4 h-4" />;
    }
  };

  return (
    <section
      id="learning-journey"
      ref={sectionRef}
      className="relative py-20 sm:py-28 bg-[#ECE4D5] border-b border-[#152C22]/12 overflow-x-clip"
    >
      {/* Opposing Far Horizon Hill Ridges */}
      <motion.div
        style={prefersReduced ? {} : { x: hillLeftX }}
        className="hidden md:block absolute bottom-0 -left-16 opacity-75 pointer-events-none"
      >
        <BotanicalHillRidgeGraphic fill="#DFD4BE" className="w-[460px] h-28" />
      </motion.div>
      <motion.div
        style={prefersReduced ? {} : { x: hillRightX }}
        className="hidden md:block absolute bottom-0 -right-16 opacity-75 pointer-events-none"
      >
        <BotanicalHillRidgeGraphic flip fill="#D9CEB6" className="w-[460px] h-28" />
      </motion.div>

      {/* Opposing Mid-Sky Graphics */}
      <motion.div
        style={prefersReduced ? {} : { x: planeX }}
        className="hidden lg:block absolute top-14 left-[44%] opacity-75 pointer-events-none"
      >
        <PaperPlaneGraphic className="w-16 h-12" />
      </motion.div>
      <motion.div
        style={prefersReduced ? {} : { x: cloudX }}
        className="hidden lg:block absolute top-24 right-[10%] opacity-75 pointer-events-none"
      >
        <BotanicalCloudGraphic className="w-32 h-16" />
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Chapter Masthead */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-7 space-y-3">
            <div className="inline-flex items-center gap-3 text-xs font-mono uppercase tracking-[0.2em] text-[#D15B3B]">
              <span>Chapter II</span>
              <span className="w-8 h-[1px] bg-[#D15B3B]/60" />
              <span>Continuous Growth Arc</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-[#152C22] tracking-tight leading-[1.08]">
              From First Nursery Steps to{' '}
              <span className="italic font-normal text-[#D15B3B]">Middle School Mastery</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-[#152C22]/75 leading-relaxed">
              Four thoughtfully connected wings ensure your child never experiences a jarring academic leap — every stage builds naturally upon the joy of the previous year.
            </p>
          </div>
        </div>

        {/* Interactive 4-Chapter Selector Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-10">
          {stages.map((stg, idx) => {
            const isActive = idx === activeStage;
            return (
              <button
                key={stg.stage}
                type="button"
                onClick={() => setActiveStage(idx)}
                className={`text-left p-4 sm:p-5 rounded-2xl border transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-[#152C22] text-[#FAF7F0] border-[#152C22] shadow-lg'
                    : 'bg-[#FAF7F0]/85 text-[#152C22] border-[#152C22]/12 hover:bg-[#FAF7F0] hover:border-[#152C22]/30'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`font-mono text-[11px] uppercase tracking-widest ${
                      isActive ? 'text-[#E89D16]' : 'text-[#152C22]/50'
                    }`}
                  >
                    {stg.stage}
                  </span>
                  <span
                    className="w-7 h-7 rounded-full flex items-center justify-center text-white"
                    style={{ backgroundColor: stg.color }}
                  >
                    {getStageIcon(idx)}
                  </span>
                </div>
                <strong className="block font-display text-base sm:text-lg font-bold leading-snug">
                  {stg.grade}
                </strong>
                <span
                  className={`text-[11px] font-mono mt-1 block ${
                    isActive ? 'text-[#F6F1E7]/70' : 'text-[#152C22]/60'
                  }`}
                >
                  {stg.ageRange}
                </span>
              </button>
            );
          })}
        </div>

        {/* Open Field-Guide Folio Spread (gently elevates with vertical parallax) */}
        <motion.div
          style={prefersReduced ? {} : { y: folioY }}
          className="bg-[#FAF7F0] rounded-[32px] border border-[#152C22]/12 shadow-[0_24px_60px_rgba(21,44,34,0.08)] overflow-hidden will-change-transform"
        >
          {/* Interactive Stepping-Stone Trail Banner */}
          <div className="px-6 sm:px-10 pt-6 pb-2 bg-[#F4EFE4] border-b border-[#152C22]/10">
            <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-widest text-[#152C22]/55 mb-2">
              <span>Interactive Developmental Corridor — Click Any Marker</span>
              <span>Ages 3 → 14</span>
            </div>
            <MotionPathGuide
              activeStage={activeStage}
              onStageChange={(idx) => setActiveStage(idx)}
            />
          </div>

          {/* Active Stage Deep-Dive Details */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStage.stage}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              <div className="lg:col-span-6 space-y-4">
                <div className="flex items-center gap-3">
                  <span
                    className="px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider text-white"
                    style={{ backgroundColor: currentStage.color }}
                  >
                    Stage {currentStage.roman} · {currentStage.ageRange}
                  </span>
                </div>

                <h3 className="text-3xl sm:text-4xl font-display font-bold text-[#152C22] tracking-tight">
                  {currentStage.grade}
                </h3>

                <p className="text-sm font-heading font-semibold text-[#D15B3B]">
                  Pedagogical Focus: {currentStage.focus}
                </p>

                <p className="text-sm sm:text-base text-[#152C22]/78 leading-relaxed">
                  {currentStage.description}
                </p>

                <div className="pt-3">
                  <Button
                    variant="forest"
                    size="md"
                    onClick={() => onOpenAdmission && onOpenAdmission(currentStage.grade)}
                  >
                    Enrol for {currentStage.grade}
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div
                  className="rounded-3xl p-6 sm:p-8 border border-[#152C22]/10"
                  style={{ backgroundColor: currentStage.surfaceBg }}
                >
                  <span className="block text-[11px] font-mono uppercase tracking-[0.18em] text-[#152C22]/60 mb-4">
                    Key Developmental Milestones Achieved
                  </span>
                  <div className="space-y-3.5">
                    {currentStage.milestones.map((m, mIdx) => (
                      <div
                        key={mIdx}
                        className="flex items-start gap-3.5 pb-3 border-b border-[#152C22]/10 last:border-b-0 last:pb-0"
                      >
                        <span
                          className="w-6 h-6 rounded-full flex items-center justify-center text-white shrink-0 mt-0.5"
                          style={{ backgroundColor: currentStage.color }}
                        >
                          <Check className="w-3.5 h-3.5" />
                        </span>
                        <span className="text-sm font-medium text-[#152C22] leading-snug">
                          {m}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
