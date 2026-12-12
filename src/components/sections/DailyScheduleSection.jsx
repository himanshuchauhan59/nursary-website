import React, { useRef, useState } from 'react';
import { motion, AnimatePresence, useTransform } from 'framer-motion';
import {
  Sun,
  Users,
  Book,
  Coffee,
  Activity,
  Grid,
  Sparkles,
  Compass,
  Cpu,
  Globe,
  Trophy,
  Heart
} from 'lucide-react';
import { schoolContent } from '../../data/schoolContent';
import {
  useSmoothSectionScroll,
  BotanicalCloudGraphic,
  PaperPlaneGraphic
} from '../animations/ParallaxLayer';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export default function DailyScheduleSection() {
  const [activeTab, setActiveTab] = useState('early');
  const [selectedSlot, setSelectedSlot] = useState(0);
  const sectionRef = useRef(null);
  const prefersReduced = usePrefersReducedMotion();
  const { smoothProgress } = useSmoothSectionScroll(sectionRef, ['start end', 'end start']);

  // Sun-path ambient parallax: morning cloud glides Left -> Right; paper plane glides Right -> Left;
  // ambient solar ray glides subtly inside the sticky Sun-Path clock card
  const morningCloudX = useTransform(smoothProgress, [0, 1], [-100, 125]);
  const afternoonPlaneX = useTransform(smoothProgress, [0, 1], [110, -135]);
  const sunRayX = useTransform(smoothProgress, [0, 1], [-55, 55]);
  const sunRayY = useTransform(smoothProgress, [0, 1], [15, -18]);

  const scheduleData =
    activeTab === 'early'
      ? schoolContent.dailySchedule.nurseryKindergarten
      : schoolContent.dailySchedule.primaryMiddle;

  const activeItem = scheduleData[selectedSlot] || scheduleData[0];

  const handleTabSwitch = (tab) => {
    setActiveTab(tab);
    setSelectedSlot(0);
  };

  const renderIcon = (iconName) => {
    const cls = 'w-4 h-4';
    switch (iconName) {
      case 'sun':
        return <Sun className={`${cls} text-[#E89D16]`} />;
      case 'users':
        return <Users className={`${cls} text-[#2F855A]`} />;
      case 'book':
        return <Book className={`${cls} text-[#1D4ED8]`} />;
      case 'coffee':
        return <Coffee className={`${cls} text-[#D15B3B]`} />;
      case 'activity':
        return <Activity className={`${cls} text-[#2F855A]`} />;
      case 'grid':
        return <Grid className={`${cls} text-[#E89D16]`} />;
      case 'compass':
        return <Compass className={`${cls} text-[#1D4ED8]`} />;
      case 'cpu':
        return <Cpu className={`${cls} text-[#152C22]`} />;
      case 'globe':
        return <Globe className={`${cls} text-[#2F855A]`} />;
      case 'trophy':
        return <Trophy className={`${cls} text-[#E89D16]`} />;
      case 'heart':
        return <Heart className={`${cls} text-[#D15B3B]`} />;
      default:
        return <Sparkles className={`${cls} text-[#E89D16]`} />;
    }
  };

  // Compute coordinates along a gentle sunlit semicircle arc for the SVG Sun-Dial
  const total = scheduleData.length;
  const getArcPoint = (idx) => {
    const t = total > 1 ? idx / (total - 1) : 0.5;
    const angle = Math.PI - t * Math.PI;
    const cx = 180;
    const cy = 175;
    const rx = 135;
    const ry = 120;
    return {
      x: cx + rx * Math.cos(angle),
      y: cy - ry * Math.sin(angle)
    };
  };

  const activePoint = getArcPoint(selectedSlot);

  return (
    <section
      id="daily-routine"
      ref={sectionRef}
      className="relative py-20 sm:py-28 bg-[#ECE4D5] border-b border-[#152C22]/12 overflow-x-clip"
    >
      {/* Opposing Morning Cloud (Left -> Right) & Paper Plane (Right -> Left) */}
      <motion.div
        style={prefersReduced ? {} : { x: morningCloudX }}
        className="hidden lg:block absolute top-14 left-[36%] opacity-80 pointer-events-none"
      >
        <BotanicalCloudGraphic className="w-32 h-16" />
      </motion.div>
      <motion.div
        style={prefersReduced ? {} : { x: afternoonPlaneX }}
        className="hidden lg:block absolute top-28 right-[8%] opacity-75 pointer-events-none"
      >
        <PaperPlaneGraphic flip className="w-16 h-12" />
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Wing Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#152C22]/15 mb-12">
          <div className="space-y-3 max-w-2xl min-w-0">
            <div className="inline-flex items-center gap-3 text-xs font-mono uppercase tracking-[0.2em] text-[#D15B3B]">
              <span>Chapter V</span>
              <span className="w-8 h-[1px] bg-[#D15B3B]/60" />
              <span>Daily Rhythm</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-[#152C22] tracking-tight leading-[1.08]">
              A Sunlit Day Inside{' '}
              <span className="italic font-normal text-[#D15B3B]">Little Oak</span>
            </h2>
          </div>

          <div className="flex flex-wrap sm:inline-flex p-1.5 rounded-2xl sm:rounded-full bg-[#FAF7F0] border border-[#152C22]/15 self-start lg:self-auto max-w-full gap-1">
            <button
              type="button"
              onClick={() => handleTabSwitch('early')}
              className={`px-3.5 sm:px-5 py-2 rounded-xl sm:rounded-full text-xs font-heading font-bold transition-all cursor-pointer ${
                activeTab === 'early'
                  ? 'bg-[#152C22] text-[#FAF7F0] shadow-sm'
                  : 'text-[#152C22]/70 hover:text-[#152C22]'
              }`}
            >
              Nursery & KG (3–6)
            </button>
            <button
              type="button"
              onClick={() => handleTabSwitch('primary')}
              className={`px-3.5 sm:px-5 py-2 rounded-xl sm:rounded-full text-xs font-heading font-bold transition-all cursor-pointer ${
                activeTab === 'primary'
                  ? 'bg-[#152C22] text-[#FAF7F0] shadow-sm'
                  : 'text-[#152C22]/70 hover:text-[#152C22]'
              }`}
            >
              Classes 1–8 (6–14)
            </button>
          </div>
        </div>

        {/* Interactive Sun-Dial (Left) + Architectural Agenda Ledger (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left 5 Cols: Interactive Sun-Path Dial with Scroll-Drifting Solar Glow */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 rounded-[28px] bg-[#FAF7F0] border border-[#152C22]/12 p-6 sm:p-8 shadow-sm relative overflow-hidden">
            <motion.div
              style={prefersReduced ? {} : { x: sunRayX, y: sunRayY }}
              className="absolute -top-12 left-1/2 -translate-x-1/2 w-48 h-48 rounded-full bg-gradient-to-b from-[#E89D16]/25 to-transparent blur-2xl pointer-events-none"
              aria-hidden="true"
            />

            <div className="relative flex items-center justify-between text-[11px] font-mono uppercase tracking-widest text-[#152C22]/55 mb-2">
              <span>Interactive Sun-Path Clock</span>
              <span>Click Any Hour Node</span>
            </div>

            <svg viewBox="0 0 360 220" className="relative w-full h-auto overflow-visible" aria-hidden="true">
              {/* Horizon line */}
              <line x1="25" y1="175" x2="335" y2="175" stroke="rgba(21,44,34,0.18)" strokeWidth="1.5" />
              <text x="25" y="204" fontSize="10" fontFamily="JetBrains Mono" fill="rgba(21,44,34,0.55)">
                MORNING ARRIVAL
              </text>
              <text
                x="335"
                y="204"
                textAnchor="end"
                fontSize="10"
                fontFamily="JetBrains Mono"
                fill="rgba(21,44,34,0.55)"
              >
                DISPERSAL
              </text>

              {/* Dashed Sun Arc */}
              <path
                d="M 45 175 A 135 120 0 0 1 315 175"
                fill="none"
                stroke="rgba(21,44,34,0.18)"
                strokeWidth="2"
                strokeDasharray="5 5"
              />

              {/* Glowing Active Sun Halo */}
              <circle
                cx={activePoint.x}
                cy={activePoint.y}
                r="22"
                fill="#E89D16"
                opacity="0.22"
                style={{ transition: 'all 0.45s cubic-bezier(0.22, 1, 0.36, 1)' }}
              />

              {/* Clickable Time Nodes */}
              {scheduleData.map((slot, idx) => {
                const pt = getArcPoint(idx);
                const isSelected = idx === selectedSlot;
                return (
                  <g
                    key={slot.time}
                    onClick={() => setSelectedSlot(idx)}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isSelected ? 12 : 7}
                      fill={isSelected ? '#E89D16' : '#FAF7F0'}
                      stroke={isSelected ? '#152C22' : '#D15B3B'}
                      strokeWidth={isSelected ? 3 : 2}
                      style={{ transition: 'all 0.3s ease' }}
                    />
                  </g>
                );
              })}
            </svg>

            {/* Selected Hour Spotlight */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeTab}-${selectedSlot}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="relative mt-4 pt-5 border-t border-[#152C22]/12"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#D15B3B]">
                    {renderIcon(activeItem.icon)}
                    <span>{activeItem.time}</span>
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-[#ECE4D5] text-[#152C22]">
                    {activeItem.phase}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-display font-bold text-[#152C22]">
                  {activeItem.title}
                </h3>
                <p className="text-sm text-[#152C22]/75 mt-2 leading-relaxed">
                  {activeItem.desc}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right 7 Cols: Crisp Editorial Timetable Rows */}
          <div className="lg:col-span-7 divide-y divide-[#152C22]/12 border-t border-b border-[#152C22]/12">
            {scheduleData.map((item, idx) => {
              const isSelected = idx === selectedSlot;
              return (
                <button
                  key={`${activeTab}-${idx}`}
                  type="button"
                  onClick={() => setSelectedSlot(idx)}
                  className={`w-full text-left py-4 sm:py-5 px-4 sm:px-5 transition-all cursor-pointer flex items-start gap-4 sm:gap-6 ${
                    isSelected
                      ? 'bg-[#FAF7F0] rounded-2xl shadow-sm my-1 border border-[#152C22]/10'
                      : 'hover:bg-[#FAF7F0]/50'
                  }`}
                >
                  <div className="shrink-0 w-20 sm:w-24 pt-0.5">
                    <span className="block font-mono text-xs sm:text-sm font-bold text-[#152C22]">
                      {item.time}
                    </span>
                    <span className="block text-[10px] font-mono uppercase tracking-wider text-[#D15B3B] mt-0.5">
                      {item.phase}
                    </span>
                  </div>

                  <div className="w-8 h-8 rounded-full bg-[#FAF7F0] border border-[#152C22]/15 flex items-center justify-center shrink-0 mt-0.5">
                    {renderIcon(item.icon)}
                  </div>

                  <div className="flex-1 min-w-0">
                    <h4 className="font-display text-base sm:text-lg font-bold text-[#152C22]">
                      {item.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#152C22]/70 mt-1 leading-relaxed">
                      {item.desc}
                    </p>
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
