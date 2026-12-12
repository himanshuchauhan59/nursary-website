import React, { useEffect, useRef } from 'react';
import { createDrawable, animate } from 'animejs';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

/**
 * Self-drawing SVG Icon component powered by Anime.js v4's `createDrawable`.
 * Renders custom geometric SVG path lines and animates their drawing stroke.
 */
export default function DrawSVGIcon({
  name = 'monitor',
  size = 48,
  strokeColor = '#F59E0B',
  strokeWidth = 2,
  trigger = true,
  delay = 0,
  duration = 1600,
  className = ''
}) {
  const svgRef = useRef(null);
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    if (!svgRef.current || !trigger || prefersReduced) return;

    let anim = null;
    try {
      const paths = svgRef.current.querySelectorAll('path, circle, rect, line');
      if (paths.length > 0) {
        // Anime.js v4 createDrawable
        const drawables = createDrawable(paths, 0, 0);
        anim = animate(drawables, {
          draw: ['0 0', '0 1'],
          duration: duration,
          delay: delay,
          ease: 'outQuart'
        });
      }
    } catch (e) {
      // Fallback path length animation
      const paths = svgRef.current.querySelectorAll('path, line');
      paths.forEach((p) => {
        const length = p.getTotalLength ? p.getTotalLength() : 100;
        p.style.strokeDasharray = `${length}`;
        p.style.strokeDashoffset = `${length}`;
        p.style.transition = `stroke-dashoffset ${duration}ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`;
        requestAnimationFrame(() => {
          p.style.strokeDashoffset = '0';
        });
      });
    }

    return () => {
      if (anim && typeof anim.cancel === 'function') {
        anim.cancel();
      }
    };
  }, [trigger, delay, duration, prefersReduced, name]);

  // Comprehensive custom SVG path definitions
  const renderPaths = () => {
    switch (name) {
      case 'monitor': // Smart Classrooms
        return (
          <>
            <rect x="4" y="6" width="40" height="26" rx="4" fill="none" stroke={strokeColor} strokeWidth={strokeWidth} />
            <line x1="16" y1="38" x2="32" y2="38" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" />
            <line x1="24" y1="32" x2="24" y2="38" stroke={strokeColor} strokeWidth={strokeWidth} />
            <path d="M12 18 L18 24 L36 12" fill="none" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="38" cy="10" r="1.5" fill={strokeColor} />
          </>
        );

      case 'bus': // Safe Transport
        return (
          <>
            <path d="M8 32 L8 14 C8 10 12 8 24 8 C36 8 40 10 40 14 L40 32" fill="none" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" />
            <line x1="8" y1="32" x2="40" y2="32" stroke={strokeColor} strokeWidth={strokeWidth} />
            <line x1="8" y1="20" x2="40" y2="20" stroke={strokeColor} strokeWidth={strokeWidth} />
            <line x1="24" y1="8" x2="24" y2="20" stroke={strokeColor} strokeWidth={strokeWidth} />
            <circle cx="15" cy="35" r="4" fill="none" stroke={strokeColor} strokeWidth={strokeWidth} />
            <circle cx="33" cy="35" r="4" fill="none" stroke={strokeColor} strokeWidth={strokeWidth} />
            <path d="M4 22 L8 22" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" />
            <path d="M40 22 L44 22" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" />
          </>
        );

      case 'shield': // 360 CCTV & Security
        return (
          <>
            <path d="M24 4 L40 10 L40 22 C40 32 24 42 24 42 C24 42 8 32 8 22 L8 10 Z" fill="none" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinejoin="round" />
            <path d="M16 23 L22 29 L32 17" fill="none" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
          </>
        );

      case 'utensils': // Chef Organic Meals
        return (
          <>
            <path d="M12 6 L12 20 C12 24 16 26 20 26 L20 42" fill="none" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" />
            <path d="M16 6 L16 18" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" />
            <path d="M8 6 L8 18" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" />
            <path d="M36 6 C36 16 32 20 28 22 L28 42" fill="none" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" />
            <path d="M28 6 C32 6 36 10 36 14" fill="none" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" />
          </>
        );

      case 'award': // Qualified Faculty
        return (
          <>
            <polygon points="24,4 42,14 24,24 6,14" fill="none" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinejoin="round" />
            <path d="M12 18 L12 30 C12 36 36 36 36 30 L36 18" fill="none" stroke={strokeColor} strokeWidth={strokeWidth} />
            <line x1="42" y1="14" x2="42" y2="34" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" />
            <circle cx="42" cy="36" r="2" fill={strokeColor} />
          </>
        );

      case 'trophy': // Sports & Arts
        return (
          <>
            <path d="M14 8 L34 8 L34 22 C34 28 29 32 24 32 C19 32 14 28 14 22 Z" fill="none" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinejoin="round" />
            <path d="M14 12 L8 12 C6 12 5 14 5 16 C5 21 9 24 14 24" fill="none" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" />
            <path d="M34 12 L40 12 C42 12 43 14 43 16 C43 21 39 24 34 24" fill="none" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" />
            <line x1="24" y1="32" x2="24" y2="40" stroke={strokeColor} strokeWidth={strokeWidth} />
            <line x1="16" y1="40" x2="32" y2="40" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" />
          </>
        );

      case 'smartphone': // Parent App
        return (
          <>
            <rect x="12" y="4" width="24" height="40" rx="4" fill="none" stroke={strokeColor} strokeWidth={strokeWidth} />
            <line x1="20" y1="8" x2="28" y2="8" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" />
            <circle cx="24" cy="38" r="2" fill={strokeColor} />
            <path d="M18 18 C18 15 30 15 30 18 C30 22 24 25 24 28" fill="none" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" />
          </>
        );

      case 'heart': // Individual Attention
      default:
        return (
          <>
            <path
              d="M24 39 C24 39 8 28 8 16 C8 9 14 5 19 8 C22 10 24 14 24 14 C24 14 26 10 29 8 C34 5 40 9 40 16 C40 28 24 39 24 39 Z"
              fill="none"
              stroke={strokeColor}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path d="M18 20 L24 26 L30 18" fill="none" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
          </>
        );
    }
  };

  return (
    <div className={`inline-flex items-center justify-center ${className}`}>
      <svg
        ref={svgRef}
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="overflow-visible"
        aria-hidden="true"
      >
        {renderPaths()}
      </svg>
    </div>
  );
}

