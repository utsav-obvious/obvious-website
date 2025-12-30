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

// Video URL utilities
export {
  isDevelopment,
  localPathToCDN,
  cdnToLocalPath,
  getVideoUrl,
  getLocalFallback,
  getCDNFallback, // Deprecated, use getLocalFallback
  processVideoVariants,
} from './videoUrl';

// Case study utilities - DO NOT EXPORT (uses fs, only for server components)
// Import directly from './caseStudy' in server components only

