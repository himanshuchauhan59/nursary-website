import React, { useEffect, useRef } from 'react';
import { animate, stagger } from 'animejs';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

/**
 * AnimatedText component powered by Anime.js v4.
 * Splits text into words or characters and reveals them with a springy, staggered entrance.
 */
export default function AnimatedText({
  text,
  by = 'words', // 'words' | 'chars'
  className = '',
  wordClassName = '',
  charClassName = '',
  delay = 0,
  staggerDelay = 45,
  once = true,
  as: Component = 'span'
}) {
  const containerRef = useRef(null);
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    if (!containerRef.current || prefersReduced) return;

    const targets = containerRef.current.querySelectorAll('.split-item');
    if (!targets.length) return;

    const anim = animate(targets, {
      opacity: [0, 1],
      translateY: [24, 0],
      scale: [0.85, 1],
      rotateZ: [-2, 0],
      duration: 800,
      delay: stagger(staggerDelay, { start: delay }),
      ease: 'outElastic(1, 0.6)'
    });

    return () => {
      try {
        if (anim && typeof anim.cancel === 'function') {
          anim.cancel();
        }
      } catch (e) {
        // cleanup
      }
    };
  }, [text, by, delay, staggerDelay, prefersReduced]);

  if (prefersReduced) {
    return <Component className={className}>{text}</Component>;
  }

  if (by === 'chars') {
    const words = text.split(' ');
    return (
      <Component ref={containerRef} className={`inline-block ${className}`} aria-label={text}>
        {words.map((word, wIdx) => (
          <span key={wIdx} className="inline-block whitespace-nowrap mr-[0.25em]">
            {word.split('').map((char, cIdx) => (
              <span
                key={cIdx}
                className={`split-item inline-block will-change-transform ${charClassName}`}
                style={{ opacity: 0 }}
                aria-hidden="true"
              >
                {char}
              </span>
            ))}
          </span>
        ))}
      </Component>
    );
  }

  // Default: by words
  const words = text.split(' ');
  return (
    <Component ref={containerRef} className={className} aria-label={text}>
      {words.map((word, idx) => (
        <span
          key={idx}
          className={`split-item inline-block mr-[0.26em] will-change-transform ${wordClassName}`}
          style={{ opacity: 0 }}
          aria-hidden="true"
        >
          {word}
        </span>
      ))}
    </Component>
  );
}

