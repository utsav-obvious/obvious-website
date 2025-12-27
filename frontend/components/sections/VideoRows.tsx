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

import React from "react";
import { VideoRow, VideoRowVideo } from "@/components/video";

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
    const containerStyles: React.CSSProperties = {
      paddingTop: "var(--space-5xl)",
      paddingBottom: "var(--space-5xl)",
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
      </section>
    );
  }
);

VideoRows.displayName = "VideoRows";

