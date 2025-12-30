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
import { useTouchDevice, useConnectionAware } from "@/lib/hooks";
import { getVideoUrl, getLocalFallback } from "@/lib/utils";
import VideoMetadataComponent, { VideoMetadata } from "./VideoMetadata";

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
  /**
   * Optional metadata to display below video
   */
  metadata?: VideoMetadata;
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
    metadata,
  }) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const [isInViewport, setIsInViewport] = useState(false);
    const [isHovered, setIsHovered] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [hasError, setHasError] = useState(false);
    const [shouldPlay, setShouldPlay] = useState(false);
    const [isTapped, setIsTapped] = useState(false);
    
    // Video URL with local/CDN fallback
    const [currentVideoUrl, setCurrentVideoUrl] = useState<string>(() => getVideoUrl(videoUrl));
    const [hasTriedFallback, setHasTriedFallback] = useState(false);
    
    // Phase 4: Touch device and connection detection
    const { isTouch, canHover } = useTouchDevice();
    const { getVideoQuality, isSlowConnection } = useConnectionAware();

    // Phase 4: Optimized Intersection Observer for lazy loading
    // Connection-aware rootMargin
    useEffect(() => {
      const container = containerRef.current;
      if (!container) return;

      // Adjust loading distance based on connection speed
      const loadingMargin = isSlowConnection ? "20px" : "100px";

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setIsInViewport(true);
            } else {
              // Unload video when far out of viewport to save memory
              setIsInViewport(false);
              setShouldPlay(false);
              if (videoRef.current) {
                videoRef.current.pause();
                videoRef.current.currentTime = 0;
              }
            }
          });
        },
        {
          rootMargin: loadingMargin, // Connection-aware loading distance
          threshold: 0.1,
        }
      );

      observer.observe(container);

      return () => {
        observer.disconnect();
      };
    }, [isSlowConnection]);

    // Autoplay on all devices when video enters viewport
    // Netflix-style autoplay for both mobile and desktop
    useEffect(() => {
      // All devices: autoplay when in viewport
      setShouldPlay(isInViewport);
    }, [isInViewport]);

    // Phase 4: Handle video loading and playback with error fallback
    useEffect(() => {
      const video = videoRef.current;
      if (!video || !shouldPlay || hasError) return;

      const handleCanPlay = () => {
        setIsLoading(false);
        video.play().catch((error) => {
          console.warn("Video autoplay failed:", error);
          // Phase 4: Fallback to poster on error
          setHasError(true);
          setShouldPlay(false);
        });
      };

      const handleError = () => {
        // Try local server fallback if CDN video fails
        if (!hasTriedFallback && currentVideoUrl !== getLocalFallback(videoUrl)) {
          console.warn("CDN video failed, trying local server fallback...");
          setHasTriedFallback(true);
          setCurrentVideoUrl(getLocalFallback(videoUrl));
          return;
        }
        
        // Phase 4: Error fallback - show poster (after local fallback attempt)
        console.warn("Video loading error (both CDN and local failed), falling back to poster");
        setHasError(true);
        setIsLoading(false);
        setShouldPlay(false);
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

    // Phase 4: Handle hover (desktop only)
    const handleMouseEnter = () => {
      if (canHover && !isTouch) {
        setIsHovered(true);
      }
    };

    const handleMouseLeave = () => {
      if (canHover && !isTouch) {
        setIsHovered(false);
        if (videoRef.current) {
          videoRef.current.pause();
          videoRef.current.currentTime = 0;
        }
      }
    };

    // Phase 4: Handle touch interactions
    const handleTouchStart = (e: React.TouchEvent) => {
      if (isTouch) {
        // Prevent default to avoid triggering mouse events
        e.stopPropagation();
        setIsTapped(true);
        
        // Auto-stop after 3 seconds
        setTimeout(() => {
          setIsTapped(false);
          if (videoRef.current) {
            videoRef.current.pause();
            videoRef.current.currentTime = 0;
          }
        }, 3000);
      }
    };

    const handleTouchEnd = () => {
      // Keep tapped state for the duration set in handleTouchStart
    };

    const containerStyles: React.CSSProperties = {
      position: "relative",
      width: "100%",
      height: containerHeight,
      background: "var(--gradient-glass-card)",
      borderRadius: metadata ? "var(--radius-md) var(--radius-md) 0 0" : "var(--radius-md)",
      border: "1px solid rgba(255, 255, 255, 0.08)",
      borderBottom: metadata ? "none" : "1px solid rgba(255, 255, 255, 0.08)",
      boxShadow: "var(--shadow-soft)",
      overflow: "hidden",
      cursor: onClick ? "pointer" : "default",
      transition: "all var(--transition-standard)",
    };

    // Phase 4: Hover and tap feedback styles
    const interactionStyles: React.CSSProperties = (isHovered || isTapped)
      ? {
          border: "1px solid var(--color-accent-primary)",
          boxShadow: "0 8px 32px rgba(228, 87, 46, 0.3), 0 0 40px rgba(228, 87, 46, 0.15)",
          transform: isTouch ? "scale(0.98)" : "translateY(-4px)", // Scale on touch, lift on hover
        }
      : {};
    
    // Phase 4: Active state for tap feedback
    const [isActive, setIsActive] = useState(false);
    const activeStyles: React.CSSProperties = isActive && isTouch
      ? {
          transform: "scale(0.95)",
          transition: "transform 0.1s ease",
        }
      : {};

    const gradientOverlayStyles: React.CSSProperties = {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: "var(--gradient-overlay)",
      opacity: isHovered ? 0.3 : 0.5,
      transition: "opacity var(--transition-standard)",
      pointerEvents: "none",
      zIndex: 1,
    };

    const videoStyles: React.CSSProperties = {
      width: "100%",
      height: "100%",
      objectFit: objectFit,
      backgroundColor: "var(--color-bg-primary)",
    };

    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
        }}
      >
        {/* Video Tile Container */}
        <div
          ref={containerRef}
          style={{ ...containerStyles, ...interactionStyles, ...activeStyles }}
          onMouseEnter={canHover ? handleMouseEnter : undefined}
          onMouseLeave={canHover ? handleMouseLeave : undefined}
          onTouchStart={isTouch ? handleTouchStart : undefined}
          onTouchEnd={isTouch ? handleTouchEnd : undefined}
          onTouchStartCapture={() => isTouch && setIsActive(true)}
          onTouchEndCapture={() => isTouch && setIsActive(false)}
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
        {/* Phase 4: Poster Image - Always show as fallback */}
        {(!shouldPlay || hasError) && (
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

        {/* Phase 4: Video Element with connection-aware loading */}
        {isInViewport && !hasError && (
          <video
            ref={videoRef}
            src={currentVideoUrl}
            muted
            loop
            playsInline
            preload={isSlowConnection ? "none" : "metadata"} // Connection-aware preload
            style={videoStyles}
            aria-label={title || "Video"}
            // iOS Safari specific attributes
            webkit-playsinline="true"
            x-webkit-airplay="allow"
          />
        )}

        {/* Gradient Overlay */}
        <div style={gradientOverlayStyles} aria-hidden="true" />

        {/* Loading Indicator */}
        {isLoading && (
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: "40px",
              height: "40px",
              border: "3px solid var(--color-accent-primary)",
              borderTopColor: "transparent",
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

        {/* Logo Badge - Top Right Corner */}
        <div
          style={{
            position: "absolute",
            top: "var(--space-sm)",
            right: "var(--space-sm)",
            width: "36px",
            height: "36px",
            zIndex: 20,
            background: "var(--gradient-glass-card)",
            backdropFilter: "blur(12px)",
            borderRadius: "var(--radius-sm)",
            padding: "var(--space-xs)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: 0.9,
            transition: "var(--transition-standard)",
            boxShadow: "0 2px 12px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1)",
            border: "1px solid rgba(255, 255, 255, 0.05)",
          }}
          className="video-tile-logo"
        >
          <Image
            src="/logos/indiviual-logo.png"
            alt="Obvious AI"
            width={24}
            height={24}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
            }}
            priority={false}
          />
        </div>

        {/* Title Overlay (optional) */}
        {title && (
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              background: "var(--gradient-overlay-bottom)",
              padding: "var(--space-md)",
              color: "var(--color-text-primary)",
              fontSize: "var(--font-size-body-sm)",
              fontWeight: 600,
              zIndex: 15,
            }}
          >
            {title}
          </div>
        )}

        {/* Logo Hover Styles */}
        <style>{`
          .video-tile-logo:hover {
            opacity: 1;
            transform: scale(1.1);
          }
        `}</style>
        </div>

        {/* Metadata Component (optional) */}
        {metadata && (
          <VideoMetadataComponent
            tat={metadata.tat}
            cost={metadata.cost}
            brand={metadata.brand}
            brandLogo={metadata.brandLogo}
            impact={metadata.impact}
          />
        )}
      </div>
    );
  }
);

VideoTile.displayName = "VideoTile";

