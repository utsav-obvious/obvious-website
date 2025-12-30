/**
 * VideoPlayer Component
 * 
 * Full-featured video player for case study pages with progressive loading,
 * connection-aware quality selection, and error handling.
 * 
 * @component
 * @example
 * <VideoPlayer
 *   videoUrl="https://cdn.example.com/video.mp4"
 *   posterUrl="/posters/poster.webp"
 *   variants={{
 *     "480p": "https://cdn.example.com/video-480p.mp4",
 *     "720p": "https://cdn.example.com/video-720p.mp4",
 *     "1080p": "https://cdn.example.com/video-1080p.mp4"
 *   }}
 * />
 */

"use client";

import React, { useRef, useState, useEffect } from "react";
import { getVideoUrl, getLocalFallback, processVideoVariants } from "@/lib/utils";

export interface VideoPlayerVariants {
  "480p"?: string;
  "720p"?: string;
  "1080p"?: string;
}

export interface VideoPlayerProps {
  /**
   * Main video URL (fallback or default quality)
   */
  videoUrl: string;
  /**
   * Poster image URL
   */
  posterUrl: string;
  /**
   * Quality variants (480p, 720p, 1080p)
   */
  variants?: VideoPlayerVariants;
  /**
   * Video title
   */
  title?: string;
  /**
   * Autoplay on load
   * @default false
   */
  autoplay?: boolean;
  /**
   * Show controls
   * @default true
   */
  controls?: boolean;
  /**
   * Preserve aspect ratio (no forced cropping)
   * @default true
   */
  preserveAspectRatio?: boolean;
}

/**
 * Detect connection speed and select appropriate quality
 */
function getConnectionQuality(): "480p" | "720p" | "1080p" {
  if (typeof navigator === "undefined" || !("connection" in navigator)) {
    return "720p"; // Default fallback
  }

  const connection = (navigator as any).connection;
  if (!connection) return "720p";

  const effectiveType = connection.effectiveType;
  const downlink = connection.downlink;

  // Slow connection
  if (effectiveType === "2g" || effectiveType === "slow-2g" || downlink < 1.5) {
    return "480p";
  }

  // Medium connection
  if (effectiveType === "3g" || downlink < 5) {
    return "720p";
  }

  // Fast connection (4g, 5g, wifi)
  return "1080p";
}

