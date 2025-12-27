/**
 * Hero Component (Netflix-Style)
 * 
 * Netflix-style hero section with optional background video/image,
 * gradient overlay, and content positioned at bottom-left.
 * 
 * @component
 * @example
 * <Hero
 *   valueProposition="AI-powered video creation for brands"
 *   credibilityLine="120+ videos delivered for leading brands"
 *   ctaText="View Work"
 *   backgroundVideo="https://cdn.example.com/hero-video.mp4"
 *   backgroundPoster="https://cdn.example.com/hero-poster.jpg"
 * />
 */

"use client";

import React, { useRef, useState, useEffect } from "react";
import { Container, Display, BodyLarge, Button } from "@/components/ui";
import { VideoRow, VideoRowVideo } from "@/components/video/VideoRow";

export interface HeroProps {
  /**
   * One-line value proposition
   */
  valueProposition: string;
  /**
   * One credibility line (logos/metrics)
   */
  credibilityLine: string;
  /**
   * CTA button text
   * @default "View Work"
   */
  ctaText?: string;
  /**
   * CTA click handler
   */
  onCTAClick?: () => void;
  /**
   * CTA link (alternative to onClick)
   */
  ctaLink?: string;
  /**
   * Optional background video URL
   */
  backgroundVideo?: string;
  /**
   * Optional background video poster image
   */
  backgroundPoster?: string;
  /**
   * Optional background image URL (alternative to video)
   */
  backgroundImage?: string;
  /**
   * Optional featured videos to display in Netflix-style row
   */
  featuredVideos?: VideoRowVideo[];
  /**
   * Title for the featured video row
   * @default "Featured Work"
   */
  featuredRowTitle?: string;
  /**
   * Click handler for featured videos
   */
  onFeaturedVideoClick?: (video: VideoRowVideo, index: number) => void;
}

export const Hero = React.memo<HeroProps>(
  ({
    valueProposition,
    credibilityLine,
    ctaText = "View Work",
    onCTAClick,
    ctaLink,
    backgroundVideo,
    backgroundPoster,
    backgroundImage,
    featuredVideos,
    featuredRowTitle = "Featured Work",
    onFeaturedVideoClick,
  }) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [isVideoReady, setIsVideoReady] = useState(false);

    // Handle video loading
    useEffect(() => {
      const video = videoRef.current;
      if (!video || !backgroundVideo) return;

      const handleCanPlay = () => {
        setIsVideoReady(true);
        video.play().catch((error) => {
          console.warn("Hero video autoplay failed:", error);
        });
      };

      video.addEventListener("canplay", handleCanPlay);
      video.load();

      return () => {
        video.removeEventListener("canplay", handleCanPlay);
      };
    }, [backgroundVideo]);

    const handleCTAClick = () => {
      if (onCTAClick) {
        onCTAClick();
      } else if (ctaText === "View Work") {
        // Smooth scroll to featured videos or first video row
        const featuredRow = document.getElementById("hero-featured-videos");
        const firstRow = document.getElementById("video-rows");
        const targetElement = featuredRow || firstRow;
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    };

    const heroStyles: React.CSSProperties = {
      position: "relative",
      width: "100%",
      minHeight: featuredVideos ? "100vh" : "85vh",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      overflow: "hidden",
      backgroundColor: "var(--color-bg-primary)",
    };

    const backgroundVideoStyles: React.CSSProperties = {
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      objectFit: "cover",
      zIndex: 1,
      opacity: isVideoReady ? 1 : 0,
      transition: "opacity 1s ease-in",
    };

    const backgroundImageStyles: React.CSSProperties = {
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      objectFit: "cover",
      zIndex: 1,
    };

    const gradientOverlayStyles: React.CSSProperties = {
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      background: "var(--gradient-overlay-bottom)",
      zIndex: 2,
    };

    const accentGlowStyles: React.CSSProperties = {
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      background: "var(--gradient-radial-spotlight)",
      zIndex: 2,
      opacity: 0.6,
    };

    const contentStyles: React.CSSProperties = {
      position: "relative",
      zIndex: 3,
      width: "100%",
      paddingBottom: featuredVideos ? "var(--space-2xl)" : "var(--z-space-3xl)",
      paddingTop: "var(--z-space-3xl)",
      paddingLeft: "var(--space-2xl)",
      paddingRight: "var(--space-lg)",
    };

    const videoRowContainerStyles: React.CSSProperties = {
      position: "relative",
      zIndex: 3,
      width: "100%",
      paddingBottom: "var(--z-space-2xl)",
    };

    const contentWrapperStyles: React.CSSProperties = {
      maxWidth: "700px",
      textAlign: "left",
    };

    const valuePropStyles: React.CSSProperties = {
      marginBottom: "var(--space-xl)",
      textShadow: "2px 2px 12px rgba(0, 0, 0, 0.9), 0 0 30px rgba(0, 0, 0, 0.5)",
      lineHeight: "1.1",
    };

    const credibilityStyles: React.CSSProperties = {
      color: "var(--color-text-secondary)",
      marginBottom: ctaText ? "var(--space-3xl)" : "var(--space-lg)",
      textShadow: "1px 1px 6px rgba(0, 0, 0, 0.8)",
      fontSize: "var(--font-size-body-lg)",
    };

    const ctaWrapperStyles: React.CSSProperties = {
      display: "flex",
      gap: "var(--space-md)",
      flexWrap: "wrap",
    };
    
    const showCTA = ctaText && !featuredVideos;

    return (
      <section style={heroStyles}>
        {/* Background Video */}
        {backgroundVideo && (
          <>
            {backgroundPoster && !isVideoReady && (
              <img
                src={backgroundPoster}
                alt=""
                style={backgroundImageStyles}
                aria-hidden="true"
              />
            )}
            <video
              ref={videoRef}
              src={backgroundVideo}
              muted
              loop
              playsInline
              autoPlay
              style={backgroundVideoStyles}
              aria-hidden="true"
            />
          </>
        )}

        {/* Background Image (if no video) */}
        {!backgroundVideo && backgroundImage && (
          <img
            src={backgroundImage}
            alt=""
            style={backgroundImageStyles}
            aria-hidden="true"
          />
        )}

        {/* Accent Glow */}
        <div style={accentGlowStyles} aria-hidden="true" />
        
        {/* Gradient Overlay */}
        <div style={gradientOverlayStyles} aria-hidden="true" />

        {/* Content */}
        <Container style={contentStyles}>
          <div style={contentWrapperStyles}>
            <Display style={valuePropStyles}>{valueProposition}</Display>
            <BodyLarge style={credibilityStyles}>{credibilityLine}</BodyLarge>
            {showCTA && (
              <div style={ctaWrapperStyles}>
                {ctaLink ? (
                  <a href={ctaLink} style={{ textDecoration: "none" }}>
                    <Button variant="primary" size="lg">
                      {ctaText}
                    </Button>
                  </a>
                ) : (
                  <Button variant="primary" size="lg" onClick={handleCTAClick}>
                    {ctaText}
                  </Button>
                )}
              </div>
            )}
          </div>
        </Container>

        {/* Featured Video Row */}
        {featuredVideos && featuredVideos.length > 0 && (
          <div id="hero-featured-videos" style={videoRowContainerStyles}>
            <VideoRow
              title={featuredRowTitle}
              videos={featuredVideos}
              containerHeight="280px"
              tileWidth="350px"
              onVideoClick={onFeaturedVideoClick}
            />
          </div>
        )}

        <style>{`
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(40px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}</style>
      </section>
    );
  }
);

Hero.displayName = "Hero";
