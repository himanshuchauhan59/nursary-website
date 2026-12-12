import React, { useRef } from 'react';
import { motion, useTransform } from 'framer-motion';
import { useSmoothSectionScroll, HotAirBalloonGraphic, SwallowBirdGraphic } from '../animations/ParallaxLayer';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

const LANE_ONE_ITEMS = [
  { label: 'Sensory Sand & Clay', tag: 'NURSERY', bg: 'bg-[#FAF0D7]', text: 'text-[#152C22]' },
  { label: 'Jolly Phonics Circles', tag: 'LITERACY', bg: 'bg-[#E3F0E6]', text: 'text-[#152C22]' },
  { label: 'Birchwood Geometry', tag: 'MONTESSORI', bg: 'bg-[#E1EFF7]', text: 'text-[#152C22]' },
  { label: 'Morning Oak Walks', tag: 'BOTANICAL', bg: 'bg-[#F7E6DF]', text: 'text-[#152C22]' },
  { label: 'Seedling Observation', tag: 'NATURE LAB', bg: 'bg-[#FAF0D7]', text: 'text-[#152C22]' },
  { label: 'Junior Robotics Studio', tag: 'STEM LAB', bg: 'bg-[#E3F0E6]', text: 'text-[#152C22]' }
];

const LANE_TWO_CARDS = [
  {
    title: 'Sunlit Timber Pavilions',
    subtitle: 'Natural circadian daylight across every room',
    img: '/images/hero-oak-sanctuary.jpg',
    imgPos: 'object-center',
    badge: '4.0 ACRES'
  },
  {
    title: 'Montessori & STEM Atelier',
    subtitle: 'Wooden gears, magnifying lenses & living jars',
    img: '/images/atelier-discovery.jpg',
    imgPos: 'object-center',
    badge: 'AGES 3–14'
  },
  {
    title: 'Wonder Treehouse Loft',
    subtitle: '12,000+ picture books & wildflower meadow',
    img: '/images/treehouse-wonder.jpg',
    imgPos: 'object-center',
    badge: '1:12 RATIO'
  },
  {
    title: 'Organic Discovery Gardens',
    subtitle: 'Raised herb beds tended daily by young hands',
    img: '/images/hero-oak-sanctuary.jpg',
    imgPos: 'object-bottom',
    badge: 'ECO CAMPUS'
  },
  {
    title: 'Birchwood Phonics Alcove',
    subtitle: 'Tactile letter blocks & sunlit story circles',
    img: '/images/atelier-discovery.jpg',
    imgPos: 'object-top',
    badge: 'LKG · UKG'
  }
];