export const VideoPlayer = React.memo<VideoPlayerProps>(
  ({
    videoUrl,
    posterUrl,
    variants,
    title,
    autoplay = false,
    controls = true,
    preserveAspectRatio = true,
  }) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [currentQuality, setCurrentQuality] = useState<"480p" | "720p" | "1080p">("720p");
    const [isLoading, setIsLoading] = useState(true);
    const [hasError, setHasError] = useState(false);
    const [showPoster, setShowPoster] = useState(true);
    const [currentSrc, setCurrentSrc] = useState<string>(() => getVideoUrl(videoUrl));
    const [hasTriedFallback, setHasTriedFallback] = useState(false);
    
    // Process variants with local/CDN fallback
    const processedVariants = processVideoVariants(variants);

    // Select initial quality based on connection
    useEffect(() => {
      if (processedVariants) {
        const quality = getConnectionQuality();
        setCurrentQuality(quality);
        const qualityUrl = processedVariants[quality] || getVideoUrl(videoUrl);
        setCurrentSrc(qualityUrl);
      }
    }, [processedVariants, videoUrl]);

    // Handle video loading
    useEffect(() => {
      const video = videoRef.current;
      if (!video) return;

      const handleCanPlay = () => {
        setIsLoading(false);
        setShowPoster(false); // Hide poster when video is ready
        if (autoplay) {
          video.play().catch((error) => {
            console.warn("Video autoplay failed:", error);
          });
        }
      };

      const handleLoadedMetadata = () => {
        // Hide poster as soon as video metadata is loaded
        setShowPoster(false);
      };

      const handleError = () => {
        // Try local server fallback if CDN video fails
        if (!hasTriedFallback && currentSrc !== getLocalFallback(videoUrl)) {
          console.warn("CDN video failed, trying local server fallback...");
          setHasTriedFallback(true);
          setCurrentSrc(getLocalFallback(videoUrl));
          return;
        }
        
        setHasError(true);
        setIsLoading(false);
        setShowPoster(true);
        // Fallback to main videoUrl if variant fails
        const mainUrl = getVideoUrl(videoUrl);
        if (currentSrc !== mainUrl && !hasTriedFallback) {
          setCurrentSrc(mainUrl);
        }
      };

      const handleLoadStart = () => {
        setIsLoading(true);
      };

      const handlePlay = () => {
        setShowPoster(false);
      };

      video.addEventListener("canplay", handleCanPlay);
      video.addEventListener("loadedmetadata", handleLoadedMetadata);
      video.addEventListener("error", handleError);
      video.addEventListener("loadstart", handleLoadStart);
      video.addEventListener("play", handlePlay);

      // Load video
      video.load();

      return () => {
        video.removeEventListener("canplay", handleCanPlay);
        video.removeEventListener("loadedmetadata", handleLoadedMetadata);
        video.removeEventListener("error", handleError);
        video.removeEventListener("loadstart", handleLoadStart);
        video.removeEventListener("play", handlePlay);
      };
    }, [currentSrc, autoplay, videoUrl]);

    // Progressive quality upgrade (start with lower quality, upgrade if connection allows)
    useEffect(() => {
      if (!processedVariants || currentQuality === "1080p") return;

      const video = videoRef.current;
      if (!video || video.readyState < 2) return; // Wait for video to be loaded enough

      // Upgrade quality after initial load if connection is good
      const upgradeQuality = () => {
        const connectionQuality = getConnectionQuality();
        if (connectionQuality !== currentQuality && processedVariants[connectionQuality]) {
          setCurrentQuality(connectionQuality);
          setCurrentSrc(processedVariants[connectionQuality]!);
        }
      };

      // Wait a bit before upgrading to ensure smooth playback
      const timeout = setTimeout(upgradeQuality, 2000);

      return () => clearTimeout(timeout);
    }, [processedVariants, currentQuality]);

    const containerStyles: React.CSSProperties = {
      position: "relative",
      width: "100%",
      backgroundColor: "var(--color-bg-primary)",
      borderRadius: "var(--radius-md)",
      overflow: "hidden",
    };

    const videoStyles: React.CSSProperties = {
      width: "100%",
      height: "auto",
      display: "block",
      position: "relative",
      zIndex: 10, // Ensure video is always on top
      ...(preserveAspectRatio && {
        aspectRatio: "auto",
      }),
    };

    return (
      <div style={containerStyles}>
        {/* Video Element - Use native poster attribute for better control interaction */}
        <video
          ref={videoRef}
          src={currentSrc}
          poster={showPoster ? posterUrl : undefined}
          controls={controls}
          preload="metadata"
          muted={autoplay}
          autoPlay={autoplay}
          playsInline
          style={videoStyles}
          aria-label={title || "Video player"}
        />

        {/* Loading Indicator */}
        {isLoading && !hasError && (
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              zIndex: 1,
              width: "50px",
              height: "50px",
              border: "4px solid var(--color-accent-primary)",
              borderTopColor: "transparent",
              borderRadius: "50%",
              animation: "spin 1s linear infinite",
              pointerEvents: "none", // Don't block video controls
            }}
          >
            <style>{`
              @keyframes spin {
                to { transform: translate(-50%, -50%) rotate(360deg); }
              }
            `}</style>
          </div>
        )}

        {/* Error State */}
        {hasError && (
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              zIndex: 1,
              textAlign: "center",
              color: "var(--color-text-secondary)",
              padding: "var(--space-lg)",
              pointerEvents: "none", // Don't block video controls
            }}
          >
            <p style={{ marginBottom: "var(--space-sm)" }}>
              Failed to load video
            </p>
            <p style={{ fontSize: "var(--font-size-body-sm)" }}>
              Showing poster image instead
            </p>
          </div>
        )}

        {/* Title Overlay (optional) - Positioned to not block controls */}
        {title && !showPoster && (
          <div
            style={{
              position: "absolute",
              bottom: "60px", // Position above video controls (controls are typically ~48px tall)
              left: 0,
              right: 0,
              background:
                "linear-gradient(to top, rgba(0, 0, 0, 0.8), transparent)",
              padding: "var(--space-lg)",
              paddingBottom: "var(--space-xl)",
              color: "var(--color-text-primary)",
              fontSize: "var(--font-size-body)",
              fontWeight: 600,
              zIndex: 1,
              pointerEvents: "none", // Don't block video controls
            }}
          >
            {title}
          </div>
        )}
      </div>
    );
  }
);

VideoPlayer.displayName = "VideoPlayer";

