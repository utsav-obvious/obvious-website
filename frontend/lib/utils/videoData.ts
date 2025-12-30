/**
 * Video Data Utilities
 * 
 * Utilities for accessing video data from homepage video rows.
 * Used to get video information for videos without case studies.
 */

import { VideoRowVideo } from "@/components/video";

// Import video rows data - this should match the structure in app/page.tsx
// We'll need to export this from page.tsx or create a shared data file
export interface VideoData {
  id: string;
  videoUrl: string;
  posterUrl: string;
  title?: string;
  metadata?: {
    tat?: string;
    cost?: number;
    brand?: string;
    impact?: number;
  };
}

/**
 * Get video data by ID from video rows
 * This function searches through all video rows to find a video by its ID
 * 
 * @param videoId - The video ID to search for
 * @param videoRows - Array of video row data
 * @returns Video data if found, null otherwise
 */
export function getVideoById(
  videoId: string,
  videoRows: Array<{ videos: VideoRowVideo[] }>
): VideoData | null {
  for (const row of videoRows) {
    const video = row.videos.find((v) => v.id === videoId);
    if (video) {
      return {
        id: video.id || "",
        videoUrl: video.videoUrl,
        posterUrl: video.posterUrl,
        title: video.title,
        metadata: video.metadata,
      };
    }
  }
  return null;
}

/**
 * Convert tile video filename to full video filename
 * Removes "-tile" suffix and converts to full video format
 * 
 * @param tileUrl - Tile video URL (e.g., "/videos/0.  Samsung 2-tile.mp4")
 * @returns Full video filename (e.g., "0.++Samsung+2.mp4")
 */
export function getFullVideoFilename(tileUrl: string): string {
  // Extract filename from path
  const filename = tileUrl.replace(/^\/videos\//, "");
  
  // Remove "-tile" suffix
  const fullFilename = filename.replace(/-tile\.mp4$/, ".mp4");
  
  // Convert spaces to + (CloudFront encoding)
  // Handle various patterns: spaces, underscores, etc.
  const encodedFilename = fullFilename
    .replace(/\s+/g, "+")
    .replace(/_/g, "+");
  
  return encodedFilename;
}

