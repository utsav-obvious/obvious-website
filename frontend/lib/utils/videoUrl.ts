/**
 * Video URL Utilities
 * 
 * Handles video URL resolution with local/CDN fallback strategy:
 * - Development: Try local files first, fall back to CDN on error
 * - Production: Always use CDN URLs
 */

const CDN_BASE_URL = 'https://d2qlvyuwpvj5zr.cloudfront.net/obvious-ai';
const CDN_OPTIMIZED_PATH = 'optimized';
const CDN_FULL_VIDEO_PATH = 'full-video';

/**
 * Check if we're in development mode
 */
export const isDevelopment = (): boolean => {
  return process.env.NODE_ENV === 'development';
};

/**
 * Convert local video path to CDN URL
 * @param localPath - Local path (e.g., "/videos/0.  Samsung 2-tile.mp4")
 * @returns CDN URL
 * 
 * @example
 * localPathToCDN("/videos/0.  Samsung 2-tile.mp4")
 * // Returns: "https://d2qlvyuwpvj5zr.cloudfront.net/obvious-ai/optimized/0.++Samsung+2-tile.mp4"
 */
export const localPathToCDN = (localPath: string): string => {
  // Extract filename from local path
  const filename = localPath.replace(/^\/videos\//, '');
  
  // URL encode the filename (spaces become +, special chars encoded)
  const encodedFilename = encodeURIComponent(filename)
    .replace(/%20/g, '+'); // Use + for spaces (CloudFront style)
  
  return `${CDN_BASE_URL}/${CDN_OPTIMIZED_PATH}/${encodedFilename}`;
};

/**
 * Convert CDN URL back to local path
 * @param cdnUrl - CDN URL
 * @returns Local path
 * 
 * @example
 * cdnToLocalPath("https://d2qlvyuwpvj5zr.cloudfront.net/obvious-ai/optimized/0.++Samsung+2-tile.mp4")
 * // Returns: "/videos/0.  Samsung 2-tile.mp4"
 */
export const cdnToLocalPath = (cdnUrl: string): string => {
  if (!cdnUrl.includes(CDN_BASE_URL)) {
    return cdnUrl; // Not a CDN URL, return as-is
  }
  
  // Extract filename from CDN URL (handle both optimized and full-video paths)
  const filename = cdnUrl
    .replace(`${CDN_BASE_URL}/${CDN_OPTIMIZED_PATH}/`, '')
    .replace(`${CDN_BASE_URL}/${CDN_FULL_VIDEO_PATH}/`, '')
    .replace(`${CDN_BASE_URL}/`, '');
  
  // Decode URL encoding (+ becomes space, %XX decoded)
  const decodedFilename = decodeURIComponent(filename.replace(/\+/g, '%20'));
  
  return `/videos/${decodedFilename}`;
};

/**
 * Get video URL with fallback strategy
 * - Always tries CDN first (faster, global delivery)
 * - Falls back to local server on error
 * 
 * @param videoPath - Original video path (local or CDN)
 * @returns Video URL to use (CDN URL)
 * 
 * @example
 * getVideoUrl("/videos/0.  Samsung 2-tile.mp4")
 * // Returns: "https://d2qlvyuwpvj5zr.cloudfront.net/obvious-ai/optimized/0.++Samsung+2-tile.mp4"
 * // Falls back to: "/videos/0.  Samsung 2-tile.mp4" on error
 */
export const getVideoUrl = (videoPath: string): string => {
  // If it's already a full URL (CDN or external), return as-is
  if (videoPath.startsWith('http://') || videoPath.startsWith('https://')) {
    return videoPath;
  }
  
  // Always use CDN first (both dev and production)
  return localPathToCDN(videoPath);
};

/**
 * Get local server fallback URL for error handling
 * If CDN video fails to load, this provides the local server URL as fallback
 * 
 * @param videoPath - Original video path (or current CDN URL)
 * @returns Local server fallback URL
 * 
 * @example
 * getLocalFallback("https://d2qlvyuwpvj5zr.cloudfront.net/obvious-ai/optimized/0.++Samsung+2-tile.mp4")
 * // Returns: "/videos/0.  Samsung 2-tile.mp4"
 */
export const getLocalFallback = (videoPath: string): string => {
  // If it's a CDN URL, convert to local path
  if (videoPath.startsWith(CDN_BASE_URL)) {
    return cdnToLocalPath(videoPath);
  }
  
  // If it's already a local path, return as-is
  if (videoPath.startsWith('/videos/')) {
    return videoPath;
  }
  
  // If it's some other external URL, try to extract filename and make local
  // This is a fallback for edge cases
  const filename = videoPath.split('/').pop();
  return filename ? `/videos/${filename}` : videoPath;
};

/**
 * @deprecated Use getLocalFallback instead. This function name is kept for backwards compatibility.
 * Get local server fallback URL (same as getLocalFallback)
 */
export const getCDNFallback = getLocalFallback;

/**
 * Get full video CDN URL from filename
 * Converts a video filename to the full CloudFront CDN URL for case study full videos
 * 
 * @param filename - Video filename (e.g., "0.  Samsung 2.mp4" or "0.++Samsung+2.mp4")
 * @returns Full CDN URL for the full-video path
 * 
 * @example
 * getFullVideoCDNUrl("0.  Samsung 2.mp4")
 * // Returns: "https://d2qlvyuwpvj5zr.cloudfront.net/obvious-ai/full-video/0.++Samsung+2.mp4"
 * 
 * @example
 * getFullVideoCDNUrl("0.++Samsung+2.mp4")
 * // Returns: "https://d2qlvyuwpvj5zr.cloudfront.net/obvious-ai/full-video/0.++Samsung+2.mp4"
 */
export const getFullVideoCDNUrl = (filename: string): string => {
  // If it's already a full URL, return as-is
  if (filename.startsWith('http://') || filename.startsWith('https://')) {
    return filename;
  }
  
  // Remove any leading path separators or /videos/ prefix
  let cleanFilename = filename.replace(/^\/videos\//, '').replace(/^\//, '');
  
  // If filename already has URL encoding (contains +), use it as-is
  // Otherwise, encode spaces to + (CloudFront style)
  const encodedFilename = cleanFilename.includes('+') 
    ? cleanFilename 
    : encodeURIComponent(cleanFilename).replace(/%20/g, '+');
  
  return `${CDN_BASE_URL}/${CDN_FULL_VIDEO_PATH}/${encodedFilename}`;
};

/**
 * Process video variants (for VideoPlayer quality options)
 * Converts all variant URLs based on environment
 * 
 * @param variants - Quality variants object
 * @returns Processed variants
 */
export const processVideoVariants = (
  variants?: { "480p"?: string; "720p"?: string; "1080p"?: string }
): { "480p"?: string; "720p"?: string; "1080p"?: string } | undefined => {
  if (!variants) return undefined;
  
  const processed: { "480p"?: string; "720p"?: string; "1080p"?: string } = {};
  
  Object.entries(variants).forEach(([quality, url]) => {
    if (url) {
      // Check if it's a full URL or needs processing
      if (url.startsWith('http://') || url.startsWith('https://')) {
        processed[quality as "480p" | "720p" | "1080p"] = url;
      } else {
        // Assume it's a filename for full video
        processed[quality as "480p" | "720p" | "1080p"] = getFullVideoCDNUrl(url);
      }
    }
  });
  
  return processed;
};

