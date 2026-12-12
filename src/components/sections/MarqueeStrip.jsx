import React from 'react';
import { schoolContent } from '../../data/schoolContent';

export default function MarqueeStrip({
  variant = 'forest',
  items = schoolContent.marqueeItems
}) {
  const styles =
    variant === 'terracotta'
      ? 'bg-[#D15B3B] text-[#FAF7F0] border-[#152C22]/15'
      : variant === 'ochre'
      ? 'bg-[#ECE4D5] text-[#152C22] border-[#152C22]/15'
      : 'bg-[#152C22] text-[#F6F1E7] border-white/10';

  const dotColor =
    variant === 'terracotta'
      ? 'bg-[#FAF7F0]/70'
      : variant === 'ochre'
      ? 'bg-[#D15B3B]'
      : 'bg-[#E89D16]';

  return (
    <div
      className={`relative w-full overflow-hidden py-3.5 border-y select-none ${styles}`}
      aria-label="School highlights ticker"
    >
      <div className="animate-marquee flex items-center gap-8 text-xs sm:text-[13px] font-mono uppercase tracking-[0.16em] whitespace-nowrap">
        {items.map((item, index) => (
          <span key={`m1-${index}`} className="inline-flex items-center gap-8">
            <span>{item}</span>
            <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`} aria-hidden="true" />
          </span>
        ))}
        {items.map((item, index) => (
          <span key={`m2-${index}`} className="inline-flex items-center gap-8">
            <span>{item}</span>
            <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`} aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}
