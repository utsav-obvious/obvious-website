/**
 * useTouchDevice Hook
 * Detects touch-capable devices and provides touch interaction utilities
 * Based on MOBILE_RESPONSIVE_PLAN.md Phase 1
 */

'use client';

import { useState, useEffect } from 'react';

interface TouchDeviceState {
  /** Is device touch-capable */
  isTouch: boolean;
  /** Is device using coarse pointer (touch/stylus) */
  isCoarsePointer: boolean;
  /** Does device support hover */
  canHover: boolean;
  /** Maximum touch points supported */
  maxTouchPoints: number;
}

/**
 * Detects if device is touch-capable
 * Utility function for SSR-safe touch detection
 */
export const isTouchDevice = (): boolean => {
  if (typeof window === 'undefined') return false;

  return (
    'ontouchstart' in window ||
    navigator.maxTouchPoints > 0 ||
    // @ts-ignore - Legacy IE support
    (navigator.msMaxTouchPoints || 0) > 0
  );
};

/**
 * Custom hook for touch device detection
 * Provides comprehensive touch capability information
 * 
 * @example
 * ```tsx
 * const { isTouch, canHover, isCoarsePointer } = useTouchDevice();
 * 
 * return (
 *   <button
 *     onMouseEnter={canHover ? handleHover : undefined}
 *     onTouchStart={isTouch ? handleTap : undefined}
 *   >
 *     {isTouch ? 'Tap' : 'Click'} me
 *   </button>
 * );
 * ```
 */
export const useTouchDevice = (): TouchDeviceState => {
  const [state, setState] = useState<TouchDeviceState>(() => {
    // SSR-safe initial state
    if (typeof window === 'undefined') {
      return {
        isTouch: false,
        isCoarsePointer: false,
        canHover: true,
        maxTouchPoints: 0,
      };
    }

    return {
      isTouch: isTouchDevice(),
      isCoarsePointer: window.matchMedia('(pointer: coarse)').matches,
      canHover: window.matchMedia('(hover: hover)').matches,
      maxTouchPoints: navigator.maxTouchPoints || 0,
    };
  });

  useEffect(() => {
    // Update touch device state
    const updateTouchState = () => {
      setState({
        isTouch: isTouchDevice(),
        isCoarsePointer: window.matchMedia('(pointer: coarse)').matches,
        canHover: window.matchMedia('(hover: hover)').matches,
        maxTouchPoints: navigator.maxTouchPoints || 0,
      });
    };

    // Initial check
    updateTouchState();

    // Listen for changes in pointer/hover capabilities
    const coarsePointerMedia = window.matchMedia('(pointer: coarse)');
    const hoverMedia = window.matchMedia('(hover: hover)');

    const handlePointerChange = () => updateTouchState();

    // Modern browsers support addEventListener on MediaQueryList
    if (coarsePointerMedia.addEventListener) {
      coarsePointerMedia.addEventListener('change', handlePointerChange);
      hoverMedia.addEventListener('change', handlePointerChange);
    } else {
      // Fallback for older browsers
      // @ts-ignore
      coarsePointerMedia.addListener(handlePointerChange);
      // @ts-ignore
      hoverMedia.addListener(handlePointerChange);
    }

    return () => {
      if (coarsePointerMedia.removeEventListener) {
        coarsePointerMedia.removeEventListener('change', handlePointerChange);
        hoverMedia.removeEventListener('change', handlePointerChange);
      } else {
        // @ts-ignore
        coarsePointerMedia.removeListener(handlePointerChange);
        // @ts-ignore
        hoverMedia.removeListener(handlePointerChange);
      }
    };
  }, []);

  return state;
};

/**
 * Get touch target size recommendations
 * Based on WCAG 2.5.5 (AAA) - Minimum 44x44px
 */
export const getTouchTargetSize = (element: 'button' | 'link' | 'video-tile' | 'nav-item') => {
  const sizes = {
    button: {
      minWidth: '44px',
      minHeight: '44px',
      padding: '12px 24px',
    },
    link: {
      minWidth: '44px',
      minHeight: '44px',
      padding: '12px',
    },
    'video-tile': {
      minWidth: '200px',
      minHeight: '180px',
      padding: '0',
    },
    'nav-item': {
      minWidth: '44px',
      minHeight: '44px',
      padding: '12px',
    },
  };

  return sizes[element];
};

/**
 * Prevent accidental touch interactions
 * Returns a debounced callback for touch events
 */
export const useDebouncedTouch = <T extends (...args: any[]) => void>(
  callback: T,
  delay: number = 300
): T => {
  const [timeoutId, setTimeoutId] = useState<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
  }, [timeoutId]);

  const debouncedCallback = ((...args: Parameters<T>) => {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }

    const newTimeoutId = setTimeout(() => {
      callback(...args);
    }, delay);

    setTimeoutId(newTimeoutId);
  }) as T;

  return debouncedCallback;
};

/**
 * Detect if user is actively touching the screen
 * Useful for disabling hover effects during touch interactions
 */
export const useActiveTouchSession = () => {
  const [isActiveTouchSession, setIsActiveTouchSession] = useState(false);

  useEffect(() => {
    let touchTimeout: NodeJS.Timeout;

    const handleTouchStart = () => {
      setIsActiveTouchSession(true);
      clearTimeout(touchTimeout);
    };

    const handleTouchEnd = () => {
      // Keep touch session active for 500ms after last touch
      touchTimeout = setTimeout(() => {
        setIsActiveTouchSession(false);
      }, 500);
    };

    document.addEventListener('touchstart', handleTouchStart, { passive: true });
    document.addEventListener('touchend', handleTouchEnd, { passive: true });

    return () => {
      clearTimeout(touchTimeout);
      document.removeEventListener('touchstart', handleTouchStart);
      document.removeEventListener('touchend', handleTouchEnd);
    };
  }, []);

  return isActiveTouchSession;
};

