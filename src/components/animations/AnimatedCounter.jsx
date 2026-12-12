import React, { useEffect, useRef, useState } from 'react';
import { animate } from 'animejs';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export default function AnimatedCounter({
  value = 100,
  duration = 1400,
  prefix = '',
  suffix = '',
  decimals = 0,
  className = ''
}) {
  const formattedFinal = decimals > 0 ? Number(value).toFixed(decimals) : Math.round(value);
  const [displayValue, setDisplayValue] = useState(formattedFinal);
  const elementRef = useRef(null);
  const hasAnimatedRef = useRef(false);
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setDisplayValue(formattedFinal);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasAnimatedRef.current) {
          hasAnimatedRef.current = true;

          const counterObj = { val: 0 };
          animate(counterObj, {
            val: value,
            duration: duration,
            ease: 'outExpo',
            onUpdate: () => {
              if (decimals > 0) {
                setDisplayValue(counterObj.val.toFixed(decimals));
              } else {
                setDisplayValue(Math.round(counterObj.val));
              }
            },
            onComplete: () => {
              setDisplayValue(formattedFinal);
            }
          });
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [value, duration, decimals, prefersReduced, formattedFinal]);

  return (
    <span ref={elementRef} className={`inline-block tabular-nums font-display ${className}`}>
      {prefix}
      {displayValue}
      {suffix}
    </span>
  );
}
