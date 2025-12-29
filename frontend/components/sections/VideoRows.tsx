/**
 * Video Rows Container Component
 * 
 * Container for multiple video rows (max 5 rows).
 * Ordered by commercial importance.
 * 
 * @component
 * @example
 * <VideoRows
 *   rows={[
 *     {
 *       title: "AI Ads That Convert",
 *       videos: [...]
 *     }
 *   ]}
 * />
 */

"use client";

import React, { useState, useEffect } from "react";
import { VideoRow, VideoRowVideo } from "@/components/video";
import { useResponsive } from "@/lib/hooks";

export interface VideoRowData {
  /**
   * Row title
   */
  title: string;
  /**
   * Array of videos for this row
   */
  videos: VideoRowVideo[];
  /**
   * Optional container height override
   */
  containerHeight?: string;
  /**
   * Optional tile width override
   */
  tileWidth?: string;
}

export interface VideoRowsProps {
  /**
   * Array of video row data (max 5 rows)
   */
  rows: VideoRowData[];
  /**
   * Click handler for video tiles
   */
  onVideoClick?: (video: VideoRowVideo, rowIndex: number, videoIndex: number) => void;
  /**
   * Optional custom className
   */
  className?: string;
}

export const VideoRows = React.memo<VideoRowsProps>(
  ({ rows, onVideoClick, className = "" }) => {
    const { isMobile, isTablet } = useResponsive();
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
      setIsMounted(true);
    }, []);

    const containerStyles: React.CSSProperties = {
      position: "relative",
      paddingTop: isMounted && isMobile 
        ? "var(--space-mobile-3xl)" 
        : isMounted && isTablet 
          ? "var(--space-2xl)" 
          : "var(--z-space-3xl)",
      paddingBottom: isMounted && isMobile 
        ? "var(--space-mobile-3xl)" 
        : isMounted && isTablet 
          ? "var(--space-2xl)" 
          : "var(--z-space-3xl)",
      background: "transparent", // Allow page-level gradients to show through
    };

    const ambientGlowStyles: React.CSSProperties = {
      position: "absolute",
      top: "20%",
      left: "50%",
      transform: "translateX(-50%)",
      width: isMounted && isMobile ? "95%" : "80%",
      height: isMounted && isMobile ? "70%" : "60%",
      background: "var(--gradient-radial-glow)",
      opacity: isMounted && isMobile ? 0.2 : 0.25, // Slightly reduced on mobile
      pointerEvents: "none",
      filter: isMounted && isMobile ? "blur(60px)" : "blur(80px)",
      zIndex: 0,
    };

    const handleVideoClick = (
      video: VideoRowVideo,
      rowIndex: number,
      videoIndex: number
    ) => {
      onVideoClick?.(video, rowIndex, videoIndex);
      // Navigate to case study page if video has a slug
      if (video.id) {
        // You can implement navigation logic here
        // window.location.href = `/work/${video.id}`;
      }
    };

    return (
      <section
        id="video-rows"
        style={containerStyles}
        className={className}
      >
        <div style={ambientGlowStyles} aria-hidden="true" />
        <div style={{ position: "relative", zIndex: 1 }}>
          {rows.map((row, rowIndex) => (
            <VideoRow
              key={rowIndex}
              title={row.title}
              videos={row.videos}
              containerHeight={row.containerHeight}
              tileWidth={row.tileWidth}
              onVideoClick={(video, videoIndex) =>
                handleVideoClick(video, rowIndex, videoIndex)
              }
            />
          ))}
        </div>
      </section>
    );
  }
);

VideoRows.displayName = "VideoRows";

