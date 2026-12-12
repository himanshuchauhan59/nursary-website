import React, { useRef, useState } from 'react';
import { motion, AnimatePresence, useTransform } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { schoolContent } from '../../data/schoolContent';
import DrawSVGIcon from '../animations/DrawSVGIcon';
import {
  useSmoothSectionScroll,
  MontessoriGearGraphic,
  SwallowBirdGraphic,
  OakBranchGraphic
} from '../animations/ParallaxLayer';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export default function ServicesStorySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef(null);
  const prefersReduced = usePrefersReducedMotion();
  const { smoothProgress } = useSmoothSectionScroll(sectionRef, ['start end', 'end start']);

  // Diverse parallax layers:
  // - Gear rotates clockwise & glides Left -> Right behind arched Atelier studio
  // - Swallow flies Left -> Right across header
  // - Oak branch enters Right -> Left on the upper right edge
  // - Atelier photo subtly eases zoom from 1.09 -> 1.0
  const gearRotate = useTransform(smoothProgress, [0, 1], [0, 240]);
  const gearX = useTransform(smoothProgress, [0, 1], [-30, 50]);
  const swallowX = useTransform(smoothProgress, [0, 1], [-90, 150]);
  const swallowY = useTransform(smoothProgress, [0, 1], [12, -26]);
  const branchRightX = useTransform(smoothProgress, [0, 1], [95, -95]);
  const archImgScale = useTransform(smoothProgress, [0, 0.5, 1], [1.09, 1.02, 1]);

  const pillars = schoolContent.servicesStory;
  const activePillar = pillars[activeIndex];

  return (
    <section
      id="services-story"
      ref={sectionRef}
      className="relative py-20 sm:py-28 bg-[#152C22] text-[#F6F1E7] overflow-x-clip"
    >
      {/* Fine Botanical Dot Texture */}
      <div className="absolute inset-0 forest-grain pointer-events-none" />

      {/* Background Parallax Graphics: Swallow (Left -> Right) & Oak Branch (Right -> Left) */}
      <motion.div
        style={prefersReduced ? {} : { x: swallowX, y: swallowY }}
        className="hidden lg:block absolute top-14 left-[42%] opacity-65 pointer-events-none"
      >
        <SwallowBirdGraphic className="w-16 h-12" />
      </motion.div>
      <motion.div
        style={prefersReduced ? {} : { x: branchRightX }}
        className="hidden lg:block absolute top-10 right-[2%] opacity-45 pointer-events-none"
      >
        <OakBranchGraphic flip className="w-40 h-28" />
      </motion.div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Chapter Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 border-b border-white/15 mb-12">
          <div className="lg:col-span-7 space-y-3">
            <div className="inline-flex items-center gap-3 text-xs font-mono uppercase tracking-[0.2em] text-[#E89D16]">
              <span>Chapter I</span>
              <span className="w-8 h-[1px] bg-[#E89D16]/60" />
              <span>The Sanctuary Standard</span>
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-[54px] font-display font-bold tracking-tight leading-[1.06] text-[#FAF7F0]">
              Eight Promises Built Into{' '}
              <span className="italic font-normal text-[#E89D16]">Every Brick & Morning</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-[#F6F1E7]/75 leading-relaxed font-sans">
              Select any pillar in the ledger to inspect how our campus architecture, educators, and safety protocols protect and inspire every child.
            </p>
          </div>
        </div>

        {/* Asymmetric Split: Sticky Illustrated Atelier + Spotlight (Left) & Hairline Ledger (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Arched Atelier Illustration + Mechanical Scroll Gear + Live Pillar Spotlight */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6 relative">
            {/* Rotating Montessori Gear peeking behind top-left of Atelier arch */}
            <motion.div
              style={prefersReduced ? {} : { rotate: gearRotate, x: gearX }}
              className="hidden sm:block absolute -top-8 -left-8 z-0 opacity-75 pointer-events-none"
            >
              <MontessoriGearGraphic className="w-24 h-24" />
            </motion.div>

            {/* Arched Frame Artwork */}
            <div className="relative z-10 rounded-t-[160px] rounded-b-3xl overflow-hidden border border-white/15 bg-[#1E3E30] shadow-2xl">
              <motion.div
                style={prefersReduced ? {} : { scale: archImgScale }}
                className="w-full h-[270px] sm:h-[310px] will-change-transform"
              >
                <img
                  src="/images/atelier-discovery.jpg"
                  alt="Sunlit Montessori and STEM Atelier Classroom at Little Oak"
                  className="w-full h-full object-cover"
                />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#152C22] via-transparent to-transparent opacity-70 pointer-events-none" />
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-[#FAF7F0]">
                <span>Atelier Studio · Natural Birch & Light</span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#E89D16] text-[#152C22] font-bold">
                  Pillar {activePillar.code}
                </span>
              </div>
            </div>

            {/* Active Pillar Spotlight Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activePillar.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="relative z-10 rounded-3xl bg-[#1E3E30]/90 border border-white/15 p-6 sm:p-7 shadow-xl"
              >
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="w-16 h-16 rounded-2xl bg-[#152C22] border border-[#E89D16]/30 flex items-center justify-center shrink-0">
                    <DrawSVGIcon
                      name={activePillar.icon}
                      size={38}
                      strokeColor="#E89D16"
                      strokeWidth={2.2}
                      trigger={true}
                      delay={60}
                      duration={950}
                    />
                  </div>
                  <div className="text-right">
                    <span className="inline-block text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-full bg-white/10 text-[#E89D16] border border-[#E89D16]/30">
                      {activePillar.stat}
                    </span>
                    <span className="block text-[11px] font-mono text-[#F6F1E7]/55 mt-1.5">
                      {activePillar.benefit}
                    </span>
                  </div>
                </div>

                <h3 className="text-xl sm:text-2xl font-display font-bold text-[#FAF7F0] mb-2">
                  {activePillar.title}
                </h3>
                <p className="text-sm text-[#F6F1E7]/80 leading-relaxed">
                  {activePillar.description}
                </p>

                <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-[#E89D16]">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Audited Parent Standard</span>
                  </span>
                  <span>0{activeIndex + 1} / 08</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Column: Clean Hairline Architectural Index (01–08) */}
          <div className="lg:col-span-7 min-w-0 divide-y divide-white/15 border-t border-b border-white/15">
            {pillars.map((pillar, idx) => {
              const isActive = idx === activeIndex;

              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`w-full text-left py-5 sm:py-6 px-3 sm:px-6 transition-all duration-300 cursor-pointer flex items-start sm:items-center justify-between gap-3 sm:gap-4 group ${
                    isActive
                      ? 'bg-[#1E3E30]/95 rounded-2xl border-transparent shadow-md my-1'
                      : 'hover:bg-white/[0.04]'
                  }`}
                >
                  <div className="flex items-start sm:items-center gap-3 sm:gap-6 min-w-0 flex-1">
                    <span
                      className={`font-mono text-xs sm:text-sm pt-1 sm:pt-0 shrink-0 transition-colors ${
                        isActive ? 'text-[#E89D16] font-bold' : 'text-white/40 group-hover:text-white/70'
                      }`}
                    >
                      {pillar.code}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3
                          className={`text-lg sm:text-xl font-display font-bold transition-colors ${
                            isActive ? 'text-[#FAF7F0]' : 'text-[#F6F1E7]/85 group-hover:text-white'
                          }`}
                        >
                          {pillar.title}
                        </h3>
                        <span
                          className={`text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                            isActive
                              ? 'border-[#E89D16]/40 text-[#E89D16] bg-[#E89D16]/10'
                              : 'border-white/15 text-white/55'
                          }`}
                        >
                          {pillar.benefit}
                        </span>
                      </div>

                      <p
                        className={`text-xs sm:text-[13px] mt-1.5 leading-relaxed transition-all ${
                          isActive
                            ? 'text-[#F6F1E7]/80'
                            : 'text-[#F6F1E7]/50 line-clamp-1'
                        }`}
                      >
                        {pillar.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0 pt-1 sm:pt-0">
                    <span className="hidden md:inline text-[11px] font-mono text-white/55">
                      {pillar.stat}
                    </span>
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center border transition-all ${
                        isActive
                          ? 'bg-[#E89D16] border-[#E89D16] text-[#152C22]'
                          : 'border-white/20 text-white/50 group-hover:border-white/50 group-hover:text-white'
                      }`}
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
