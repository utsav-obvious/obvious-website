/**
 * Custom React Hooks for Obvious AI Website
 * Mobile-first responsive utilities
 */

// Responsive breakpoint detection
export {
  useResponsive,
  getResponsiveTileSize,
  getResponsiveSpacing,
} from './useResponsive';

// Touch device detection
export {
  useTouchDevice,
  isTouchDevice,
  getTouchTargetSize,
  useDebouncedTouch,
  useActiveTouchSession,
} from './useTouchDevice';

// Connection-aware loading
export {
  useConnectionAware,
  getVideoLoadingStrategy,
  getVideoUrlByQuality,
  useNetworkStatus,
} from './useConnectionAware';

