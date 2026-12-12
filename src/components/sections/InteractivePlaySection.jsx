import React, { useRef } from 'react';
import { motion, useTransform } from 'framer-motion';
import DraggablePlayground from '../animations/DraggablePlayground';
import MorphShape from '../animations/MorphShape';
import { useSmoothSectionScroll } from '../animations/ParallaxLayer';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export default function InteractivePlaySection() {
  const sectionRef = useRef(null);
  const prefersReduced = usePrefersReducedMotion();
  const { smoothProgress } = useSmoothSectionScroll(sectionRef, ['start end', 'end start']);

  // Opposing giant tactile letter shapes drifting across the background
  const letterAX = useTransform(smoothProgress, [0, 1], [-80, 110]);
  const letterBX = useTransform(smoothProgress, [0, 1], [100, -100]);
  const letterCX = useTransform(smoothProgress, [0, 1], [-60, 120]);
  const rotateShape = useTransform(smoothProgress, [0, 1], [-14, 18]);

  return (
    <section
      id="play-zone"
      ref={sectionRef}
      className="relative py-20 sm:py-28 bg-[#ECE4D5] border-b border-[#152C22]/12 overflow-hidden"
    >
      {/* Opposing Parallax Geometric & Alphabet Backdrop */}
      <motion.span
        style={prefersReduced ? {} : { x: letterAX, rotate: rotateShape }}
        className="hidden md:block absolute top-10 left-[6%] font-display text-[130px] font-bold text-[#E89D16]/15 select-none pointer-events-none"
        aria-hidden="true"
      >
        A
      </motion.span>
      <motion.span
        style={prefersReduced ? {} : { x: letterBX, rotate: rotateShape }}
        className="hidden md:block absolute bottom-8 right-[14%] font-display italic text-[140px] font-bold text-[#2F855A]/15 select-none pointer-events-none"
        aria-hidden="true"
      >
        B
      </motion.span>
      <motion.span
        style={prefersReduced ? {} : { x: letterCX }}
        className="hidden md:block absolute top-1/2 left-[42%] font-display text-[110px] font-bold text-[#D15B3B]/10 select-none pointer-events-none"
        aria-hidden="true"
      >
        1·2·3
      </motion.span>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-7 min-w-0 space-y-3">
            <div className="inline-flex items-center gap-3 text-xs font-mono uppercase tracking-[0.2em] text-[#D15B3B]">
              <span>Chapter VII</span>
              <span className="w-8 h-[1px] bg-[#D15B3B]/60" />
              <span>Atelier Play Table</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-[#152C22] tracking-tight leading-[1.08]">
              Learning Always Feels Like{' '}
              <span className="italic font-normal text-[#D15B3B]">Hands-On Play</span>
            </h2>
          </div>
          <div className="lg:col-span-5 min-w-0">
            <p className="text-sm sm:text-base text-[#152C22]/75 leading-relaxed">
              Young hands grasp concepts longest when they move, touch, and reshape them. Try our interactive Montessori pegboard table below.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-8 min-w-0">
            <DraggablePlayground />
          </div>

          <div className="lg:col-span-4 min-w-0 bg-[#FAF7F0] rounded-[28px] p-6 sm:p-8 border border-[#152C22]/15 flex flex-col items-center justify-between text-center">
            <div className="w-full space-y-2">
              <span className="inline-block text-[10px] font-mono uppercase tracking-[0.18em] text-[#2F855A]">
                Continuous Growth Emblem
              </span>
              <h3 className="text-xl sm:text-2xl font-display font-bold text-[#152C22]">
                How Curiosity Evolves
              </h3>
              <p className="text-xs text-[#152C22]/70 leading-relaxed">
                Watch our four wing emblems transform smoothly from picture books to creative expression, STEM discovery, and confident leadership.
              </p>
            </div>

            <MorphShape className="my-4" />

            <div className="pt-4 border-t border-[#152C22]/10 text-[11px] font-mono text-[#152C22]/55 w-full">
              Tap any dot above to jump between stages
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
