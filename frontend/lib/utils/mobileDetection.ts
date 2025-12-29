/**
 * Mobile Detection Utilities
 * Comprehensive mobile device and capability detection
 * Based on MOBILE_RESPONSIVE_PLAN.md Phase 1
 */

/**
 * Detect if device is mobile based on user agent
 * More reliable than just screen size
 */
export const isMobileDevice = (): boolean => {
  if (typeof window === 'undefined') return false;
  
  const userAgent = navigator.userAgent || navigator.vendor || (window as any).opera;
  
  // Check for mobile patterns in user agent
  const mobileRegex = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini|mobile/i;
  return mobileRegex.test(userAgent.toLowerCase());
};

/**
 * Detect specific mobile OS
 */
export const getMobileOS = (): 'iOS' | 'Android' | 'Windows Phone' | 'Unknown' => {
  if (typeof window === 'undefined') return 'Unknown';
  
  const userAgent = navigator.userAgent || navigator.vendor || (window as any).opera;
  
  if (/windows phone/i.test(userAgent)) {
    return 'Windows Phone';
  }
  
  if (/android/i.test(userAgent)) {
    return 'Android';
  }
  
  // iOS detection
  if (/iPad|iPhone|iPod/.test(userAgent) && !(window as any).MSStream) {
    return 'iOS';
  }
  
  return 'Unknown';
};

/**
 * Detect if device is tablet
 */
export const isTabletDevice = (): boolean => {
  if (typeof window === 'undefined') return false;
  
  const userAgent = navigator.userAgent.toLowerCase();
  const isTablet = /(ipad|tablet|(android(?!.*mobile))|(windows(?!.*phone)(.*touch))|kindle|playbook|silk|(puffin(?!.*(IP|AP|WP))))/.test(userAgent);
  
  return isTablet;
};

/**
 * Detect if device is iPhone
 */
export const isIPhone = (): boolean => {
  if (typeof window === 'undefined') return false;
  
  return /iPhone/.test(navigator.userAgent) && !(window as any).MSStream;
};

/**
 * Detect if device is iPad
 */
export const isIPad = (): boolean => {
  if (typeof window === 'undefined') return false;
  
  const userAgent = navigator.userAgent;
  
  // iPad on iOS 13+ detection
  return (
    (/iPad/.test(userAgent) && !(window as any).MSStream) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  );
};

/**
 * Detect if device is Android
 */
export const isAndroid = (): boolean => {
  if (typeof window === 'undefined') return false;
  
  return /Android/.test(navigator.userAgent);
};

/**
 * Detect iOS version
 */
export const getIOSVersion = (): number | null => {
  if (typeof window === 'undefined' || !isIPhone() && !isIPad()) return null;
  
  const match = navigator.userAgent.match(/OS (\d+)_/);
  return match ? parseInt(match[1], 10) : null;
};

/**
 * Detect if device supports touch
 */
export const supportsTouchEvents = (): boolean => {
  if (typeof window === 'undefined') return false;
  
  return (
    'ontouchstart' in window ||
    navigator.maxTouchPoints > 0 ||
    // @ts-ignore - Legacy IE support
    (navigator.msMaxTouchPoints || 0) > 0
  );
};

/**
 * Detect if device supports hover
 */
export const supportsHover = (): boolean => {
  if (typeof window === 'undefined') return true;
  
  return window.matchMedia('(hover: hover)').matches;
};

/**
 * Detect if device has coarse pointer (touch/stylus)
 */
export const hasCoarsePointer = (): boolean => {
  if (typeof window === 'undefined') return false;
  
  return window.matchMedia('(pointer: coarse)').matches;
};

/**
 * Get device orientation
 */
export const getOrientation = (): 'portrait' | 'landscape' => {
  if (typeof window === 'undefined') return 'portrait';
  
  return window.innerHeight > window.innerWidth ? 'portrait' : 'landscape';
};

/**
 * Check if device is in portrait mode
 */
export const isPortrait = (): boolean => {
  return getOrientation() === 'portrait';
};

