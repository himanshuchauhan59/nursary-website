import { useEffect, useRef } from 'react';
import { createScope } from 'animejs';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';

/**
 * Reusable React Hook for Anime.js v4 Scopes.
 * Automatically scopes selectors to the root container ref,
 * handles cleanup on unmount, and respects accessibility preferences.
 * 
 * @param {Function} callback - Function that defines animations inside the scope: (scope) => void
 * @param {Array} deps - Dependency array for re-running the animation
 */
export function useAnimeScope(callback, deps = []) {
  const containerRef = useRef(null);
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    if (!containerRef.current || prefersReduced) return;

    let scope = null;
    try {
      scope = createScope({ root: containerRef.current });
      if (typeof callback === 'function') {
        callback(scope, containerRef.current);
      }
    } catch (err) {
      console.warn('Anime.js scope execution warning:', err);
    }

    return () => {
      if (scope && typeof scope.revert === 'function') {
        try {
          scope.revert();
        } catch (e) {
          // ignore cleanup issues
        }
      }
    };
  }, [prefersReduced, ...deps]);

  return containerRef;
}

