import React, { useRef } from 'react';
import { motion, useTransform } from 'framer-motion';
import { Clock, Users, Check, BookOpen } from 'lucide-react';
import { schoolContent } from '../../data/schoolContent';
import Button from '../ui/Button';
import { useSmoothSectionScroll, useViewportMatch, BotanicalCloudGraphic } from '../animations/ParallaxLayer';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

const THEME_PALETTES = {
  ochre: {
    surface: 'bg-[#FAF0D7]',
    accent: 'text-[#B45309]',
    pill: 'bg-[#E89D16] text-[#152C22]',
    divider: 'border-[#B45309]/15',
    btn: 'forest'
  },
  sage: {
    surface: 'bg-[#E3F0E6]',
    accent: 'text-[#1E563B]',
    pill: 'bg-[#2F855A] text-white',
    divider: 'border-[#1E563B]/15',
    btn: 'emerald'
  },
  sky: {
    surface: 'bg-[#E1EFF7]',
    accent: 'text-[#1E40AF]',
    pill: 'bg-[#1D4ED8] text-white',
    divider: 'border-[#1E40AF]/15',
    btn: 'sky'
  },
  terracotta: {
    surface: 'bg-[#F7E6DF]',
    accent: 'text-[#9F391D]',
    pill: 'bg-[#D15B3B] text-white',
    divider: 'border-[#9F391D]/15',
    btn: 'terracotta'
  }
};

