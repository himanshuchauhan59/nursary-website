import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

/**
 * Custom smooth spring-damped scroll progress hook for silky 60fps physical inertia.
 */
export function useSmoothSectionScroll(targetRef, offset = ['start end', 'end start']) {
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 26,
    mass: 0.45
  });

  return { scrollYProgress, smoothProgress };
}

/**
 * Responsive viewport matcher so content-column horizontal convergence glides
 * dramatically on tablet/desktop without clipping vertically stacked mobile cards.
 */
export function useViewportMatch(query = '(min-width: 768px)') {
  const [matches, setMatches] = useState(true);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const media = window.matchMedia(query);
    setMatches(media.matches);
    const onChange = (e) => setMatches(e.matches);
    if (media.addEventListener) {
      media.addEventListener('change', onChange);
      return () => media.removeEventListener('change', onChange);
    }
    media.addListener(onChange);
    return () => media.removeListener(onChange);
  }, [query]);

  return matches;
}

/**
 * GPU-composited multi-axis parallax wrapper respecting prefers-reduced-motion.
 */
export function ParallaxTransform({
  progress,
  xRange = [0, 0],
  yRange = [0, 0],
  rotateRange = [0, 0],
  scaleRange = [1, 1],
  opacityRange,
  className = '',
  children
}) {
  const prefersReduced = usePrefersReducedMotion();

  const x = useTransform(progress, [0, 1], xRange);
  const y = useTransform(progress, [0, 1], yRange);
  const rotate = useTransform(progress, [0, 1], rotateRange);
  const scale = useTransform(progress, [0, 1], scaleRange);
  const opacity = useTransform(
    progress,
    opacityRange ? [0, 0.2, 0.8, 1] : [0, 1],
    opacityRange || [1, 1]
  );

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      style={{
        x,
        y,
        rotate,
        scale,
        ...(opacityRange ? { opacity } : {})
      }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Floating global scroll-compass indicator anchored neatly on desktop viewports.
 */
export function ScrollCompass() {
  const prefersReduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  const rotate = useTransform(smooth, [0, 1], [0, 360]);
  const scaleX = smooth;

  if (prefersReduced) return null;

  return (
    <>
      {/* Top hairline botanical progress bar */}
      <motion.div
        style={{ scaleX, transformOrigin: '0% 50%' }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#E89D16] via-[#D15B3B] to-[#2F855A] z-50 pointer-events-none"
        aria-hidden="true"
      />

      {/* Floating Sun-Leaf Compass Pill (bottom-right desktop) */}
      <div
        className="hidden xl:flex fixed bottom-6 right-6 z-40 items-center gap-2.5 px-3 py-2 rounded-full bg-[#152C22]/90 backdrop-blur-md border border-white/15 text-[#FAF7F0] shadow-xl pointer-events-none"
        aria-hidden="true"
      >
        <motion.svg
          style={{ rotate }}
          viewBox="0 0 32 32"
          className="w-6 h-6"
          fill="none"
        >
          <circle cx="16" cy="16" r="13" stroke="rgba(232,157,22,0.35)" strokeWidth="1.5" strokeDasharray="3 3" />
          <path
            d="M16 5C12.5 8.5 10.5 12 10.5 16C10.5 19.5 13 22 16 22C19 22 21.5 19.5 21.5 16C21.5 12 19.5 8.5 16 5Z"
            fill="#E89D16"
          />
          <circle cx="16" cy="24.5" r="1.5" fill="#D15B3B" />
        </motion.svg>
        <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#FAF7F0]/80 pr-1">
          Almanac Scroll
        </span>
      </div>
    </>
  );
}

/**
 * Bespoke Layered Storybook SVG Graphics for Multi-Plane Parallax
 */
export function PaperPlaneGraphic({ flip = false, className = 'w-20 h-14' }) {
  return (
    <svg
      viewBox="0 0 120 75"
      fill="none"
      className={`${className} ${flip ? '-scale-x-100' : ''}`}
      aria-hidden="true"
    >
      <path d="M6 42L112 10L78 66L54 46L112 10" fill="#FAF7F0" stroke="#152C22" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M54 46L60 66L78 66" fill="#ECE4D5" stroke="#152C22" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M12 52C26 58 40 62 56 58" stroke="#D15B3B" strokeWidth="2" strokeDasharray="5 5" strokeLinecap="round" />
    </svg>
  );
}

export function OakBranchGraphic({ flip = false, className = 'w-44 h-36' }) {
  return (
    <svg
      viewBox="0 0 220 160"
      fill="none"
      className={`${className} ${flip ? '-scale-x-100' : ''}`}
      aria-hidden="true"
    >
      <path d="M8 135C52 104 98 78 168 48" stroke="#1E3E30" strokeWidth="6" strokeLinecap="round" />
      <path d="M72 95C78 62 96 42 122 36C116 64 102 86 72 95Z" fill="#2F855A" stroke="#152C22" strokeWidth="2" />
      <path d="M118 71C134 44 162 28 192 28C180 56 152 72 118 71Z" fill="#E89D16" stroke="#152C22" strokeWidth="2" />
      <path d="M138 64C160 72 184 86 198 110C168 108 148 92 138 64Z" fill="#2F855A" stroke="#152C22" strokeWidth="2" />
      {/* Acorn */}
      <ellipse cx="98" cy="108" rx="11" ry="14" fill="#D15B3B" stroke="#152C22" strokeWidth="2" />
      <path d="M85 100C85 91 111 91 111 100Z" fill="#152C22" />
    </svg>
  );
}

export function BotanicalCloudGraphic({ className = 'w-40 h-20' }) {
  return (
    <svg viewBox="0 0 180 86" fill="none" className={className} aria-hidden="true">
      <path
        d="M28 68H146C160 68 170 57 170 44C170 32 160 22 147 22C142 9 128 4 114 8C103 2 85 2 74 12C60 8 44 16 40 30C24 31 14 42 14 55C14 63 20 68 28 68Z"
        fill="#FAF7F0"
        stroke="rgba(21,44,34,0.16)"
        strokeWidth="2"
      />
    </svg>
  );
}

export function MontessoriGearGraphic({ className = 'w-28 h-28' }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      <circle cx="60" cy="60" r="34" fill="#FAF0D7" stroke="#E89D16" strokeWidth="4" />
      <circle cx="60" cy="60" r="14" fill="#152C22" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <rect
          key={deg}
          x="54"
          y="12"
          width="12"
          height="16"
          rx="3"
          fill="#E89D16"
          transform={`rotate(${deg} 60 60)`}
        />
      ))}
    </svg>
  );
}

