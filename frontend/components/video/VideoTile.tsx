/**
 * VideoTile Component
 * 
 * Displays a video tile with poster image, lazy loading, and hover autoplay.
 * Supports multiple aspect ratios with consistent container height.
 * 
 * @component
 * @example
 * <VideoTile
 *   videoUrl="https://cdn.example.com/video.mp4"
 *   posterUrl="/posters/poster.webp"
 *   title="Video Title"
 *   onClick={() => console.log('clicked')}
 * />
 */

"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";

export interface VideoTileProps {
  /**
   * Video URL (CloudFront CDN URL)
   */
  videoUrl: string;
  /**
   * Poster image URL
   */
  posterUrl: string;
  /**
   * Optional video title
   */
  title?: string;
  /**
   * Click handler
   */
  onClick?: () => void;
  /**
   * Aspect ratio (e.g., "16:9", "9:16", "1:1", "4:3")
   * If not provided, will be detected from video
   */
  aspectRatio?: string;
  /**
   * Container height (for consistent row appearance)
   * @default "200px"
   */
  containerHeight?: string;
  /**
   * Object fit mode
   * @default "cover"
   */
  objectFit?: "cover" | "contain";
}

export const VideoTile = React.memo<VideoTileProps>(
  ({
    videoUrl,
    posterUrl,
    title,
    onClick,
    aspectRatio,
    containerHeight = "200px",
    objectFit = "cover",
  }) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const [isInViewport, setIsInViewport] = useState(false);
    const [isHovered, setIsHovered] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [hasError, setHasError] = useState(false);
    const [shouldPlay, setShouldPlay] = useState(false);

    // Intersection Observer for lazy loading
    useEffect(() => {
      const container = containerRef.current;
      if (!container) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setIsInViewport(true);
            }
          });
        },
        {
          rootMargin: "50px", // Start loading 50px before entering viewport
          threshold: 0.1,
        }
      );

      observer.observe(container);

      return () => {
        observer.disconnect();
      };
    }, []);

    // Determine if video should play
    useEffect(() => {
      setShouldPlay(isInViewport && (isHovered || isInViewport));
    }, [isInViewport, isHovered]);

    // Handle video loading and playback
    useEffect(() => {
      const video = videoRef.current;
      if (!video || !shouldPlay || hasError) return;

      const handleCanPlay = () => {
        setIsLoading(false);
        video.play().catch((error) => {
          console.warn("Video autoplay failed:", error);
          setHasError(true);
        });
      };

      const handleError = () => {
        setHasError(true);
        setIsLoading(false);
      };

      const handleLoadStart = () => {
        setIsLoading(true);
      };

      video.addEventListener("canplay", handleCanPlay);
      video.addEventListener("error", handleError);
      video.addEventListener("loadstart", handleLoadStart);

      // Start loading video
      video.load();

      return () => {
        video.removeEventListener("canplay", handleCanPlay);
        video.removeEventListener("error", handleError);
        video.removeEventListener("loadstart", handleLoadStart);
        video.pause();
        video.currentTime = 0;
      };
    }, [shouldPlay, hasError]);

    // Handle hover (desktop only)
    const handleMouseEnter = () => {
      setIsHovered(true);
    };

    const handleMouseLeave = () => {
      setIsHovered(false);
      if (videoRef.current) {
        videoRef.current.pause();
        videoRef.current.currentTime = 0;
      }
    };

    const containerStyles: React.CSSProperties = {
      position: "relative",
      width: "100%",
      height: containerHeight,
      backgroundColor: "var(--color-bg-card)",
      borderRadius: "4px", // Netflix-style: 4px instead of 12px
      overflow: "hidden",
      cursor: onClick ? "pointer" : "default",
      transition: "transform 0.2s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
      transformOrigin: "center",
    };

    const hoverStyles: React.CSSProperties = isHovered
      ? {
          transform: "scale(1.1) translateY(-10px)", // Netflix-style: scale + lift
          zIndex: 10, // Appear above other tiles
          boxShadow: "0 10px 40px rgba(0, 0, 0, 0.8)", // Stronger shadow
        }
      : {};

    const videoStyles: React.CSSProperties = {
      width: "100%",
      height: "100%",
      objectFit: objectFit,
      backgroundColor: "var(--color-bg-primary)",
    };

    return (
      <div
        ref={containerRef}
        style={{ ...containerStyles, ...hoverStyles }}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={onClick}
        role={onClick ? "button" : undefined}
        tabIndex={onClick ? 0 : undefined}
        onKeyDown={(e) => {
          if (onClick && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            onClick();
          }
        }}
        aria-label={title || "Video tile"}
      >
        {/* Poster Image */}
        {!shouldPlay && (
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
            }}
          >
            <Image
              src={posterUrl}
              alt={title || "Video poster"}
              fill
              style={{
                objectFit: objectFit,
              }}
              priority={false}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              unoptimized={posterUrl.startsWith("http")}
            />
          </div>
        )}

        {/* Video Element */}
        {isInViewport && !hasError && (
          <video
            ref={videoRef}
            src={videoUrl}
            muted
            loop
            playsInline
            preload="none"
            style={videoStyles}
            aria-label={title || "Video"}
          />
        )}

        {/* Loading Indicator - More subtle Netflix-style */}
        {isLoading && (
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: "40px",
              height: "40px",
              border: "2px solid rgba(255, 255, 255, 0.3)", // Lighter, more subtle
              borderTopColor: "var(--color-accent-primary)",
              borderRadius: "50%",
              animation: "spin 0.8s linear infinite",
            }}
          >
            <style>{`
              @keyframes spin {
                to { transform: translate(-50%, -50%) rotate(360deg); }
              }
            `}</style>
          </div>
        )}

        {/* Title Overlay - Netflix-style: Show only on hover */}
        {title && (
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              background:
                "linear-gradient(to top, rgba(0, 0, 0, 0.9), transparent)",
              padding: "1rem",
              color: "var(--color-text-primary)",
              fontSize: "var(--font-size-body-sm)",
              fontWeight: 600,
              opacity: isHovered ? 1 : 0, // Netflix-style: only show on hover
              transform: isHovered ? "translateY(0)" : "translateY(10px)",
              transition: "opacity 0.3s ease, transform 0.3s ease",
            }}
          >
            {title}
          </div>
        )}
      </div>
    );
  }
);

VideoTile.displayName = "VideoTile";

