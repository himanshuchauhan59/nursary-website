import React from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export default function LottieMascot({ size = 148, className = '' }) {
  const prefersReduced = usePrefersReducedMotion();

  return (
    <div
      className={`relative flex items-center justify-center select-none ${className}`}
      style={{ width: size, height: size }}
      aria-label="Ollie, Little Oak's Scholar Owl Companion"
    >
      {/* Warm sunlit aura */}
      <div
        className="absolute inset-3 rounded-full bg-[#E89D16]/25 blur-xl"
        aria-hidden="true"
      />

      <svg
        viewBox="0 0 200 200"
        width={size}
        height={size}
        className="relative overflow-visible drop-shadow-md"
        aria-hidden="true"
      >
        {/* Oak branch perch */}
        <path
          d="M 38 166 Q 100 156 164 166"
          stroke="#A67B5B"
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M 148 164 Q 160 148 172 152 Q 164 168 148 164 Z"
          fill="#2F855A"
        />

        {/* Feet */}
        <ellipse cx="82" cy="161" rx="11" ry="5" fill="#D15B3B" />
        <ellipse cx="118" cy="161" rx="11" ry="5" fill="#D15B3B" />

        {/* Owl Body */}
        <ellipse cx="100" cy="112" rx="50" ry="54" fill="#E89D16" />

        {/* Ear Tufts */}
        <path d="M 60 72 L 50 54 L 74 66 Z" fill="#C47D0E" />
        <path d="M 140 72 L 150 54 L 126 66 Z" fill="#C47D0E" />

        {/* Cream Belly */}
        <ellipse cx="100" cy="124" rx="33" ry="36" fill="#FAF7F0" />

        {/* Belly feather chevrons */}
        <path d="M 88 118 Q 100 124 112 118" stroke="#E89D16" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <path d="M 84 132 Q 100 139 116 132" stroke="#E89D16" strokeWidth="2.4" fill="none" strokeLinecap="round" />

        {/* Gently fluttering wings */}
        <path
          d="M 50 96 C 36 114 42 144 58 134 Z"
          fill="#C47D0E"
          className={prefersReduced ? '' : 'animate-gentle-float'}
        />
        <path
          d="M 150 96 C 164 114 158 144 142 134 Z"
          fill="#C47D0E"
          className={prefersReduced ? '' : 'animate-gentle-float'}
        />

        {/* Spectacle Rings & Curious Eyes */}
        <circle cx="80" cy="88" r="17" fill="#FAF7F0" stroke="#152C22" strokeWidth="3" />
        <circle cx="120" cy="88" r="17" fill="#FAF7F0" stroke="#152C22" strokeWidth="3" />
        <line x1="97" y1="88" x2="103" y2="88" stroke="#152C22" strokeWidth="3" />

        <circle cx="82" cy="88" r="8" fill="#152C22" />
        <circle cx="79" cy="85" r="2.8" fill="#FAF7F0" />

        <circle cx="118" cy="88" r="8" fill="#152C22" />
        <circle cx="115" cy="85" r="2.8" fill="#FAF7F0" />

        {/* Terracotta Beak */}
        <polygon points="100,94 93,104 107,104" fill="#D15B3B" />

        {/* Tiny Botanical Cap */}
        <polygon points="100,44 136,56 100,67 64,56" fill="#152C22" stroke="#FAF7F0" strokeWidth="1.5" />
        <rect x="86" y="61" width="28" height="8" rx="2" fill="#1E3E30" />
        <line x1="136" y1="56" x2="140" y2="73" stroke="#D15B3B" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="140" cy="75" r="3" fill="#E89D16" />
      </svg>
    </div>
  );
}
