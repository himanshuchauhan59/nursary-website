import React, { useRef, useState } from 'react';
import { motion, useTransform } from 'framer-motion';
import { Phone, MessageCircle, Calendar, CheckCircle2, Clock, ArrowRight } from 'lucide-react';
import { schoolContent } from '../../data/schoolContent';
import Button from '../ui/Button';
import {
  useSmoothSectionScroll,
  OakBranchGraphic,
  HotAirBalloonGraphic
} from '../animations/ParallaxLayer';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export default function AdmissionCtaSection({ onOpenAdmission }) {
  const [childAge, setChildAge] = useState('');
  const [eligibilityResult, setEligibilityResult] = useState(null);
  const sectionRef = useRef(null);
  const prefersReduced = usePrefersReducedMotion();
  const { smoothProgress } = useSmoothSectionScroll(sectionRef, ['start end', 'end start']);

  // Peeling sanctuary canopy & lifting hot-air balloon beacon inside the Admissions card
  const canopyLeftX = useTransform(smoothProgress, [0, 0.7], [15, -95]);
  const canopyRightX = useTransform(smoothProgress, [0, 0.7], [-15, 95]);
  const balloonY = useTransform(smoothProgress, [0, 1], [45, -55]);
  const balloonX = useTransform(smoothProgress, [0, 1], [30, -60]);

  const checkEligibility = (e) => {
    e.preventDefault();
    const age = parseFloat(childAge);
    if (isNaN(age) || age < 2.5 || age > 15) {
      setEligibilityResult({
        grade: 'Please enter an age between 3 and 14 years.',
        suggestedGrade: 'Nursery (Age 3+)',
        status: 'invalid'
      });
      return;
    }

    if (age >= 2.8 && age < 4.0) {
      setEligibilityResult({
        grade: 'Nursery (Ages 3–4)',
        suggestedGrade: 'Nursery (Age 3+)',
        status: 'eligible',
        details: 'Morning sensory playway & day-care options open for 2026–27.'
      });
    } else if (age >= 4.0 && age < 5.0) {
      setEligibilityResult({
        grade: 'Junior Kindergarten / LKG (Ages 4–5)',
        suggestedGrade: 'LKG / Lower Kindergarten (Age 4+)',
        status: 'eligible',
        details: 'Phonics reading circles, concrete numeracy & nature inquiry.'
      });
    } else if (age >= 5.0 && age < 6.0) {
      setEligibilityResult({
        grade: 'Senior Kindergarten / UKG (Ages 5–6)',
        suggestedGrade: 'UKG / Upper Kindergarten (Age 5+)',
        status: 'eligible',
        details: 'Foundational fluency, junior STEM makerspace & bilingual expression.'
      });
    } else if (age >= 6.0 && age <= 11.0) {
      const classNum = Math.min(5, Math.max(1, Math.floor(age - 5)));
      setEligibilityResult({
        grade: `Primary Wing — Class ${classNum}`,
        suggestedGrade: `Class ${classNum}${classNum === 1 ? ' (Age 6+)' : ''}`,
        status: 'eligible',
        details: 'Experiential science labs, Scratch coding & daily sports coaching.'
      });
    } else {
      const classNum = Math.min(8, Math.max(6, Math.floor(age - 5)));
      setEligibilityResult({
        grade: `Middle School — Class ${classNum}`,
        suggestedGrade: `Class ${classNum}`,
        status: 'eligible',
        details: 'Python robotics, debate, Model UN & Olympiad mentorship.'
      });
    }
  };

  return (
    <section id="admissions" ref={sectionRef} className="py-20 sm:py-28 bg-[#ECE4D5] overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#152C22] rounded-[32px] p-8 sm:p-14 border border-[#152C22] shadow-2xl text-[#FAF7F0] relative overflow-hidden">
          <div className="absolute inset-0 forest-grain pointer-events-none" />

          {/* Opposing Canopy Corners & Floating Storybook Hot-Air Balloon */}
          <motion.div
            style={prefersReduced ? {} : { x: canopyLeftX }}
            className="hidden md:block absolute -top-4 -left-6 opacity-35 pointer-events-none"
          >
            <OakBranchGraphic className="w-44 h-32" />
          </motion.div>
          <motion.div
            style={prefersReduced ? {} : { x: canopyRightX }}
            className="hidden md:block absolute -bottom-4 -right-6 opacity-35 pointer-events-none"
          >
            <OakBranchGraphic flip className="w-44 h-32" />
          </motion.div>
          <motion.div
            style={prefersReduced ? {} : { x: balloonX, y: balloonY }}
            className="hidden lg:block absolute top-8 right-[42%] opacity-65 pointer-events-none"
          >
            <HotAirBalloonGraphic className="w-12 h-16" />
          </motion.div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left 7 Cols: Admissions Invitation */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-3 text-xs font-mono uppercase tracking-[0.2em] text-[#E89D16]">
                <span>Admissions Desk · 2026–27</span>
                <span className="w-8 h-[1px] bg-[#E89D16]/60" />
                <span>Limited Cohort Seats</span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-display font-bold text-[#FAF7F0] tracking-tight leading-[1.08]">
                Begin Your Child’s Chapter at{' '}
                <span className="italic font-normal text-[#E89D16]">Little Oak</span>
              </h2>

              <p className="text-sm sm:text-base text-[#F6F1E7]/78 leading-relaxed max-w-2xl">
                We cap classrooms at 1:12 in Nursery and 1:22 in upper wings so every learner is known by name, curiosity, and pace. Admissions are reviewed warmly on a rolling basis.
              </p>

              <div className="space-y-3 pt-1 border-t border-white/15">
                <div className="flex items-center gap-3 text-xs sm:text-sm text-[#F6F1E7]/88 pt-3">
                  <CheckCircle2 className="w-4 h-4 text-[#E89D16] shrink-0" />
                  <span>Gentle, pressure-free play interaction instead of formal child interviews.</span>
                </div>
                <div className="flex items-center gap-3 text-xs sm:text-sm text-[#F6F1E7]/88">
                  <CheckCircle2 className="w-4 h-4 text-[#E89D16] shrink-0" />
                  <span>Transparent annual fee ledger with zero surprise mid-term charges.</span>
                </div>
                <div className="flex items-center gap-3 text-xs sm:text-sm text-[#F6F1E7]/88">
                  <CheckCircle2 className="w-4 h-4 text-[#E89D16] shrink-0" />
                  <span>Doorstep GPS-monitored transport across all primary city corridors.</span>
                </div>
              </div>

              <div className="pt-3 flex flex-col sm:flex-row gap-3.5">
                <Button
                  variant="primary"
                  size="lg"
                  bounce
                  onClick={() => onOpenAdmission()}
                >
                  Submit Online Enquiry
                </Button>
                <a
                  href={schoolContent.brand.contact.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-[#FAF7F0] font-heading font-semibold text-sm transition-all"
                >
                  <MessageCircle className="w-4 h-4 text-[#E89D16]" />
                  <span>Message Admissions Desk</span>
                </a>
              </div>
            </div>

            {/* Right 5 Cols: Admissions Pass / Instant Age Checker */}
            <div className="lg:col-span-5 bg-[#FAF7F0] text-[#152C22] rounded-[26px] p-6 sm:p-8 shadow-xl">
              <div className="flex items-center justify-between pb-4 border-b border-[#152C22]/12 mb-5">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#D15B3B]">
                  <Calendar className="w-4 h-4" />
                  <span>Eligibility Check</span>
                </div>
                <span className="text-[10px] font-mono text-[#152C22]/50">PASS // 2026–27</span>
              </div>

              <h3 className="text-2xl font-display font-bold text-[#152C22] mb-1.5">
                Which Wing Fits Your Child?
              </h3>
              <p className="text-xs text-[#152C22]/70 mb-5 leading-relaxed">
                Enter your child’s current age (e.g. 3.5, 5, or 9) for instant placement guidance.
              </p>

              <form onSubmit={checkEligibility} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-[#152C22]/65 mb-1.5">
                    Child’s Age (Years)
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      step="0.5"
                      min="2.5"
                      max="15"
                      value={childAge}
                      onChange={(e) => setChildAge(e.target.value)}
                      placeholder="e.g. 4.5"
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#152C22]/20 text-[#152C22] text-sm font-mono font-semibold focus:outline-none focus:ring-2 focus:ring-[#E89D16]"
                    />
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-xl bg-[#152C22] hover:bg-[#1E3E30] text-[#FAF7F0] text-xs font-heading font-bold transition-colors shrink-0 cursor-pointer"
                    >
                      Check
                    </button>
                  </div>
                </div>

                {eligibilityResult && (
                  <div className="p-4 rounded-2xl bg-[#ECE4D5] border border-[#152C22]/12 text-xs">
                    <strong className="block text-[#152C22] text-sm font-display mb-1">
                      {eligibilityResult.grade}
                    </strong>
                    {eligibilityResult.details && (
                      <span className="text-[#152C22]/75 block mb-3 leading-relaxed">
                        {eligibilityResult.details}
                      </span>
                    )}
                    {eligibilityResult.status === 'eligible' && (
                      <button
                        type="button"
                        onClick={() => onOpenAdmission(eligibilityResult.suggestedGrade)}
                        className="inline-flex items-center gap-1.5 text-xs font-heading font-bold text-white bg-[#D15B3B] hover:bg-[#BE4D2F] px-3.5 py-2 rounded-full transition-colors cursor-pointer"
                      >
                        <span>Apply for This Wing</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                )}
              </form>

              <div className="mt-6 pt-4 border-t border-[#152C22]/12 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#152C22]/65">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#D15B3B]" />
                  <span>Tours: Mon–Sat 9am–3pm</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-[#2F855A]" />
                  <span>{schoolContent.brand.contact.phone}</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
