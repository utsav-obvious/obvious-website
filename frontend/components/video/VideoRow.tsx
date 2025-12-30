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

import React, { useRef, useState, useEffect, useMemo } from "react";
import { VideoTile, VideoTileProps } from "./VideoTile";
import { Heading2 } from "@/components/ui/Typography";
import { useResponsive, useTouchDevice } from "@/lib/hooks";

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
   * Horizontal padding for the scroll container
   * @default "var(--space-lg)"
   */
  padding?: string;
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
    padding = "var(--space-lg)",
    onVideoClick,
  }) => {
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const [showLeftFade, setShowLeftFade] = useState(false);
    const [showRightFade, setShowRightFade] = useState(true);
    const [isMounted, setIsMounted] = useState(false); // For SSR safety
    
    // Responsive hooks
    const { isMobile, isTablet, width } = useResponsive();
    const { isTouch, canHover } = useTouchDevice();

    // SSR safety
    useEffect(() => {
      setIsMounted(true);
    }, []);

    // Responsive sizing logic for tiles
    const responsiveTileSize = useMemo(() => {
      if (!isMounted) {
        // SSR defaults - always render as desktop to avoid hydration mismatch
        return {
          width: "300px",
          height: "200px",
          gap: "var(--space-md)",
          padding: "var(--space-lg)",
        };
      }

      // Mobile: Larger tiles for better visibility
      if (isMobile) {
        return {
          width: width < 480 ? "75vw" : "60vw", // Larger tiles on mobile
          height: width < 480 ? "200px" : "220px",
          gap: "var(--space-md)",
          padding: "var(--space-md)",
        };
      }

      // Tablet: Medium tiles
      if (isTablet) {
        return {
          width: "45vw",
          height: "240px",
          gap: "var(--space-lg)",
          padding: "var(--space-lg)",
        };
      }

      // Desktop: Use provided props or defaults
      return {
        width: tileWidth,
        height: containerHeight,
        gap: gap,
        padding: padding,
      };
    }, [isMounted, isMobile, isTablet, width, tileWidth, containerHeight, gap, padding]);

    // Check scroll position to show/hide fade indicators
    const updateFadeVisibility = () => {
      const container = scrollContainerRef.current;
      if (!container) return;

      const { scrollLeft, scrollWidth, clientWidth } = container;
      setShowLeftFade(scrollLeft > 10);
      setShowRightFade(scrollLeft < scrollWidth - clientWidth - 10);
    };

    // Initial fade visibility and scroll listeners
    useEffect(() => {
      updateFadeVisibility();
      const container = scrollContainerRef.current;
      if (container) {
        container.addEventListener("scroll", updateFadeVisibility);
        // Check on resize
        window.addEventListener("resize", updateFadeVisibility);
      }
      return () => {
        if (container) {
          container.removeEventListener("scroll", updateFadeVisibility);
        }
        window.removeEventListener("resize", updateFadeVisibility);
      };
    }, [videos]);

    // Scroll handlers for keyboard navigation
    const scroll = (direction: "left" | "right") => {
      const container = scrollContainerRef.current;
      if (!container) return;

      const scrollAmount = container.clientWidth * 0.75;
      const targetScroll =
        direction === "left"
          ? container.scrollLeft - scrollAmount
          : container.scrollLeft + scrollAmount;

      container.scrollTo({
        left: targetScroll,
        behavior: "smooth",
      });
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
      marginBottom: isMounted && isMobile 
        ? "var(--space-mobile-3xl)" 
        : "var(--z-space-3xl)",
    };

    const titleStyles: React.CSSProperties = {
      marginLeft: isMounted && isMobile 
        ? responsiveTileSize.padding // Match scroll container padding for alignment
        : "var(--space-lg)",
      padding: isMounted && isMobile 
        ? "6px 12px" // Compact padding for mobile: 6px vertical, 12px horizontal
        : "var(--space-sm) var(--space-lg)",
      fontSize: isMounted && isMobile 
        ? "1.125rem" // Direct value for mobile: 18px
        : "var(--font-size-body-lg)",
      fontWeight: 700,
      letterSpacing: isMounted && isMobile ? "0.03em" : "0.05em",
      color: "var(--color-text-primary)",
      textTransform: "uppercase",
      background: "var(--gradient-accent)",
      borderRadius: "var(--radius-md)",
      display: "inline-block",
      boxShadow: "0 4px 20px rgba(228, 87, 46, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)",
      position: "relative",
      cursor: "default",
    };

    const scrollContainerWrapperStyles: React.CSSProperties = {
      position: "relative", // Wrapper for absolute positioning of fade indicators
    };

    const scrollContainerStyles: React.CSSProperties = {
      display: "flex",
      overflowX: "auto",
      overflowY: "hidden",
      scrollSnapType: "x mandatory",
      scrollBehavior: "smooth",
      gap: responsiveTileSize.gap,
      paddingLeft: responsiveTileSize.padding,
      paddingRight: isMounted && isMobile ? "10vw" : "5vw", // Reduced padding to show peek of next tile
      paddingTop: isMounted && isMobile 
        ? "var(--space-mobile-sm)" 
        : "var(--space-sm)",
      paddingBottom: isMounted && isMobile 
        ? "var(--space-mobile-lg)" 
        : "var(--space-md)",
      scrollbarWidth: "none", // Force hide on Firefox
      WebkitOverflowScrolling: "touch",
      scrollPaddingLeft: responsiveTileSize.padding,
    };

    const tileContainerStyles: React.CSSProperties = {
      flex: "0 0 auto",
      width: responsiveTileSize.width,
      scrollSnapAlign: "start",
    };

    const fadeIndicatorStyles: React.CSSProperties = {
      position: "absolute",
      top: 0,
      bottom: 0,
      width: isMounted && isMobile ? "60px" : "100px",
      pointerEvents: "none",
      transition: "opacity 0.3s ease",
      zIndex: 5,
    };

    const titleHoverStyles = `
      .video-row-title {
        position: relative;
        overflow: hidden;
        transition: all var(--transition-standard);
      }
      
      .video-row-title::before {
        content: '';
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: var(--gradient-shimmer);
        transition: left 0.6s ease;
      }
      
      .video-row-title:hover {
        transform: translateX(4px);
        box-shadow: 0 6px 24px rgba(228, 87, 46, 0.4), 
                    0 0 40px rgba(228, 87, 46, 0.2),
                    inset 0 1px 0 rgba(255, 255, 255, 0.2);
      }
      
      .video-row-title:hover::before {
        left: 100%;
      }
    `;

    return (
      <div style={containerStyles}>
        {title && (
          <div style={{ 
            marginBottom: isMounted && isMobile 
              ? "var(--space-mobile-lg)" 
              : "var(--space-xl)" 
          }}>
            <Heading2 className="video-row-title" style={titleStyles}>
              {title}
            </Heading2>
          </div>
        )}
        <div style={scrollContainerWrapperStyles}>
          {/* Left Fade Indicator */}
          {showLeftFade && !isTouch && (
            <div
              style={{
                ...fadeIndicatorStyles,
                left: 0,
                background: "linear-gradient(to right, rgba(11, 11, 11, 0.95), transparent)",
              }}
              aria-hidden="true"
            />
          )}

          {/* Scroll Container */}
          <div
            ref={scrollContainerRef}
            className="video-row-scroll"
            style={scrollContainerStyles}
            onScroll={updateFadeVisibility}
          >
            {/* Video Tiles */}
            {videos.map((video, index) => (
              <div key={video.id || index} style={tileContainerStyles}>
                <VideoTile
                  {...video}
                  containerHeight={responsiveTileSize.height}
                  onClick={() => onVideoClick?.(video, index)}
                />
              </div>
            ))}
          </div>

          {/* Right Fade Indicator */}
          {showRightFade && !isTouch && (
            <div
              style={{
                ...fadeIndicatorStyles,
                right: 0,
                background: "linear-gradient(to left, rgba(11, 11, 11, 0.95), transparent)",
              }}
              aria-hidden="true"
            />
          )}
        </div>

        {/* Custom Scrollbar Styles */}
        <style>{`
          ${titleHoverStyles}
          
          /* Completely hide scrollbar on all devices by default */
          .video-row-scroll::-webkit-scrollbar {
            width: 0 !important;
            height: 0 !important;
            display: none !important;
          }
          .video-row-scroll {
            scrollbar-width: none !important; /* Firefox */
            -ms-overflow-style: none !important; /* IE and Edge */
          }
          
          /* Desktop: Show enhanced scrollbar on hover */
          @media (min-width: 1024px) and (hover: hover) {
            .video-row-scroll:hover::-webkit-scrollbar {
              display: block !important;
              height: 6px !important;
              width: 0 !important;
            }
            .video-row-scroll:hover::-webkit-scrollbar-track {
              background: rgba(255, 255, 255, 0.05) !important;
              border-radius: 3px !important;
              margin: 0 var(--space-lg);
            }
            .video-row-scroll:hover::-webkit-scrollbar-thumb {
              background: rgba(228, 87, 46, 0.7) !important;
              border-radius: 3px !important;
              transition: background 0.2s ease;
            }
            .video-row-scroll:hover::-webkit-scrollbar-thumb:hover {
              background: rgba(228, 87, 46, 0.9) !important;
            }
          }
        `}</style>
      </div>
    );
  }
);

VideoRow.displayName = "VideoRow";

