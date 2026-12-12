import React, { useEffect, useRef, useState } from 'react';
import { createDraggable, animate, stagger } from 'animejs';
import { RotateCcw, Hand } from 'lucide-react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

const WOODEN_BLOCKS = [
  { id: 'b-a', label: 'A', sub: 'Acorn', type: 'letter', bg: 'bg-[#FAF0D7]', border: 'border-[#E89D16]', accent: 'text-[#B45309]', leftPct: 4, topPx: 26, rotate: -5 },
  { id: 'b-b', label: 'B', sub: 'Botany', type: 'letter', bg: 'bg-[#E3F0E6]', border: 'border-[#2F855A]', accent: 'text-[#1E563B]', leftPct: 20, topPx: 18, rotate: 4 },
  { id: 'b-c', label: 'C', sub: 'Craft', type: 'letter', bg: 'bg-[#E1EFF7]', border: 'border-[#1D4ED8]', accent: 'text-[#1E40AF]', leftPct: 36, topPx: 32, rotate: -4 },
  { id: 'n-1', label: '1', sub: 'One', type: 'number', bg: 'bg-[#F7E6DF]', border: 'border-[#D15B3B]', accent: 'text-[#9F391D]', leftPct: 52, topPx: 20, rotate: 6 },
  { id: 'n-2', label: '2', sub: 'Two', type: 'number', bg: 'bg-[#152C22]', border: 'border-[#E89D16]', accent: 'text-[#FAF7F0]', leftPct: 68, topPx: 28, rotate: -6 },
  { id: 'n-3', label: '3', sub: 'Three', type: 'number', bg: 'bg-[#E89D16]', border: 'border-[#152C22]', accent: 'text-[#152C22]', leftPct: 79, topPx: 16, rotate: 5 },
  { id: 's-leaf', label: '🌿', sub: 'Nature', type: 'sticker', bg: 'bg-[#FAF7F0]', border: 'border-[#2F855A]/50', accent: 'text-2xl', leftPct: 10, topPx: 156, rotate: 8 },
  { id: 's-book', label: '📖', sub: 'Story', type: 'sticker', bg: 'bg-[#FAF7F0]', border: 'border-[#1D4ED8]/50', accent: 'text-2xl', leftPct: 28, topPx: 166, rotate: -8 },
  { id: 's-paint', label: '🎨', sub: 'Atelier', type: 'sticker', bg: 'bg-[#FAF7F0]', border: 'border-[#D15B3B]/50', accent: 'text-2xl', leftPct: 46, topPx: 150, rotate: 10 },
  { id: 's-compass', label: '🧭', sub: 'Explore', type: 'sticker', bg: 'bg-[#FAF7F0]', border: 'border-[#E89D16]/70', accent: 'text-2xl', leftPct: 62, topPx: 162, rotate: -7 },
  { id: 's-owl', label: '🦉', sub: 'Ollie', type: 'sticker', bg: 'bg-[#FAF7F0]', border: 'border-[#152C22]/40', accent: 'text-2xl', leftPct: 78, topPx: 146, rotate: 7 }
];

