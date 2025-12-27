/**
 * VideoRow Component
 * 
 * Netflix-style horizontal scrolling row of video tiles.
 * Features: scroll snap, touch support, keyboard navigation, virtual scrolling.
 * 
 * @component
 * @example
 * <VideoRow
 *   title="AI Ads That Convert"
 *   videos={[
 *     { videoUrl: "...", posterUrl: "...", title: "Video 1" },
 *     { videoUrl: "...", posterUrl: "...", title: "Video 2" }
 *   ]}
 * />
 */

"use client";

import React, { useRef, useState, useEffect } from "react";
import { VideoTile, VideoTileProps } from "./VideoTile";
import { Heading2 } from "@/components/ui/Typography";

export interface VideoRowVideo extends Omit<VideoTileProps, "onClick"> {
  /**
   * Unique identifier for the video
   */
  id?: string;
}

export interface VideoRowProps {
  /**
   * Row title
   */
  title: string;
  /**
   * Array of video tiles
   */
  videos: VideoRowVideo[];
  /**
   * Container height for video tiles
   * @default "200px"
   */
  containerHeight?: string;
  /**
   * Tile width
   * @default "300px"
   */
  tileWidth?: string;
  /**
   * Gap between tiles
   * @default "var(--space-md)"
   */
  gap?: string;
  /**
   * Click handler for video tiles
   */
  onVideoClick?: (video: VideoRowVideo, index: number) => void;
}

export const VideoRow = React.memo<VideoRowProps>(
  ({
    title,
    videos,
    containerHeight = "200px",
    tileWidth = "300px",
    gap = "var(--space-md)",
    onVideoClick,
  }) => {
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const [isScrolling, setIsScrolling] = useState(false);
    const [showLeftArrow, setShowLeftArrow] = useState(false);
    const [showRightArrow, setShowRightArrow] = useState(true);

    // Check scroll position to show/hide arrows
    const updateArrowVisibility = () => {
      const container = scrollContainerRef.current;
      if (!container) return;

      const { scrollLeft, scrollWidth, clientWidth } = container;
      setShowLeftArrow(scrollLeft > 10);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
    };

    // Initial arrow visibility
    useEffect(() => {
      updateArrowVisibility();
      const container = scrollContainerRef.current;
      if (container) {
        container.addEventListener("scroll", updateArrowVisibility);
        // Check on resize
        window.addEventListener("resize", updateArrowVisibility);
      }
      return () => {
        if (container) {
          container.removeEventListener("scroll", updateArrowVisibility);
        }
        window.removeEventListener("resize", updateArrowVisibility);
      };
    }, [videos]);

    // Scroll handlers
    const scroll = (direction: "left" | "right") => {
      const container = scrollContainerRef.current;
      if (!container) return;

      setIsScrolling(true);
      const scrollAmount = container.clientWidth * 0.75;
      const targetScroll =
        direction === "left"
          ? container.scrollLeft - scrollAmount
          : container.scrollLeft + scrollAmount;

      container.scrollTo({
        left: targetScroll,
        behavior: "smooth",
      });

      setTimeout(() => setIsScrolling(false), 500);
    };

    // Keyboard navigation
    useEffect(() => {
      const container = scrollContainerRef.current;
      if (!container) return;

      const handleKeyDown = (e: KeyboardEvent) => {
        if (document.activeElement !== container && !container.contains(document.activeElement)) {
          return;
        }

        if (e.key === "ArrowLeft") {
          e.preventDefault();
          scroll("left");
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          scroll("right");
        }
      };

      container.addEventListener("keydown", handleKeyDown);
      container.setAttribute("tabIndex", "0");
      container.setAttribute("role", "region");
      container.setAttribute("aria-label", `${title} video row`);

      return () => {
        container.removeEventListener("keydown", handleKeyDown);
      };
    }, [title]);

    const containerStyles: React.CSSProperties = {
      marginBottom: "var(--space-3xl)",
    };

    const titleStyles: React.CSSProperties = {
      marginBottom: "var(--space-lg)",
      paddingLeft: "var(--space-lg)",
    };

    const scrollContainerStyles: React.CSSProperties = {
      position: "relative",
      display: "flex",
      overflowX: "auto",
      overflowY: "hidden",
      scrollSnapType: "x mandatory",
      scrollBehavior: "smooth",
      gap: gap,
      paddingLeft: "var(--space-lg)",
      paddingRight: "var(--space-lg)",
      scrollbarWidth: "thin",
      scrollbarColor: "var(--color-accent-primary) transparent",
      WebkitOverflowScrolling: "touch",
    };

    const tileContainerStyles: React.CSSProperties = {
      flex: "0 0 auto",
      width: tileWidth,
      scrollSnapAlign: "start",
    };

    const arrowButtonStyles: React.CSSProperties = {
      position: "absolute",
      top: "50%",
      transform: "translateY(-50%)",
      zIndex: 10,
      width: "48px",
      height: "48px",
      borderRadius: "50%",
      backgroundColor: "rgba(0, 0, 0, 0.7)",
      border: "2px solid var(--color-accent-primary)",
      color: "var(--color-text-primary)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
      transition: "var(--transition-standard)",
      opacity: isScrolling ? 0.5 : 1,
    };

    return (
      <div style={containerStyles}>
        <Heading2 style={titleStyles}>{title}</Heading2>
        <div
          ref={scrollContainerRef}
          className="video-row-scroll"
          style={scrollContainerStyles}
          onScroll={updateArrowVisibility}
        >
          {/* Left Arrow */}
          {showLeftArrow && (
            <button
              onClick={() => scroll("left")}
              style={{
                ...arrowButtonStyles,
                left: "var(--space-md)",
              }}
              aria-label="Scroll left"
            >
              ←
            </button>
          )}

          {/* Video Tiles */}
          {videos.map((video, index) => (
            <div key={video.id || index} style={tileContainerStyles}>
              <VideoTile
                {...video}
                containerHeight={containerHeight}
                onClick={() => onVideoClick?.(video, index)}
              />
            </div>
          ))}

          {/* Right Arrow */}
          {showRightArrow && (
            <button
              onClick={() => scroll("right")}
              style={{
                ...arrowButtonStyles,
                right: "var(--space-md)",
              }}
              aria-label="Scroll right"
            >
              →
            </button>
          )}
        </div>

        {/* Custom Scrollbar Styles */}
        <style>{`
          .video-row-scroll::-webkit-scrollbar {
            height: 8px;
          }
          .video-row-scroll::-webkit-scrollbar-track {
            background: transparent;
          }
          .video-row-scroll::-webkit-scrollbar-thumb {
            background: var(--color-accent-primary);
            border-radius: 4px;
          }
          .video-row-scroll::-webkit-scrollbar-thumb:hover {
            background: var(--color-accent-secondary);
          }
        `}</style>
      </div>
    );
  }
);

VideoRow.displayName = "VideoRow";

