/**
 * useConnectionAware Hook
 * Detects network connection quality and provides adaptive loading strategies
 * Based on MOBILE_RESPONSIVE_PLAN.md Phase 1
 */

'use client';

import { useState, useEffect } from 'react';

type ConnectionType = 'slow-2g' | '2g' | '3g' | '4g' | '5g' | 'wifi' | 'unknown';

interface ConnectionState {
  /** Effective connection type (slow-2g, 2g, 3g, 4g) */
  effectiveType: ConnectionType;
  /** Downlink speed estimate in Mbps */
  downlink: number;
  /** Round-trip time estimate in ms */
  rtt: number;
  /** Is user on a slow connection (2g or slow-2g) */
  isSlowConnection: boolean;
  /** Is user on a fast connection (4g or better) */
  isFastConnection: boolean;
  /** Should reduce data usage */
  saveData: boolean;
  /** Get video quality recommendation */
  getVideoQuality: () => 'low' | 'medium' | 'high';
  /** Get number of videos to preload */
  getPreloadCount: () => number;
}

/**
 * Get connection information from Network Information API
 * SSR-safe utility function
 */
const getConnectionInfo = () => {
  if (typeof window === 'undefined' || !('connection' in navigator)) {
    return {
      effectiveType: '4g' as ConnectionType,
      downlink: 10,
      rtt: 50,
      saveData: false,
    };
  }

  const connection = (navigator as any).connection || 
                     (navigator as any).mozConnection || 
                     (navigator as any).webkitConnection;

  if (!connection) {
    return {
      effectiveType: '4g' as ConnectionType,
      downlink: 10,
      rtt: 50,
      saveData: false,
    };
  }

  return {
    effectiveType: connection.effectiveType || '4g',
    downlink: connection.downlink || 10,
    rtt: connection.rtt || 50,
    saveData: connection.saveData || false,
  };
};

/**
 * Custom hook for connection-aware loading
 * Adapts content quality and loading strategy based on network speed
 * 
 * @example
 * ```tsx
 * const { effectiveType, isSlowConnection, getVideoQuality } = useConnectionAware();
 * 
 * return (
 *   <video
 *     src={isSlowConnection ? lowQualityVideo : highQualityVideo}
 *     poster={poster}
 *     preload={effectiveType === '4g' ? 'auto' : 'none'}
 *   />
 * );
 * ```
 */
export const useConnectionAware = (): ConnectionState => {
  const [state, setState] = useState<ConnectionState>(() => {
    const info = getConnectionInfo();
    
    return {
      effectiveType: info.effectiveType,
      downlink: info.downlink,
      rtt: info.rtt,
      isSlowConnection: ['slow-2g', '2g'].includes(info.effectiveType),
      isFastConnection: ['4g', '5g', 'wifi'].includes(info.effectiveType),
      saveData: info.saveData,
      getVideoQuality: () => getVideoQualityForConnection(info.effectiveType),
      getPreloadCount: () => getPreloadCountForConnection(info.effectiveType),
    };
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const connection = (navigator as any).connection || 
                       (navigator as any).mozConnection || 
                       (navigator as any).webkitConnection;

    if (!connection) return;

    const handleConnectionChange = () => {
      const info = getConnectionInfo();
      
      setState({
        effectiveType: info.effectiveType,
        downlink: info.downlink,
        rtt: info.rtt,
        isSlowConnection: ['slow-2g', '2g'].includes(info.effectiveType),
        isFastConnection: ['4g', '5g', 'wifi'].includes(info.effectiveType),
        saveData: info.saveData,
        getVideoQuality: () => getVideoQualityForConnection(info.effectiveType),
        getPreloadCount: () => getPreloadCountForConnection(info.effectiveType),
      });
    };

    connection.addEventListener('change', handleConnectionChange);

    return () => {
      connection.removeEventListener('change', handleConnectionChange);
    };
  }, []);

  return state;
};

/**
 * Get recommended video quality based on connection type
 */
function getVideoQualityForConnection(effectiveType: ConnectionType): 'low' | 'medium' | 'high' {
  switch (effectiveType) {
    case 'slow-2g':
    case '2g':
      return 'low';
    case '3g':
      return 'medium';
    case '4g':
    case '5g':
    case 'wifi':
    default:
      return 'high';
  }
}

/**
 * Get number of videos to preload based on connection type
 */
function getPreloadCountForConnection(effectiveType: ConnectionType): number {
  switch (effectiveType) {
    case 'slow-2g':
    case '2g':
      return 1; // Only preload 1 video on very slow connections
    case '3g':
      return 2; // Preload 2 videos on 3G
    case '4g':
    case '5g':
    case 'wifi':
    default:
      return 3; // Preload 3 videos on fast connections
  }
}

/**
 * Get video loading strategy based on connection
 * Returns configuration for video loading behavior
 */
export const getVideoLoadingStrategy = (effectiveType: ConnectionType) => {
  switch (effectiveType) {
    case 'slow-2g':
    case '2g':
      return {
        preloadFirst: 1,
        quality: 'low' as const,
        disableAutoplay: true,
        usePosters: true,
        chunkSize: 'small' as const,
      };
    case '3g':
      return {
        preloadFirst: 2,
        quality: 'medium' as const,
        disableAutoplay: false,
        usePosters: true,
        chunkSize: 'medium' as const,
      };
    case '4g':
    case '5g':
    case 'wifi':
    default:
      return {
        preloadFirst: 3,
        quality: 'high' as const,
        disableAutoplay: false,
        usePosters: false,
        chunkSize: 'large' as const,
      };
  }
};

/**
 * Get video URL based on quality level
 * Helper function for multi-quality video sources
 */
export const getVideoUrlByQuality = (
  baseUrl: string,
  quality: 'low' | 'medium' | 'high',
  variants?: {
    '480p'?: string;
    '720p'?: string;
    '1080p'?: string;
  }
): string => {
  if (!variants) return baseUrl;

  switch (quality) {
    case 'low':
      return variants['480p'] || baseUrl;
    case 'medium':
      return variants['720p'] || variants['480p'] || baseUrl;
    case 'high':
      return variants['1080p'] || variants['720p'] || baseUrl;
    default:
      return baseUrl;
  }
};

/**
 * Hook to monitor network status changes
 * Provides online/offline detection
 */
export const useNetworkStatus = () => {
  const [isOnline, setIsOnline] = useState(
    typeof window !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return isOnline;
};

