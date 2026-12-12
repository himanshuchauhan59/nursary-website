import React, { useEffect, useRef } from 'react';
import { animate, createDrawable } from 'animejs';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

const NODES = [
  { stage: 0, code: 'I', label: 'Nursery', age: '3–4 yrs', x: 110, y: 120, color: '#E89D16' },
  { stage: 1, code: 'II', label: 'Kindergarten', age: '4–6 yrs', x: 370, y: 245, color: '#2F855A' },
  { stage: 2, code: 'III', label: 'Primary Wing', age: '6–11 yrs', x: 640, y: 125, color: '#1D4ED8' },
  { stage: 3, code: 'IV', label: 'Middle School', age: '11–14 yrs', x: 890, y: 240, color: '#D15B3B' }
];

export default function MotionPathGuide({ activeStage = 0, onStageChange }) {
  const pathRef = useRef(null);
  const prefersReduced = usePrefersReducedMotion();
  const activeNode = NODES[activeStage] || NODES[0];

  const pathD =
    'M 110 120 C 220 120, 260 245, 370 245 C 480 245, 530 125, 640 125 C 750 125, 790 240, 890 240';

  useEffect(() => {
    if (!pathRef.current || prefersReduced) return;
    try {
      const drawable = createDrawable(pathRef.current, 0, 0);
      animate(drawable, {
        draw: ['0 0', '0 1'],
        duration: 1800,
        ease: 'outQuart'
      });
    } catch (e) {
      // graceful fallback
    }
  }, [prefersReduced]);

  return (
    <div className="relative w-full py-3 select-none">
      <svg
        viewBox="0 0 1000 375"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label="Child developmental progression trail from Nursery to Middle School"
      >
        <defs>
          <linearGradient id="botanical-trail" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E89D16" />
            <stop offset="36%" stopColor="#2F855A" />
            <stop offset="68%" stopColor="#1D4ED8" />
            <stop offset="100%" stopColor="#D15B3B" />
          </linearGradient>
        </defs>

        {/* Subtle Botanical Contour Lines */}
        <path
          d="M 40 335 Q 250 310 490 340 T 960 320"
          stroke="rgba(21, 44, 34, 0.08)"
          strokeWidth="2"
          strokeDasharray="6 6"
        />
        <path
          d="M 60 38 Q 310 68 560 34 T 940 52"
          stroke="rgba(21, 44, 34, 0.06)"
          strokeWidth="1.5"
        />

        {/* Trail Base */}
        <path
          d={pathD}
          stroke="#DCD2C0"
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray="10 10"
        />

        {/* Living Botanical Path */}
        <path
          ref={pathRef}
          d={pathD}
          stroke="url(#botanical-trail)"
          strokeWidth="7"
          strokeLinecap="round"
        />

        {/* Interactive Stepping Stones */}
        {NODES.map((node) => {
          const isActive = node.stage === activeStage;
          return (
            <g
              key={node.stage}
              onClick={() => onStageChange && onStageChange(node.stage)}
              className="cursor-pointer group"
            >
              {/* Pulse halo when active */}
              {isActive && (
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="38"
                  fill={node.color}
                  opacity="0.16"
                />
              )}
              <circle
                cx={node.x}
                cy={node.y}
                r={isActive ? '26' : '20'}
                fill={isActive ? node.color : '#FAF7F0'}
                stroke={node.color}
                strokeWidth="4"
                style={{ transition: 'all 0.35s ease' }}
              />
              <text
                x={node.x}
                y={node.y + 5}
                textAnchor="middle"
                fill={isActive ? '#FFFFFF' : '#152C22'}
                fontSize={isActive ? '15' : '13'}
                fontWeight="700"
                fontFamily="Fraunces, Georgia, serif"
              >
                {node.code}
              </text>

              {/* Labels neatly placed BELOW every node so Owl Pin above never collides */}
              <text
                x={node.x}
                y={node.y + 50}
                textAnchor="middle"
                fill="#152C22"
                fontSize="17"
                fontWeight="800"
                fontFamily="Fraunces, Georgia, serif"
              >
                {node.label}
              </text>
              <text
                x={node.x}
                y={node.y + 68}
                textAnchor="middle"
                fill="rgba(21, 44, 34, 0.62)"
                fontSize="12"
                fontWeight="600"
                fontFamily="JetBrains Mono, monospace"
              >
                {node.age}
              </text>
            </g>
          );
        })}

        {/* Animated Companion Owl Pin riding smoothly ABOVE the active node */}
        <g
          style={{
            transform: `translate(${activeNode.x}px, ${activeNode.y - 48}px)`,
            transition: prefersReduced ? 'none' : 'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)'
          }}
        >
          <circle cx="0" cy="0" r="16" fill="#152C22" stroke="#FAF7F0" strokeWidth="3" />
          <circle cx="-4.5" cy="-2" r="2.5" fill="#FAF7F0" />
          <circle cx="4.5" cy="-2" r="2.5" fill="#FAF7F0" />
          <circle cx="-4.5" cy="-2" r="1.1" fill="#152C22" />
          <circle cx="4.5" cy="-2" r="1.1" fill="#152C22" />
          <polygon points="0,1 -3,5 3,5" fill="#E89D16" />
        </g>
      </svg>
    </div>
  );
}
