import React, { useRef, useState } from 'react';
import { motion, useTransform } from 'framer-motion';
import { Check, Building2, Shield, Cpu, BookOpen, Utensils, Trophy } from 'lucide-react';
import { schoolContent } from '../../data/schoolContent';
import {
  useSmoothSectionScroll,
  useViewportMatch,
  OakBranchGraphic,
  SwallowBirdGraphic
} from '../animations/ParallaxLayer';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export default function FacilitiesSection() {
  const [activeCode, setActiveCode] = useState(schoolContent.facilities[0].code);
  const sectionRef = useRef(null);
  const prefersReduced = usePrefersReducedMotion();
  const isDesktop = useViewportMatch('(min-width: 1024px)');
  const { smoothProgress } = useSmoothSectionScroll(sectionRef, ['start end', 'end start']);

  // Parting botanical curtain panels: Left glides Left, Right glides Right as window reveals
  const leftCurtainX = useTransform(smoothProgress, [0.05, 0.48], [6, -115]);
  const rightCurtainX = useTransform(smoothProgress, [0.05, 0.48], [-6, 115]);
  const imgScale = useTransform(smoothProgress, [0, 0.5, 1], [1.14, 1.03, 1]);
  const textSlideX = useTransform(smoothProgress, [0, 0.42], [-40, 0]);
  const windowSlideX = useTransform(smoothProgress, [0, 0.42], [40, 0]);
  const swallowX = useTransform(smoothProgress, [0, 1], [-80, 180]);

  const getCategoryIcon = (category) => {
    const cls = 'w-4 h-4';
    switch (category) {
      case 'Academic':
        return <BookOpen className={`${cls} text-[#E89D16]`} />;
      case 'Innovation':
        return <Cpu className={`${cls} text-[#1D4ED8]`} />;
      case 'Safety':
        return <Shield className={`${cls} text-[#2F855A]`} />;
      case 'Athletics':
        return <Trophy className={`${cls} text-[#D15B3B]`} />;
      case 'Nutrition':
        return <Utensils className={`${cls} text-[#E89D16]`} />;
      default:
        return <Building2 className={`${cls} text-[#2F855A]`} />;
    }
  };

  return (
    <section
      id="facilities"
      ref={sectionRef}
      className="relative py-20 sm:py-28 bg-[#F6F1E7] border-b border-[#152C22]/12 overflow-x-clip"
    >
      {/* Opposing background bird drifting Left -> Right above the treehouse */}
      <motion.div
        style={prefersReduced ? {} : { x: swallowX }}
        className="hidden lg:block absolute top-12 left-[22%] pointer-events-none opacity-75"
      >
        <SwallowBirdGraphic className="w-16 h-12" />
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Feature Spread: Converging Editorial Intro + Parting-Curtain Treehouse Window */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-14 border-b border-[#152C22]/12 mb-12">
          <motion.div
            style={prefersReduced || !isDesktop ? {} : { x: textSlideX }}
            className="lg:col-span-5 min-w-0 space-y-4 will-change-transform"
          >
            <div className="inline-flex items-center gap-3 text-xs font-mono uppercase tracking-[0.2em] text-[#2F855A]">
              <span>Chapter VI</span>
              <span className="w-8 h-[1px] bg-[#2F855A]/60" />
              <span>Campus Architecture</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-[#152C22] tracking-tight leading-[1.08]">
              Four Acres Crafted for{' '}
              <span className="italic font-normal text-[#2F855A]">Wonder & Safety</span>
            </h2>
            <p className="text-sm sm:text-base text-[#152C22]/75 leading-relaxed">
              From curved birch reading lofts around indoor oak trunks to HEPA-filtered smart studios and FIFA-grade play meadows — every corner invites fearless exploration.
            </p>
            <div className="pt-2 flex flex-wrap gap-3 text-[11px] font-mono text-[#152C22]/70">
              <span className="px-3 py-1.5 rounded-full bg-[#ECE4D5]">12,000+ Storybooks</span>
              <span className="px-3 py-1.5 rounded-full bg-[#ECE4D5]">Zero Blind-Spot CCTV</span>
              <span className="px-3 py-1.5 rounded-full bg-[#ECE4D5]">HEPA Air Studios</span>
            </div>
          </motion.div>

          <motion.div
            style={prefersReduced || !isDesktop ? {} : { x: windowSlideX }}
            className="lg:col-span-7 min-w-0 will-change-transform"
          >
            <div className="relative rounded-[30px] overflow-hidden border border-[#152C22]/15 bg-[#ECE4D5] shadow-lg">
              <motion.div
                style={prefersReduced ? {} : { scale: imgScale }}
                className="w-full h-[280px] sm:h-[360px] will-change-transform"
              >
                <img
                  src="/images/treehouse-wonder.jpg"
                  alt="Treehouse reading nook and sunlit play meadow at Little Oak"
                  className="w-full h-full object-cover"
                />
              </motion.div>

              {/* Parting Botanical Shutter Foliage */}
              <motion.div
                style={prefersReduced ? {} : { x: leftCurtainX }}
                className="hidden sm:block absolute top-0 left-0 pointer-events-none z-10 drop-shadow-md"
              >
                <OakBranchGraphic className="w-36 h-24" />
              </motion.div>
              <motion.div
                style={prefersReduced ? {} : { x: rightCurtainX }}
                className="hidden sm:block absolute top-0 right-0 pointer-events-none z-10 drop-shadow-md"
              >
                <OakBranchGraphic flip className="w-36 h-24" />
              </motion.div>

              <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-auto z-20 bg-[#152C22]/90 backdrop-blur-sm text-[#FAF7F0] px-4 py-2 rounded-full text-[11px] font-mono uppercase tracking-wider inline-flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#E89D16] shrink-0" />
                <span className="truncate">Wonder Treehouse Library & Play Meadow</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Architectural Space Directory */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#152C22]/15 border border-[#152C22]/15 rounded-[28px] overflow-hidden">
          {schoolContent.facilities.map((fac) => {
            const isHighlighted = activeCode === fac.code;
            return (
              <div
                key={fac.code}
                onMouseEnter={() => setActiveCode(fac.code)}
                onClick={() => setActiveCode(fac.code)}
                className={`p-7 sm:p-8 transition-colors duration-300 flex flex-col justify-between cursor-pointer ${
                  isHighlighted ? 'bg-[#FAF7F0]' : 'bg-[#F6F1E7] hover:bg-[#FAF7F0]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-mono text-xs font-semibold text-[#D15B3B]">
                      {fac.code}
                    </span>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ECE4D5] text-[#152C22] text-[11px] font-mono">
                      {getCategoryIcon(fac.category)}
                      <span>{fac.tag}</span>
                    </div>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-display font-bold text-[#152C22] mb-2.5">
                    {fac.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#152C22]/72 leading-relaxed mb-6">
                    {fac.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#152C22]/10 space-y-2">
                  {fac.features.map((feature, fIdx) => (
                    <div key={fIdx} className="flex items-center gap-2 text-xs text-[#152C22]/85 font-medium">
                      <Check className="w-3.5 h-3.5 text-[#2F855A] shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
