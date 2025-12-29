/**
 * useResponsive Hook
 * Detects current breakpoint and provides responsive utilities
 * Based on MOBILE_RESPONSIVE_PLAN.md Phase 1
 */

'use client';

import { useState, useEffect } from 'react';

/**
 * Breakpoint values matching design system
 */
const BREAKPOINTS = {
  sm: 640,  // Mobile landscape
  md: 768,  // Tablet
  lg: 1024, // Desktop
  xl: 1280, // Large desktop
  '2xl': 1536, // Extra large
} as const;

type Breakpoint = keyof typeof BREAKPOINTS;

interface ResponsiveState {
  /** Current window width in pixels */
  width: number;
  /** Current window height in pixels */
  height: number;
  /** Is mobile portrait (< 640px) */
  isMobile: boolean;
  /** Is mobile landscape (640px - 768px) */
  isMobileLandscape: boolean;
  /** Is tablet (768px - 1024px) */
  isTablet: boolean;
  /** Is desktop (>= 1024px) */
  isDesktop: boolean;
  /** Is large desktop (>= 1280px) */
  isLargeDesktop: boolean;
  /** Current active breakpoint */
  breakpoint: Breakpoint | 'xs';
  /** Check if current width is at or above a breakpoint */
  isAbove: (breakpoint: Breakpoint) => boolean;
  /** Check if current width is below a breakpoint */
  isBelow: (breakpoint: Breakpoint) => boolean;
}

/**
 * Custom hook for responsive breakpoint detection
 * 
 * @example
 * ```tsx
 * const { isMobile, isTablet, isDesktop, breakpoint } = useResponsive();
 * 
 * return (
 *   <div>
 *     {isMobile && <MobileNav />}
 *     {isDesktop && <DesktopNav />}
 *     <p>Current breakpoint: {breakpoint}</p>
 *   </div>
 * );
 * ```
 */
export const useResponsive = (): ResponsiveState => {
  const [state, setState] = useState<ResponsiveState>(() => {
    // SSR-safe initial state
    if (typeof window === 'undefined') {
      return {
        width: 0,
        height: 0,
        isMobile: false,
        isMobileLandscape: false,
        isTablet: false,
        isDesktop: false,
        isLargeDesktop: false,
        breakpoint: 'xs',
        isAbove: () => false,
        isBelow: () => true,
      };
    }

    const width = window.innerWidth;
    const height = window.innerHeight;

    return {
      width,
      height,
      isMobile: width < BREAKPOINTS.sm,
      isMobileLandscape: width >= BREAKPOINTS.sm && width < BREAKPOINTS.md,
      isTablet: width >= BREAKPOINTS.md && width < BREAKPOINTS.lg,
      isDesktop: width >= BREAKPOINTS.lg,
      isLargeDesktop: width >= BREAKPOINTS.xl,
      breakpoint: getBreakpoint(width),
      isAbove: (breakpoint: Breakpoint) => width >= BREAKPOINTS[breakpoint],
      isBelow: (breakpoint: Breakpoint) => width < BREAKPOINTS[breakpoint],
    };
  });

  useEffect(() => {
    // Debounce resize events for performance
    let timeoutId: NodeJS.Timeout;

    const handleResize = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        const width = window.innerWidth;
        const height = window.innerHeight;

        setState({
          width,
          height,
          isMobile: width < BREAKPOINTS.sm,
          isMobileLandscape: width >= BREAKPOINTS.sm && width < BREAKPOINTS.md,
          isTablet: width >= BREAKPOINTS.md && width < BREAKPOINTS.lg,
          isDesktop: width >= BREAKPOINTS.lg,
          isLargeDesktop: width >= BREAKPOINTS.xl,
          breakpoint: getBreakpoint(width),
          isAbove: (breakpoint: Breakpoint) => width >= BREAKPOINTS[breakpoint],
          isBelow: (breakpoint: Breakpoint) => width < BREAKPOINTS[breakpoint],
        });
      }, 150); // 150ms debounce for smooth performance
    };

    // Initial check on mount
    handleResize();

    // Listen for resize events
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return state;
};

/**
 * Helper function to determine current breakpoint
 */
function getBreakpoint(width: number): Breakpoint | 'xs' {
  if (width >= BREAKPOINTS['2xl']) return '2xl';
  if (width >= BREAKPOINTS.xl) return 'xl';
  if (width >= BREAKPOINTS.lg) return 'lg';
  if (width >= BREAKPOINTS.md) return 'md';
  if (width >= BREAKPOINTS.sm) return 'sm';
  return 'xs';
}

/**
 * Get responsive tile sizing based on screen width
 * Netflix-inspired sizing strategy
 */
export const getResponsiveTileSize = (width: number) => {
  if (width < BREAKPOINTS.sm) {
    // Mobile portrait: 70% viewport width (show 1.5 tiles)
    return {
      width: '70vw',
      height: '180px',
      gap: '12px',
      padding: '16px',
    };
  } else if (width < BREAKPOINTS.md) {
    // Mobile landscape: 45% viewport width (show 2.2 tiles)
    return {
      width: '45vw',
      height: '200px',
      gap: '12px',
      padding: '16px',
    };
  } else if (width < BREAKPOINTS.lg) {
    // Tablet: 35% viewport width (show 2.8 tiles)
    return {
      width: '35vw',
      height: '200px',
      gap: '16px',
      padding: '20px',
    };
  } else if (width < BREAKPOINTS.xl) {
    // Desktop: 300px (show 3-4 tiles)
    return {
      width: '300px',
      height: '220px',
      gap: '24px',
      padding: '24px',
    };
  } else {
    // Large desktop: 320px (show 4-5 tiles)
    return {
      width: '320px',
      height: '220px',
      gap: '24px',
      padding: '24px',
    };
  }
};

/**
 * Get responsive spacing based on screen width
 */
export const getResponsiveSpacing = (width: number) => {
  if (width < BREAKPOINTS.sm) {
    return {
      section: '32px',
      row: '24px',
      element: '16px',
    };
  } else if (width < BREAKPOINTS.md) {
    return {
      section: '48px',
      row: '32px',
      element: '20px',
    };
  } else {
    return {
      section: '64px',
      row: '48px',
      element: '24px',
    };
  }
};

