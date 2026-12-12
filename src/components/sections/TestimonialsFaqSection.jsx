import React, { useRef, useState } from 'react';
import { motion, AnimatePresence, useTransform } from 'framer-motion';
import { Star, Plus, Minus } from 'lucide-react';
import { schoolContent } from '../../data/schoolContent';
import {
  useSmoothSectionScroll,
  useViewportMatch,
  PaperPlaneGraphic,
  MontessoriGearGraphic
} from '../animations/ParallaxLayer';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export default function TestimonialsFaqSection() {
  const [openFaq, setOpenFaq] = useState(0);
  const [activeStory, setActiveStory] = useState(0);
  const sectionRef = useRef(null);
  const prefersReduced = usePrefersReducedMotion();
  const isDesktop = useViewportMatch('(min-width: 1024px)');
  const { smoothProgress } = useSmoothSectionScroll(sectionRef, ['start end', 'end start']);

  // Opposing postcard air-mail & rotating botanical seal layers
  const planeLeftX = useTransform(smoothProgress, [0, 1], [-85, 135]);
  const gearRightX = useTransform(smoothProgress, [0, 1], [85, -100]);
  const gearRotate = useTransform(smoothProgress, [0, 1], [0, -160]);
  const storyColX = useTransform(smoothProgress, [0, 0.38], [-28, 0]);
  const faqColX = useTransform(smoothProgress, [0, 0.38], [28, 0]);

  const toggleFaq = (idx) => {
    setOpenFaq((prev) => (prev === idx ? null : idx));
  };

  const currentTestimonial = schoolContent.testimonials[activeStory];

  return (
    <section
      ref={sectionRef}
      className="relative py-20 sm:py-28 bg-[#F6F1E7] border-b border-[#152C22]/12 overflow-x-clip"
    >
      {/* Opposing Air-Mail Postcard & Geometric Seal Backdrop */}
      <motion.div
        style={prefersReduced ? {} : { x: planeLeftX }}
        className="hidden lg:block absolute top-12 left-[28%] opacity-70 pointer-events-none"
      >
        <PaperPlaneGraphic className="w-16 h-12" />
      </motion.div>
      <motion.div
        style={prefersReduced ? {} : { x: gearRightX, rotate: gearRotate }}
        className="hidden lg:block absolute bottom-12 right-[6%] opacity-30 pointer-events-none"
      >
        <MontessoriGearGraphic className="w-24 h-24" />
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left 5 Cols: Editorial Parent Pull-Quote & Family Selector */}
          <motion.div
            style={prefersReduced || !isDesktop ? {} : { x: storyColX }}
            className="lg:col-span-5 space-y-6 will-change-transform"
          >
            <div className="space-y-3">
              <div className="inline-flex items-center gap-3 text-xs font-mono uppercase tracking-[0.2em] text-[#D15B3B]">
                <span>Chapter VIII</span>
                <span className="w-8 h-[1px] bg-[#D15B3B]/60" />
                <span>Parent Voices</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#152C22] tracking-tight leading-[1.1]">
                Loved by Families Across{' '}
                <span className="italic font-normal text-[#D15B3B]">Every Wing</span>
              </h2>
            </div>

            {/* Active Family Postcard */}
            <div className="rounded-[28px] bg-[#FAF7F0] border border-[#152C22]/15 p-7 sm:p-8 shadow-sm relative overflow-hidden">
              <span
                className="font-display text-7xl text-[#E89D16]/35 leading-none select-none block -mb-5"
                aria-hidden="true"
              >
                “
              </span>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStory}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="flex items-center gap-1 text-[#E89D16] mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>

                  <p className="text-base sm:text-lg font-display italic text-[#152C22] leading-relaxed mb-6">
                    “{currentTestimonial.text}”
                  </p>

                  <div className="pt-4 border-t border-[#152C22]/12 flex items-center justify-between gap-4">
                    <div>
                      <strong className="block font-display text-base font-bold text-[#152C22]">
                        {currentTestimonial.parent}
                      </strong>
                      <span className="text-xs font-mono text-[#152C22]/60">
                        {currentTestimonial.child}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#E3F0E6] text-[#1E563B] shrink-0">
                      {currentTestimonial.highlight.split('&')[0].trim()}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Story Tabs */}
            <div className="grid grid-cols-3 gap-2.5">
              {schoolContent.testimonials.map((t, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveStory(idx)}
                  className={`p-3 rounded-2xl text-left border transition-all cursor-pointer ${
                    activeStory === idx
                      ? 'bg-[#152C22] text-[#FAF7F0] border-[#152C22]'
                      : 'bg-[#FAF7F0]/70 text-[#152C22] border-[#152C22]/12 hover:bg-[#FAF7F0]'
                  }`}
                >
                  <span className="block text-[10px] font-mono opacity-60">0{idx + 1}</span>
                  <span className="block text-xs font-display font-bold truncate mt-0.5">
                    {t.parent.split('&')[0].trim()}
                  </span>
                </button>
              ))}
            </div>
          </motion.div>

          {/* Right 7 Cols: Clean Hairline Editorial FAQ Accordion */}
          <motion.div
            style={prefersReduced || !isDesktop ? {} : { x: faqColX }}
            className="lg:col-span-7 will-change-transform"
          >
            <div className="pb-6 border-b border-[#152C22]/15 mb-2">
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#2F855A] block mb-2">
                Parent Almanac · Q&A
              </span>
              <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#152C22]">
                Everything Parents Ask Before Visiting
              </h3>
            </div>

            <div className="divide-y divide-[#152C22]/15 border-b border-[#152C22]/15">
              {schoolContent.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;

                return (
                  <div key={idx} className="py-1">
                    <button
                      type="button"
                      onClick={() => toggleFaq(idx)}
                      className="w-full py-5 text-left flex items-center justify-between gap-4 font-display font-bold text-[#152C22] hover:text-[#D15B3B] transition-colors cursor-pointer"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="text-xs font-mono text-[#152C22]/40 shrink-0">
                          0{idx + 1}
                        </span>
                        <span className="text-base sm:text-lg leading-snug">{faq.question}</span>
                      </span>
                      <span
                        className={`w-8 h-8 rounded-full flex items-center justify-center border shrink-0 transition-colors ${
                          isOpen
                            ? 'bg-[#152C22] border-[#152C22] text-[#FAF7F0]'
                            : 'border-[#152C22]/20 text-[#152C22]'
                        }`}
                      >
                        {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                      </span>
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <p className="pl-9 pr-4 pb-5 text-sm text-[#152C22]/75 leading-relaxed">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
