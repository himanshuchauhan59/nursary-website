import React, { useEffect, useRef, useState } from 'react';
import { animate, morphTo } from 'animejs';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

const SHAPES = [
  {
    id: 'book',
    name: 'Curious Reading',
    tag: 'Nursery Phonics',
    color: '#E89D16',
    bgColor: 'bg-[#FAF0D7]',
    path: 'M 10 18 C 16 14, 28 14, 48 18 L 48 82 C 28 78, 16 78, 10 82 Z M 52 18 C 72 14, 84 14, 90 18 L 90 82 C 84 78, 72 78, 52 82 Z'
  },
  {
    id: 'pencil',
    name: 'Creative Expression',
    tag: 'Early Writing & Art',
    color: '#2F855A',
    bgColor: 'bg-[#E3F0E6]',
    path: 'M 42 12 L 58 12 L 68 30 L 68 70 L 50 92 L 32 70 L 32 30 Z M 40 24 L 60 24 L 50 82 Z'
  },
  {
    id: 'star',
    name: 'Spark of Discovery',
    tag: 'STEM & Inquiry',
    color: '#1D4ED8',
    bgColor: 'bg-[#E1EFF7]',
    path: 'M 50 8 L 62 34 L 92 38 L 70 58 L 76 88 L 50 72 L 24 88 L 30 58 L 8 38 L 38 34 Z'
  },
  {
    id: 'trophy',
    name: 'Leadership & Poise',
    tag: 'Middle School Mastery',
    color: '#D15B3B',
    bgColor: 'bg-[#F7E6DF]',
    path: 'M 26 14 L 74 14 L 70 48 C 66 62, 58 68, 50 68 C 42 68, 34 62, 30 48 Z M 46 68 L 54 68 L 56 82 L 66 86 L 34 86 L 44 82 Z'
  }
];

export default function MorphShape({ className = '' }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const pathRef = useRef(null);
  const animRef = useRef(null);
  const prefersReduced = usePrefersReducedMotion();

  const currentShape = SHAPES[currentIndex];

  useEffect(() => {
    if (!pathRef.current || prefersReduced) return;

    try {
      const nextShape = SHAPES[currentIndex];
      animRef.current = animate(pathRef.current, {
        d: morphTo(nextShape.path),
        duration: 850,
        ease: 'inOutElastic(1, 0.7)'
      });
    } catch (err) {
      if (pathRef.current) {
        pathRef.current.setAttribute('d', SHAPES[currentIndex].path);
      }
    }

    return () => {
      if (animRef.current && typeof animRef.current.cancel === 'function') {
        animRef.current.cancel();
      }
    };
  }, [currentIndex, prefersReduced]);

  useEffect(() => {
    if (prefersReduced) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % SHAPES.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [prefersReduced]);

  return (
    <div className={`flex flex-col items-center ${className}`}>
      <div
        className={`relative w-40 h-40 sm:w-44 sm:h-44 rounded-3xl p-5 flex items-center justify-center transition-colors duration-700 border border-[#152C22]/12 ${currentShape.bgColor}`}
      >
        <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible" aria-hidden="true">
          <path
            ref={pathRef}
            d={currentShape.path}
            fill={currentShape.color}
            stroke={currentShape.color}
            strokeWidth="2"
            strokeLinejoin="round"
            className="transition-colors duration-500"
          />
        </svg>

        <span
          className="absolute -top-2.5 right-3 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider text-white shadow-xs"
          style={{ backgroundColor: currentShape.color }}
        >
          {currentShape.tag}
        </span>
      </div>

      <div className="mt-4 text-center">
        <p className="text-lg font-display font-bold text-[#152C22]">
          {currentShape.name}
        </p>
        <div className="flex items-center justify-center gap-1.5 mt-2.5">
          {SHAPES.map((shape, idx) => (
            <button
              key={shape.id}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                idx === currentIndex ? 'w-7' : 'w-2 bg-[#152C22]/20 hover:bg-[#152C22]/40'
              }`}
              style={{
                backgroundColor: idx === currentIndex ? shape.color : undefined
              }}
              aria-label={`View ${shape.name}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