export default function DraggablePlayground() {
  const containerRef = useRef(null);
  const draggablesRef = useRef([]);
  const [dragCount, setDragCount] = useState(0);
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    if (!containerRef.current || prefersReduced) return;

    const elements = containerRef.current.querySelectorAll('.play-block');
    draggablesRef.current = [];

    elements.forEach((el) => {
      try {
        const instance = createDraggable(el, {
          container: containerRef.current,
          onGrab: () => {
            el.style.zIndex = '40';
            animate(el, { scale: 1.1, duration: 180, ease: 'outQuad' });
          },
          onDrop: () => {
            el.style.zIndex = '10';
            setDragCount((c) => c + 1);
            animate(el, { scale: 1, duration: 380, ease: 'outElastic(1, 0.5)' });
          }
        });
        draggablesRef.current.push(instance);
      } catch (err) {
        // graceful fallback
      }
    });

    return () => {
      draggablesRef.current.forEach((d) => {
        try {
          if (d && typeof d.revert === 'function') d.revert();
        } catch (e) {
          // ignore
        }
      });
      draggablesRef.current = [];
    };
  }, [prefersReduced]);

  const handleReset = () => {
    if (!containerRef.current) return;
    const elements = containerRef.current.querySelectorAll('.play-block');

    animate(elements, {
      translateX: 0,
      translateY: 0,
      scale: [1.12, 1],
      rotate: (el, i) => WOODEN_BLOCKS[i]?.rotate || 0,
      delay: stagger(35),
      duration: 650,
      ease: 'outElastic(1, 0.6)'
    });

    draggablesRef.current.forEach((d) => {
      try {
        if (d && typeof d.reset === 'function') d.reset();
      } catch (e) {
        // ignore
      }
    });
  };

  return (
    <div className="relative w-full bg-[#FAF7F0] border border-[#152C22]/15 rounded-[28px] p-6 sm:p-8 shadow-sm overflow-hidden select-none">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div>
          <span className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-[#D15B3B] mb-1.5">
            <Hand className="w-3.5 h-3.5" />
            <span>Interactive Montessori Table</span>
          </span>
          <h3 className="text-xl sm:text-2xl font-display font-bold text-[#152C22] tracking-tight">
            Arrange Our Tactile Birchwood Blocks
          </h3>
          <p className="text-xs sm:text-sm text-[#152C22]/70 mt-0.5">
            Grab, stack, and sort letters, numbers, and nature tokens directly on the studio mat.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="text-xs font-mono text-[#152C22]/70 bg-[#ECE4D5] px-3 py-1.5 rounded-full">
            Moves: <strong className="text-[#152C22]">{dragCount}</strong>
          </span>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-heading font-semibold rounded-full bg-[#152C22] hover:bg-[#1E3E30] text-[#FAF7F0] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Tidy Table</span>
          </button>
        </div>
      </div>

      {/* Pegboard Canvas */}
      <div
        ref={containerRef}
        className="relative w-full h-[270px] sm:h-[310px] bg-[#F2ECE0] rounded-2xl border border-[#152C22]/15 p-4 overflow-hidden touch-none"
        style={{
          backgroundImage: 'radial-gradient(rgba(21, 44, 34, 0.14) 1.5px, transparent 1.5px)',
          backgroundSize: '22px 22px'
        }}
      >
        <div className="absolute top-3 right-4 pointer-events-none text-[10px] font-mono text-[#152C22]/45 uppercase tracking-widest">
          Tactile Pegboard Surface
        </div>

        {WOODEN_BLOCKS.map((item) => (
          <div
            key={item.id}
            data-id={item.id}
            className={`play-block absolute cursor-grab active:cursor-grabbing p-1.5 sm:p-2.5 rounded-xl sm:rounded-2xl shadow-[0_6px_0_rgba(21,44,34,0.12)] hover:shadow-[0_10px_20px_rgba(21,44,34,0.16)] transition-shadow border-2 flex flex-col items-center justify-center will-change-transform ${item.bg} ${item.border} ${
              item.type === 'sticker' ? 'w-14 h-14 sm:w-[72px] sm:h-[72px]' : 'w-14 h-14 sm:w-[80px] sm:h-[80px]'
            }`}
            style={{
              left: `${item.leftPct}%`,
              top: `${item.topPx}px`,
              transform: `rotate(${item.rotate}deg)`
            }}
          >
            <span className={`font-display font-bold leading-none ${item.accent} ${item.type === 'sticker' ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-3xl'}`}>
              {item.label}
            </span>
            <span
              className={`text-[9px] sm:text-[10px] font-mono uppercase tracking-wider mt-1 ${
                item.id === 'n-2' ? 'text-[#E89D16]' : 'text-[#152C22]/65'
              }`}
            >
              {item.sub}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between text-xs font-mono text-[#152C22]/60">
        <span>Try spelling words or grouping numbers with nature tokens.</span>
        <span className="hidden sm:inline">Montessori Sensory Play</span>
      </div>
    </div>
  );
}