export function HotAirBalloonGraphic({ className = 'w-20 h-24' }) {
  return (
    <svg viewBox="0 0 100 130" fill="none" className={className} aria-hidden="true">
      <path
        d="M50 10C26 10 14 30 14 50C14 70 30 85 40 96H60C70 85 86 70 86 50C86 30 74 10 50 10Z"
        fill="#D15B3B"
        stroke="#152C22"
        strokeWidth="2.5"
      />
      <path
        d="M50 10C37 16 32 34 34 54C36 72 42 86 46 96H54C58 86 64 72 66 54C68 34 63 16 50 10Z"
        fill="#E89D16"
        stroke="#152C22"
        strokeWidth="2"
      />
      <line x1="42" y1="96" x2="43" y2="108" stroke="#152C22" strokeWidth="2" />
      <line x1="58" y1="96" x2="57" y2="108" stroke="#152C22" strokeWidth="2" />
      <rect x="39" y="108" width="22" height="14" rx="3" fill="#FAF0D7" stroke="#152C22" strokeWidth="2.5" />
    </svg>
  );
}

export function SwallowBirdGraphic({ flip = false, className = 'w-16 h-12' }) {
  return (
    <svg
      viewBox="0 0 90 60"
      fill="none"
      className={`${className} ${flip ? '-scale-x-100' : ''}`}
      aria-hidden="true"
    >
      <path
        d="M10 38C24 34 36 24 44 12C48 24 58 30 78 24C64 34 54 42 42 46C30 44 20 42 10 38Z"
        fill="#2F855A"
        stroke="#152C22"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M22 36L6 24L16 39" fill="#E89D16" stroke="#152C22" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

export function BotanicalHillRidgeGraphic({ flip = false, fill = '#DFD5C3', className = 'w-[420px] h-28' }) {
  return (
    <svg
      viewBox="0 0 420 110"
      fill="none"
      className={`${className} ${flip ? '-scale-x-100' : ''}`}
      aria-hidden="true"
    >
      <path
        d="M0 110C48 54 115 24 196 36C274 48 338 14 420 56V110H0Z"
        fill={fill}
      />
      <circle cx="96" cy="56" r="14" fill="#2F855A" fillOpacity="0.22" />
      <circle cx="116" cy="64" r="10" fill="#E89D16" fillOpacity="0.25" />
    </svg>
  );
}

export function TangramBlockGraphic({ variant = 'triangle', className = 'w-20 h-20' }) {
  if (variant === 'arch') {
    return (
      <svg viewBox="0 0 100 100" fill="none" className={className} aria-hidden="true">
        <path
          d="M14 84V48C14 27 30 12 50 12C70 12 86 27 86 48V84H64V50C64 42 58 36 50 36C42 36 36 42 36 50V84H14Z"
          fill="#E89D16"
          fillOpacity="0.22"
          stroke="#E89D16"
          strokeOpacity="0.45"
          strokeWidth="2.5"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 100 100" fill="none" className={className} aria-hidden="true">
      <polygon
        points="16,84 52,14 88,84"
        fill="#D15B3B"
        fillOpacity="0.16"
        stroke="#D15B3B"
        strokeOpacity="0.4"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <circle cx="52" cy="58" r="10" fill="#152C22" fillOpacity="0.18" />
    </svg>
  );
}