/**
 * Check if device is in landscape mode
 */
export const isLandscape = (): boolean => {
  return getOrientation() === 'landscape';
};

/**
 * Get device pixel ratio (for retina displays)
 */
export const getDevicePixelRatio = (): number => {
  if (typeof window === 'undefined') return 1;
  
  return window.devicePixelRatio || 1;
};

/**
 * Check if device has retina display
 */
export const isRetinaDisplay = (): boolean => {
  return getDevicePixelRatio() >= 2;
};

/**
 * Get viewport dimensions
 */
export const getViewportDimensions = () => {
  if (typeof window === 'undefined') {
    return { width: 0, height: 0 };
  }
  
  return {
    width: window.innerWidth || document.documentElement.clientWidth,
    height: window.innerHeight || document.documentElement.clientHeight,
  };
};

/**
 * Get safe area insets (for devices with notches)
 */
export const getSafeAreaInsets = () => {
  if (typeof window === 'undefined' || typeof getComputedStyle === 'undefined') {
    return { top: 0, right: 0, bottom: 0, left: 0 };
  }
  
  const computedStyle = getComputedStyle(document.documentElement);
  
  return {
    top: parseInt(computedStyle.getPropertyValue('env(safe-area-inset-top)') || '0', 10),
    right: parseInt(computedStyle.getPropertyValue('env(safe-area-inset-right)') || '0', 10),
    bottom: parseInt(computedStyle.getPropertyValue('env(safe-area-inset-bottom)') || '0', 10),
    left: parseInt(computedStyle.getPropertyValue('env(safe-area-inset-left)') || '0', 10),
  };
};

/**
 * Check if device is in standalone mode (PWA)
 */
export const isStandaloneMode = (): boolean => {
  if (typeof window === 'undefined') return false;
  
  return (
    (window.matchMedia('(display-mode: standalone)').matches) ||
    (window.navigator as any).standalone ||
    document.referrer.includes('android-app://')
  );
};

/**
 * Detect if Safari browser
 */
export const isSafari = (): boolean => {
  if (typeof window === 'undefined') return false;
  
  const userAgent = navigator.userAgent.toLowerCase();
  return (
    userAgent.includes('safari') &&
    !userAgent.includes('chrome') &&
    !userAgent.includes('android')
  );
};

/**
 * Detect if device is small screen (iPhone SE, etc.)
 */
export const isSmallScreen = (): boolean => {
  if (typeof window === 'undefined') return false;
  
  return window.innerWidth < 375 || window.innerHeight < 667;
};

/**
 * Get device info object
 * Comprehensive device information for debugging or analytics
 */
export const getDeviceInfo = () => {
  return {
    isMobile: isMobileDevice(),
    isTablet: isTabletDevice(),
    isIPhone: isIPhone(),
    isIPad: isIPad(),
    isAndroid: isAndroid(),
    mobileOS: getMobileOS(),
    iosVersion: getIOSVersion(),
    supportsTouch: supportsTouchEvents(),
    supportsHover: supportsHover(),
    hasCoarsePointer: hasCoarsePointer(),
    orientation: getOrientation(),
    isPortrait: isPortrait(),
    isLandscape: isLandscape(),
    devicePixelRatio: getDevicePixelRatio(),
    isRetina: isRetinaDisplay(),
    viewport: getViewportDimensions(),
    safeAreaInsets: getSafeAreaInsets(),
    isStandalone: isStandaloneMode(),
    isSafari: isSafari(),
    isSmallScreen: isSmallScreen(),
    userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : 'N/A',
  };
};

/**
 * Log device info to console (for debugging)
 */
export const debugDeviceInfo = () => {
  if (typeof window === 'undefined') {
    console.log('Device info not available (SSR)');
    return;
  }
  
  console.group('📱 Device Information');
  const info = getDeviceInfo();
  Object.entries(info).forEach(([key, value]) => {
    console.log(`${key}:`, value);
  });
  console.groupEnd();
};