export default function ParallaxStoryBand() {
  const sectionRef = useRef(null);
  const prefersReduced = usePrefersReducedMotion();
  const { smoothProgress } = useSmoothSectionScroll(sectionRef, ['start end', 'end start']);

  // Track tracks have generous negative initial bleed margins (-ml-[320px]) so both left & right edges stay filled throughout travel
  // Lane 1 glides LEFT -> RIGHT
  const lane1X = useTransform(smoothProgress, [0, 1], [-220, 200]);
  // Lane 2 glides RIGHT -> LEFT
  const lane2X = useTransform(smoothProgress, [0, 1], [220, -240]);
  // Lane 3 glides LEFT -> RIGHT
  const lane3X = useTransform(smoothProgress, [0, 1], [-200, 180]);

  // Foreground botanical & storybook graphics gliding at distinct speeds in opposite directions
  const leafLeftX = useTransform(smoothProgress, [0, 1], [-50, 190]);
  const leafLeftRotate = useTransform(smoothProgress, [0, 1], [-20, 25]);
  const leafRightX = useTransform(smoothProgress, [0, 1], [70, -195]);
  const leafRightRotate = useTransform(smoothProgress, [0, 1], [18, -26]);
  const birdX = useTransform(smoothProgress, [0, 1], [110, -180]);
  const birdY = useTransform(smoothProgress, [0, 1], [24, -44]);
  const balloonX = useTransform(smoothProgress, [0, 1], [-60, 130]);
  const balloonY = useTransform(smoothProgress, [0, 1], [40, -60]);
  const sunY = useTransform(smoothProgress, [0, 1], [75, -75]);
  const gearRotate = useTransform(smoothProgress, [0, 1], [0, 240]);

  return (
    <section
      ref={sectionRef}
      aria-label="Multi-layer campus parallax gallery"
      className="relative py-20 sm:py-28 bg-[#12251D] text-[#FAF7F0] overflow-hidden border-y border-white/10"
    >
      {/* Background Layer 0: Subtle Botanical Grid & Rising Golden Sun Orb */}
      <div className="absolute inset-0 forest-grain pointer-events-none" />
      <motion.div
        style={prefersReduced ? {} : { y: sunY }}
        className="absolute top-12 left-1/2 -translate-x-1/2 w-[360px] h-[360px] sm:w-[560px] sm:h-[560px] rounded-full bg-gradient-to-b from-[#E89D16]/22 via-[#D15B3B]/10 to-transparent blur-3xl pointer-events-none"
      />

      {/* Background Layer 1: Rotating Geometric Compass Rings */}
      <motion.svg
        style={prefersReduced ? {} : { rotate: gearRotate }}
        viewBox="0 0 240 240"
        className="absolute -top-16 -right-16 w-64 h-64 sm:w-80 sm:h-80 opacity-15 pointer-events-none"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="120" cy="120" r="108" stroke="#E89D16" strokeWidth="1.5" strokeDasharray="8 8" />
        <circle cx="120" cy="120" r="78" stroke="#FAF7F0" strokeWidth="1" strokeDasharray="4 6" />
        <path d="M120 12V228M12 120H228" stroke="#E89D16" strokeWidth="1" />
      </motion.svg>

      {/* Midground Floating Storybook Accent Graphics */}
      <motion.div
        style={prefersReduced ? {} : { x: balloonX, y: balloonY }}
        className="hidden md:block absolute top-14 left-[56%] z-10 pointer-events-none opacity-85 drop-shadow-md"
      >
        <HotAirBalloonGraphic className="w-12 h-16" />
      </motion.div>

      <motion.div
        style={prefersReduced ? {} : { x: birdX, y: birdY }}
        className="hidden md:block absolute top-14 right-[28%] z-20 pointer-events-none opacity-90 drop-shadow-md"
      >
        <SwallowBirdGraphic flip className="w-14 h-10" />
      </motion.div>

      {/* Section Intro */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2.5 max-w-2xl">
          <div className="inline-flex items-center gap-3 text-xs font-mono uppercase tracking-[0.2em] text-[#E89D16]">
            <span>Living Panorama</span>
            <span className="w-8 h-[1px] bg-[#E89D16]/60" />
            <span>Scroll-Driven Layers</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-bold tracking-tight leading-[1.06]">
            Layers of Wonder Moving in{' '}
            <span className="italic font-normal text-[#E89D16]">Every Direction</span>
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-[#FAF7F0]/70 max-w-sm leading-relaxed font-sans">
          Scroll smoothly to glide through our sensory ateliers, treehouse libraries, and garden trails—each layer shifting at its own natural rhythm.
        </p>
      </div>

      {/* Track A: Left -> Right Opposing Typographic & Badge Ribbon (with -ml bleed so edge never gaps) */}
      <div className="relative z-10 mb-8 overflow-visible">
        <motion.div
          style={prefersReduced ? {} : { x: lane1X }}
          className="-ml-[280px] flex items-center gap-4 sm:gap-6 whitespace-nowrap px-4 will-change-transform"
        >
          {[...LANE_ONE_ITEMS, ...LANE_ONE_ITEMS, ...LANE_ONE_ITEMS].map((item, idx) => (
            <div
              key={idx}
              className={`inline-flex items-center gap-3 px-5 py-3 rounded-full border border-white/15 shadow-lg ${item.bg} ${item.text}`}
            >
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-[#152C22] text-[#E89D16]">
                {item.tag}
              </span>
              <span className="font-display font-bold text-base sm:text-lg">{item.label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Track B: Right -> Left Framed Illustrated Gallery Spread (with -ml bleed so edge never gaps) */}
      <div className="relative z-10 mb-8 overflow-visible">
        <motion.div
          style={prefersReduced ? {} : { x: lane2X }}
          className="-ml-[280px] sm:-ml-[360px] flex items-stretch gap-5 sm:gap-7 px-4 will-change-transform"
        >
          {[...LANE_TWO_CARDS, ...LANE_TWO_CARDS].map((card, idx) => (
            <div
              key={idx}
              className="shrink-0 w-[265px] sm:w-[340px] rounded-[26px] bg-[#1C382C] border border-white/15 overflow-hidden shadow-2xl group"
            >
              <div className="relative h-44 sm:h-52 overflow-hidden">
                <img
                  src={card.img}
                  alt={card.title}
                  className={`w-full h-full object-cover ${card.imgPos} transition-transform duration-700 group-hover:scale-105`}
                />
                <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#152C22]/90 text-[#E89D16] text-[10px] font-mono font-bold tracking-wider border border-white/15">
                  {card.badge}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#FAF7F0]">
                  {card.title}
                </h3>
                <p className="text-xs text-[#FAF7F0]/70 mt-1 leading-relaxed">{card.subtitle}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Track C: Left -> Right Monumental Counter-Scrolling Watermark Script */}
      <div className="relative z-10 pt-4 overflow-visible">
        <motion.div
          style={prefersReduced ? {} : { x: lane3X }}
          className="-ml-[260px] flex items-center gap-10 whitespace-nowrap select-none will-change-transform"
        >
          <span className="font-display italic text-4xl sm:text-6xl font-bold text-[#FAF7F0]/15">
            Learn · Play · Grow · Flourish
          </span>
          <span className="w-3 h-3 rounded-full bg-[#E89D16]/60 shrink-0" />
          <span className="font-display text-4xl sm:text-6xl font-bold text-[#E89D16]/25">
            Nursery to Class 8
          </span>
          <span className="w-3 h-3 rounded-full bg-[#D15B3B]/60 shrink-0" />
          <span className="font-display italic text-4xl sm:text-6xl font-bold text-[#FAF7F0]/15">
            Montessori · STEM · Forest Trails
          </span>
          <span className="w-3 h-3 rounded-full bg-[#2F855A]/60 shrink-0" />
          <span className="font-display text-4xl sm:text-6xl font-bold text-[#FAF7F0]/15">
            1:12 Nursery Intimacy
          </span>
        </motion.div>
      </div>

      {/* Foreground Layer 3: Fast-Moving Paper-Cut Botanical Leaf Silhouettes */}
      <motion.svg
        style={prefersReduced ? {} : { x: leafLeftX, rotate: leafLeftRotate }}
        viewBox="0 0 120 120"
        className="hidden sm:block absolute bottom-6 left-6 w-24 h-24 z-20 pointer-events-none opacity-85 drop-shadow-xl"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M22 96C18 52 46 20 96 18C94 68 64 98 22 96Z"
          fill="#2F855A"
          stroke="#FAF7F0"
          strokeWidth="2.5"
        />
        <path d="M22 96C48 70 70 46 96 18" stroke="#FAF7F0" strokeWidth="2" strokeLinecap="round" />
      </motion.svg>

      <motion.svg
        style={prefersReduced ? {} : { x: leafRightX, rotate: leafRightRotate }}
        viewBox="0 0 120 120"
        className="hidden sm:block absolute top-10 right-10 w-20 h-20 z-20 pointer-events-none opacity-90 drop-shadow-xl"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M60 12L73 42L106 46L81 68L88 100L60 83L32 100L39 68L14 46L47 42Z"
          fill="#D15B3B"
          stroke="#FAF7F0"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      </motion.svg>
    </section>
  );
}
