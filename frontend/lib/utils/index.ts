/**
 * Utility Functions Export
 * Mobile detection and helper utilities
 */

// Mobile detection utilities
export {
  isMobileDevice,
  getMobileOS,
  isTabletDevice,
  isIPhone,
  isIPad,
  isAndroid,
  getIOSVersion,
  supportsTouchEvents,
  supportsHover,
  hasCoarsePointer,
  getOrientation,
  isPortrait,
  isLandscape,
  getDevicePixelRatio,
  isRetinaDisplay,
  getViewportDimensions,
  getSafeAreaInsets,
  isStandaloneMode,
  isSafari,
  isSmallScreen,
  getDeviceInfo,
  debugDeviceInfo,
} from './mobileDetection';

// Scroll animation (existing)
export * from './useScrollAnimation';

