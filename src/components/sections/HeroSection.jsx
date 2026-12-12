import React from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ShieldCheck, Award, Heart, MapPin } from 'lucide-react';
import { schoolContent } from '../../data/schoolContent';
import AnimatedText from '../animations/AnimatedText';
import LottieMascot from '../animations/LottieMascot';
import Button from '../ui/Button';
import {
  useViewportMatch,
  PaperPlaneGraphic,
  OakBranchGraphic,
  BotanicalCloudGraphic,
  HotAirBalloonGraphic
} from '../animations/ParallaxLayer';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export default function HeroSection({ onOpenAdmission }) {
  const prefersReduced = usePrefersReducedMotion();
  const isDesktop = useViewportMatch('(min-width: 1024px)');

  // Use top-of-page scrollY [0..720px] with silky spring damping so parallax
  // activates IMMEDIATELY on the very first wheel tick!
  const { scrollY } = useScroll();
  const smoothY = useSpring(scrollY, { stiffness: 95, damping: 26, mass: 0.45 });

  // Opposing sky clouds (Left -> Right vs Right -> Left)
  const cloudLeftX = useTransform(smoothY, [0, 720], [0, 170]);
  const cloudRightX = useTransform(smoothY, [0, 720], [0, -170]);

  // Origami airplane glides diagonally Left -> Right while Hot-Air Balloon glides Right -> Left
  const planeX = useTransform(smoothY, [0, 720], [0, 210]);
  const planeY = useTransform(smoothY, [0, 720], [0, -55]);
  const planeRotate = useTransform(smoothY, [0, 720], [-6, 14]);

  const balloonX = useTransform(smoothY, [0, 720], [0, -135]);
  const balloonY = useTransform(smoothY, [0, 720], [0, -110]);
  const balloonRotate = useTransform(smoothY, [0, 720], [4, -8]);

  // Botanical theater curtains peel outward from campus illustration
  const branchLeftX = useTransform(smoothY, [0, 720], [0, -110]);
  const branchRightX = useTransform(smoothY, [0, 720], [0, 110]);

  // Inner campus image scales gently inside oversized -inset-6 frame (zero edge gap!)
  const imgScale = useTransform(smoothY, [0, 720], [1.02, 1.13]);
  const imgY = useTransform(smoothY, [0, 720], [0, -24]);
  const ledgerY = useTransform(smoothY, [0, 720], [0, -34]);
  const sunGlowY = useTransform(smoothY, [0, 720], [0, 110]);

  return (
    <section
      id="hero"
      className="relative pt-10 pb-16 sm:pt-14 sm:pb-24 bg-[#F6F1E7] overflow-hidden"
    >
      <div className="absolute inset-0 paper-grain pointer-events-none" />

      {/* Layer 0: Parallax Sun Orb & Opposing Clouds (clear of headline) */}
      <motion.div
        style={prefersReduced ? {} : { y: sunGlowY }}
        className="hidden sm:block absolute -top-24 right-[18%] w-[340px] h-[340px] rounded-full bg-gradient-to-b from-[#E89D16]/25 via-[#D15B3B]/10 to-transparent blur-2xl pointer-events-none"
        aria-hidden="true"
      />
      <motion.div
        style={prefersReduced ? {} : { x: cloudLeftX }}
        className="hidden lg:block absolute top-6 left-[3%] pointer-events-none opacity-85"
      >
        <BotanicalCloudGraphic className="w-32 h-16" />
      </motion.div>
      <motion.div
        style={prefersReduced ? {} : { x: cloudRightX }}
        className="hidden lg:block absolute top-10 right-[28%] pointer-events-none opacity-80"
      >
        <BotanicalCloudGraphic className="w-28 h-14" />
      </motion.div>

      {/* Layer 1A: Flying Paper Airplane in open column gutter (Left -> Right) */}
      <motion.div
        style={prefersReduced ? {} : { x: planeX, y: planeY, rotate: planeRotate }}
        className="hidden lg:block absolute top-24 left-[57%] z-20 pointer-events-none drop-shadow-sm"
      >
        <PaperPlaneGraphic className="w-18 h-12" />
      </motion.div>

      {/* Layer 1B: Rising Hot-Air Balloon in far right gutter (Right -> Left) */}
      <motion.div
        style={prefersReduced ? {} : { x: balloonX, y: balloonY, rotate: balloonRotate }}
        className="hidden xl:block absolute top-[290px] right-4 z-20 pointer-events-none drop-shadow-md"
      >
        <HotAirBalloonGraphic className="w-16 h-20" />
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Editorial Masthead Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b border-[#152C22]/15">
          <div className="lg:col-span-8 min-w-0 space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-[10px] sm:text-xs font-mono uppercase tracking-[0.1em] sm:tracking-[0.18em] text-[#D15B3B]">
              <span>Almanac Edition 2026–27</span>
              <span className="w-5 sm:w-8 h-[1px] bg-[#D15B3B]/50" />
              <span className="text-[#152C22]/65">Nursery · KG · Classes 1–8</span>
            </div>

            <h1 className="text-[34px] sm:text-6xl lg:text-[74px] font-display font-bold tracking-tight text-[#152C22] leading-[1.04] font-variable-hero break-words">
              <AnimatedText
                text={schoolContent.hero.titlePrefix}
                by="words"
                className="block"
                delay={60}
              />
              <span className="block italic font-normal text-[#D15B3B] mt-1">
                <AnimatedText
                  text={schoolContent.hero.titleHighlight}
                  by="words"
                  className="block"
                  delay={300}
                />
              </span>
            </h1>
          </div>

          <div className="lg:col-span-4 min-w-0 space-y-5">
            <p className="text-sm sm:text-base text-[#152C22]/80 font-sans leading-relaxed">
              {schoolContent.hero.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Button variant="forest" size="lg" bounce onClick={onOpenAdmission}>
                Apply for Admission
              </Button>
              <Button variant="outline" size="lg" href="#services-story">
                Explore Campus
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Asymmetric Illustrated Canvas + Opposing Parallax Curtains */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 pt-8 items-stretch">
          {/* Left 8 Cols: Full-Height Multi-Plane Parallax Window (-inset-6 prevents edge gaps) */}
          <div className="lg:col-span-8 min-w-0 relative min-h-[340px] sm:min-h-[440px] lg:min-h-[540px] rounded-[28px] overflow-hidden border border-[#152C22]/15 bg-[#ECE4D5] shadow-[0_24px_60px_rgba(21,44,34,0.1)]">
            <motion.div
              style={prefersReduced ? {} : { scale: imgScale, y: imgY }}
              className="absolute -inset-6 will-change-transform"
            >
              <img
                src="/images/hero-oak-sanctuary.jpg"
                alt="Little Oak International School sunlit timber pavilion and green oak courtyard"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Foreground Layer: Peeling Oak Branches (Left moves Left, Right moves Right) */}
            <motion.div
              style={prefersReduced ? {} : { x: branchLeftX }}
              className="hidden sm:block absolute -top-3 -left-6 z-10 pointer-events-none drop-shadow-md"
            >
              <OakBranchGraphic className="w-40 h-28" />
            </motion.div>
            <motion.div
              style={prefersReduced ? {} : { x: branchRightX }}
              className="hidden sm:block absolute -top-3 -right-6 z-10 pointer-events-none drop-shadow-md"
            >
              <OakBranchGraphic flip className="w-40 h-28" />
            </motion.div>

            {/* Specimen stamp */}
            <div className="absolute top-4 left-4 sm:top-6 sm:left-6 z-20 max-w-[calc(100%-2rem)] inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FAF7F0]/95 backdrop-blur-sm border border-[#152C22]/15 text-[10px] sm:text-[11px] font-mono font-semibold text-[#152C22] shadow-sm">
              <MapPin className="w-3.5 h-3.5 text-[#D15B3B] shrink-0" />
              <span className="truncate">4.0-ACRE BOTANICAL CAMPUS · EST. {schoolContent.brand.established}</span>
            </div>

            {/* Bottom Architectural Trust Caption Strip */}
            <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 z-20 bg-[#FAF7F0]/92 backdrop-blur-md rounded-2xl px-4 py-3 border border-[#152C22]/12 flex flex-wrap items-center justify-between gap-3 text-xs text-[#152C22]">
              <div className="flex items-center gap-2 font-medium">
                <ShieldCheck className="w-4 h-4 text-[#2F855A]" />
                <span>180+ CCTV & GPS Bus Safety</span>
              </div>
              <div className="flex items-center gap-2 font-medium">
                <Award className="w-4 h-4 text-[#E89D16]" />
                <span>CBSE & Cambridge Early Years</span>
              </div>
              <div className="flex items-center gap-2 font-medium">
                <Heart className="w-4 h-4 text-[#D15B3B]" />
                <span>Small 1:12 Nursery Cohorts</span>
              </div>
            </div>
          </div>

          {/* Right 4 Cols: Counter-Parallax Deep Forest Companion Card (desktop lg+ only) */}
          <motion.div
            style={prefersReduced || !isDesktop ? {} : { y: ledgerY }}
            className="lg:col-span-4 min-w-0 rounded-[28px] bg-[#152C22] text-[#FAF7F0] p-6 sm:p-7 flex flex-col justify-between shadow-xl relative overflow-hidden will-change-transform"
          >
            <div className="absolute inset-0 forest-grain pointer-events-none" />

            <div className="relative flex flex-col items-center text-center pt-1">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/15 bg-white/5 text-[10px] font-mono uppercase tracking-[0.2em] text-[#E89D16] mb-2">
                <span>School Companion</span>
              </div>

              <LottieMascot size={132} />

              <h2 className="font-display text-2xl font-bold text-[#FAF7F0] mt-2">
                Meet ‘Ollie’ the Scholar Owl
              </h2>
              <p className="text-xs text-[#F6F1E7]/75 mt-1.5 leading-relaxed max-w-xs">
                Guiding young learners from sensory phonics circles to joyful science inquiry and middle school leadership.
              </p>
            </div>

            <div className="relative mt-6 pt-4 border-t border-white/15 divide-y divide-white/10">
              {schoolContent.hero.statsBanner.map((stat, idx) => (
                <div key={idx} className="py-2.5 flex items-baseline justify-between gap-2">
                  <div>
                    <span className="block text-xs font-sans font-medium text-[#F6F1E7]/85">
                      {stat.label}
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-white/40">
                      {stat.code}
                    </span>
                  </div>
                  <span className="font-display text-2xl font-bold text-[#E89D16] tabular-nums">
                    {stat.value}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
