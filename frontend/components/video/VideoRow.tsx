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
// Removed Heading2 import - using custom Netflix-style title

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
    const [isMobile, setIsMobile] = useState(false);

    // Detect mobile for responsive padding
    useEffect(() => {
      const checkMobile = () => {
        setIsMobile(window.innerWidth < 768);
      };
      checkMobile();
      window.addEventListener("resize", checkMobile);
      return () => window.removeEventListener("resize", checkMobile);
    }, []);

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
      marginBottom: "3rem", // Netflix-style: More spacing between rows
    };

    // Responsive padding: 4% on desktop, 16px on mobile
    const titlePadding = isMobile ? "16px" : "4%";
    const scrollPadding = isMobile ? "16px" : "4%";
    
    const titleStyles: React.CSSProperties = {
      fontSize: "1.4rem", // Netflix-style: Smaller than H2 (1.4rem vs 2rem)
      fontWeight: 600,
      letterSpacing: "-0.01em", // Tighter letter spacing
      lineHeight: 1.2,
      marginBottom: "1rem",
      paddingLeft: titlePadding, // Netflix-style: Responsive padding
      color: "var(--color-text-primary)",
    };
    
    const scrollContainerStyles: React.CSSProperties = {
      position: "relative",
      display: "flex",
      overflowX: "auto",
      overflowY: "hidden",
      scrollSnapType: "x mandatory",
      scrollBehavior: "smooth",
      gap: "0.5rem", // Netflix-style: Tighter spacing (0.5rem instead of 1rem)
      paddingLeft: scrollPadding, // Netflix-style: Match title padding
      paddingRight: scrollPadding,
      scrollPaddingLeft: scrollPadding, // Match scroll padding with title padding
      scrollbarWidth: "none", // Netflix-style: Hide scrollbar
      msOverflowStyle: "none", // Hide scrollbar in IE/Edge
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
        <h2 style={titleStyles}>{title}</h2>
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
                left: scrollPadding,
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
                right: scrollPadding,
              }}
              aria-label="Scroll right"
            >
              →
            </button>
          )}
        </div>

        {/* Netflix-style: Hide scrollbar completely */}
        <style>{`
          .video-row-scroll::-webkit-scrollbar {
            display: none; /* Netflix-style: Completely hide scrollbar */
          }
        `}</style>
      </div>
    );
  }
);

VideoRow.displayName = "VideoRow";