export default function ProgramsSection({ onOpenAdmission }) {
  const sectionRef = useRef(null);
  const prefersReduced = usePrefersReducedMotion();
  const isTabletUp = useViewportMatch('(min-width: 768px)');
  const { smoothProgress } = useSmoothSectionScroll(sectionRef, ['start end', 'end start']);

  // Opposing horizontal wing convergence on tablet/desktop:
  // Left wing sweeps Left -> Right, Right wing sweeps Right -> Left
  const leftWingX = useTransform(smoothProgress, [0, 0.42, 0.85], [-56, 0, 12]);
  const rightWingX = useTransform(smoothProgress, [0, 0.42, 0.85], [56, 0, -12]);
  const leftWingRot = useTransform(smoothProgress, [0, 0.42, 0.85], [-1.8, 0, 0.4]);
  const rightWingRot = useTransform(smoothProgress, [0, 0.42, 0.85], [1.8, 0, -0.4]);
  const bgWordLeft = useTransform(smoothProgress, [0, 1], [-110, 120]);
  const bgWordRight = useTransform(smoothProgress, [0, 1], [120, -110]);
  const cloudDriftX = useTransform(smoothProgress, [0, 1], [140, -140]);

  return (
    <section
      id="programs"
      ref={sectionRef}
      className="relative py-20 sm:py-28 bg-[#F6F1E7] border-b border-[#152C22]/12 overflow-x-clip"
    >
      {/* Opposing background typographic layers (Left -> Right top, Right -> Left bottom) */}
      <motion.div
        style={prefersReduced ? {} : { x: bgWordLeft }}
        className="hidden lg:block absolute top-14 left-0 text-[96px] font-display font-bold text-[#152C22]/[0.03] whitespace-nowrap pointer-events-none select-none"
        aria-hidden="true"
      >
        NURSERY · KINDERGARTEN · MONTESSORI
      </motion.div>
      <motion.div
        style={prefersReduced ? {} : { x: bgWordRight }}
        className="hidden lg:block absolute bottom-12 right-0 text-[96px] font-display italic font-bold text-[#D15B3B]/[0.04] whitespace-nowrap pointer-events-none select-none"
        aria-hidden="true"
      >
        PRIMARY · ROBOTICS · MIDDLE SCHOOL
      </motion.div>

      {/* Midground floating cloud */}
      <motion.div
        style={prefersReduced ? {} : { x: cloudDriftX }}
        className="hidden lg:block absolute top-36 right-[14%] opacity-75 pointer-events-none"
      >
        <BotanicalCloudGraphic className="w-32 h-16" />
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Asymmetric Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7 min-w-0 space-y-3">
            <div className="inline-flex items-center gap-3 text-xs font-mono uppercase tracking-[0.2em] text-[#2F855A]">
              <span>Chapter III</span>
              <span className="w-8 h-[1px] bg-[#2F855A]/60" />
              <span>Academic Wings</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-[#152C22] tracking-tight leading-[1.08]">
              Four Distinct Wings Crafted for{' '}
              <span className="italic font-normal text-[#2F855A]">Every Age & Voice</span>
            </h2>
          </div>
          <div className="lg:col-span-5 min-w-0">
            <p className="text-sm sm:text-base text-[#152C22]/75 leading-relaxed">
              From gentle sensory Montessori beginnings at age three to robotics, Model UN, and Olympiad mentorship in Class 8.
            </p>
          </div>
        </div>

        {/* Staggered Opposing-Scroll Material Folios */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-start">
          {schoolContent.programs.map((prog, idx) => {
            const palette = THEME_PALETTES[prog.theme] || THEME_PALETTES.ochre;
            const isRightCol = idx % 2 === 1;

            return (
              <motion.article
                key={prog.id}
                style={
                  prefersReduced || !isTabletUp
                    ? {}
                    : {
                        x: isRightCol ? rightWingX : leftWingX,
                        rotate: isRightCol ? rightWingRot : leftWingRot
                      }
                }
                className={`${palette.surface} rounded-[28px] p-7 sm:p-9 border border-[#152C22]/10 transition-shadow duration-300 hover:shadow-xl flex flex-col justify-between will-change-transform ${
                  isRightCol ? 'md:mt-10' : ''
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#152C22]/10">
                    <div>
                      <span className={`inline-block text-[10px] font-mono font-bold uppercase tracking-[0.18em] px-3 py-1 rounded-full ${palette.pill}`}>
                        {prog.wing}
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#152C22] mt-3 tracking-tight">
                        {prog.name}
                      </h3>
                      <p className={`text-sm font-display italic mt-1 ${palette.accent}`}>
                        “{prog.tagline}”
                      </p>
                    </div>
                    <span className="font-display text-4xl sm:text-5xl font-light text-[#152C22]/20 leading-none select-none">
                      {prog.roman}
                    </span>
                  </div>

                  <div className={`grid grid-cols-1 sm:grid-cols-3 gap-3 py-4 border-b ${palette.divider} text-xs`}>
                    <div>
                      <span className="block text-[10px] font-mono uppercase tracking-wider text-[#152C22]/50">
                        Age Bracket
                      </span>
                      <strong className="font-mono text-[#152C22] mt-0.5 block">{prog.age}</strong>
                    </div>
                    <div>
                      <span className="block text-[10px] font-mono uppercase tracking-wider text-[#152C22]/50">
                        School Hours
                      </span>
                      <strong className="font-mono text-[#152C22] mt-0.5 flex items-center gap-1">
                        <Clock className="w-3 h-3 opacity-60" />
                        <span>{prog.timing}</span>
                      </strong>
                    </div>
                    <div>
                      <span className="block text-[10px] font-mono uppercase tracking-wider text-[#152C22]/50">
                        Cohort Size
                      </span>
                      <strong className="font-sans font-semibold text-[#152C22] mt-0.5 flex items-center gap-1">
                        <Users className="w-3 h-3 opacity-60 shrink-0" />
                        <span className="truncate">{prog.cohortSize.split('·')[0].trim()}</span>
                      </strong>
                    </div>
                  </div>

                  <div className="py-5">
                    <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[#152C22]/55 mb-2">
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Curriculum: {prog.curriculum}</span>
                    </div>

                    <ul className="space-y-2.5 mt-4">
                      {prog.highlights.map((item, hIdx) => (
                        <li key={hIdx} className="flex items-start gap-2.5 text-sm text-[#152C22]/85">
                          <Check className={`w-4 h-4 shrink-0 mt-0.5 ${palette.accent}`} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className={`pt-5 border-t ${palette.divider} flex items-center justify-between gap-4`}>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#152C22]/60">
                    {prog.cohortSize}
                  </span>
                  <Button
                    variant={palette.btn}
                    size="sm"
                    bounce
                    onClick={() => onOpenAdmission(prog.name)}
                    className="shrink-0"
                  >
                    Enrol
                  </Button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
