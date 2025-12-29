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
import { Container, Display, BodyLarge, Button, RotatingText } from "@/components/ui";
import { VideoRow, VideoRowVideo } from "@/components/video/VideoRow";
import { VideoTile } from "@/components/video/VideoTile";
import { useResponsive, getResponsiveTileSize } from "@/lib/hooks";

export interface HeroProps {
  /**
   * One-line value proposition (supports {rotate} placeholder for rotating text)
   */
  valueProposition: string;
  /**
   * Array of texts to rotate through (optional, for rotating text effect)
   */
  rotatingTexts?: string[];
  /**
   * One credibility line (logos/metrics) - optional
   */
  credibilityLine?: string;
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
   * Click handler for featured videos
   */
  onFeaturedVideoClick?: (video: VideoRowVideo, index: number) => void;
}

export const Hero = React.memo<HeroProps>(
  ({
    valueProposition,
    rotatingTexts,
    credibilityLine,
    ctaText = "View Work",
    onCTAClick,
    ctaLink,
    backgroundVideo,
    backgroundPoster,
    backgroundImage,
    featuredVideos,
    onFeaturedVideoClick,
  }) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [isVideoReady, setIsVideoReady] = useState(false);
    const [isMounted, setIsMounted] = useState(false);
    
    // Phase 2: Responsive hooks
    const { isMobile, isTablet, width } = useResponsive();
    const responsiveTileSize = getResponsiveTileSize(width);

    // Fix hydration mismatch: Only apply responsive styles after mount
    useEffect(() => {
      setIsMounted(true);
    }, []);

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
        // Smooth scroll to hero featured videos or first video row
        const heroVideos = document.getElementById("hero-featured-videos");
        const firstRow = document.getElementById("video-rows");
        const targetElement = heroVideos || firstRow;
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    };

    // Phase 2: Responsive hero height
    // Mobile: auto with proper min-height, Desktop: 100vh
    // Use isMounted to prevent hydration mismatch
    const getHeroHeight = () => {
      if (!isMounted) {
        // SSR: Use default desktop values
        return featuredVideos ? "100vh" : "65vh";
      }
      if (featuredVideos) {
        // Mobile: auto (natural height) with minHeight, Desktop: full viewport
        return isMobile ? "auto" : "100vh";
      }
      return isMobile ? "60vh" : "65vh";
    };

    const heroStyles: React.CSSProperties = {
      position: "relative",
      width: "100%",
      minHeight: getHeroHeight(),
      // Add extra min-height for mobile when videos are present
      ...(isMounted && isMobile && featuredVideos && {
        minHeight: "100vh",
        paddingTop: "var(--space-3xl)", // Add top padding for better spacing
      }),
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

    // Phase 2: Responsive padding/spacing
    // Mobile: Reduced padding (16px)
    // Tablet: Medium padding (24px)
    // Desktop: Full padding (48px/24px)
    // Use isMounted to prevent hydration mismatch
    const getContentPadding = () => {
      if (!isMounted) {
        // SSR: Use default desktop values
        return {
          paddingBottom: featuredVideos ? "var(--space-md)" : "var(--z-space-2xl)",
          paddingTop: featuredVideos ? "0" : "var(--z-space-3xl)",
          paddingLeft: "var(--space-2xl)",
          paddingRight: "var(--space-lg)",
        };
      }
      if (isMobile) {
        return {
          paddingBottom: featuredVideos ? "var(--space-xl)" : "var(--space-mobile-2xl)", // Increased spacing before video grid
          paddingTop: featuredVideos ? "0" : "var(--space-mobile-3xl)",
          paddingLeft: "var(--space-md)",
          paddingRight: "var(--space-md)",
        };
      }
      if (isTablet) {
        return {
          paddingBottom: featuredVideos ? "var(--space-md)" : "var(--space-2xl)",
          paddingTop: featuredVideos ? "0" : "var(--space-3xl)",
          paddingLeft: "var(--space-xl)",
          paddingRight: "var(--space-lg)",
        };
      }
      return {
        paddingBottom: featuredVideos ? "var(--space-md)" : "var(--z-space-2xl)",
        paddingTop: featuredVideos ? "0" : "var(--z-space-3xl)",
        paddingLeft: "var(--space-2xl)",
        paddingRight: "var(--space-lg)",
      };
    };

    const contentStyles: React.CSSProperties = {
      position: "relative",
      zIndex: 3,
      width: "100%",
      ...getContentPadding(),
    };

    const videoRowContainerStyles: React.CSSProperties = {
      position: "relative",
      zIndex: 3,
      width: "100%",
      paddingBottom: "var(--space-xl)",
    };

    const contentWrapperStyles: React.CSSProperties = {
      maxWidth: "700px",
      textAlign: "left",
    };

    // Phase 2: Fluid typography for hero text
    // Uses CSS variables for automatic scaling
    // Use isMounted to prevent hydration mismatch
    const valuePropStyles: React.CSSProperties = {
      marginBottom: (isMounted && isMobile) ? "var(--space-md)" : "var(--space-lg)",
      textShadow: (isMounted && isMobile)
        ? "2px 2px 16px rgba(0, 0, 0, 0.95), 0 0 40px rgba(0, 0, 0, 0.7)" // Stronger shadow on mobile
        : "2px 2px 12px rgba(0, 0, 0, 0.9), 0 0 30px rgba(0, 0, 0, 0.5)",
      lineHeight: "1.1",
      fontSize: "var(--font-size-display-fluid)", // Fluid typography
      letterSpacing: (isMounted && isMobile) 
        ? "var(--letter-spacing-display-mobile)" 
        : "var(--letter-spacing-display)",
    };

    const credibilityStyles: React.CSSProperties = {
      color: "var(--color-text-secondary)",
      marginBottom: ctaText 
        ? ((isMounted && isMobile) ? "var(--space-lg)" : "var(--space-xl)") 
        : ((isMounted && isMobile) ? "var(--space-md)" : "var(--space-lg)"),
      textShadow: "1px 1px 6px rgba(0, 0, 0, 0.8)",
      fontSize: (isMounted && isMobile) ? "var(--font-size-body)" : "var(--font-size-body-lg)",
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

        {/* Spacer for top area when videos present */}
        {featuredVideos && <div style={{ flex: 1 }} />}

        {/* Content - Netflix style: left side, bottom */}
        <Container style={contentStyles}>
          <div style={contentWrapperStyles}>
            <Display style={valuePropStyles}>
              {rotatingTexts && rotatingTexts.length > 0 ? (
                <>
                  {valueProposition.split("{rotate}")[0]}
                  <RotatingText texts={rotatingTexts} interval={2500} />
                  {valueProposition.split("{rotate}")[1]}
                </>
              ) : (
                valueProposition
              )}
            </Display>
            {credibilityLine && (
              <BodyLarge style={credibilityStyles}>{credibilityLine}</BodyLarge>
            )}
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

        {/* Featured Video Row - No title */}
        {/* Phase 2: Mobile: 2x2 grid, Desktop: Horizontal scroll */}
        {featuredVideos && featuredVideos.length > 0 && (
          <div id="hero-featured-videos" style={videoRowContainerStyles}>
            {isMounted && isMobile ? (
              // Mobile: 2x2 Grid Layout
              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '16px', // Increased from 12px for better visual separation
                padding: responsiveTileSize.padding,
                maxWidth: '100%',
              }}>
                {featuredVideos.slice(0, 4).map((video, index) => (
                  <div
                    key={video.id || index}
                    style={{
                      width: '100%',
                      aspectRatio: '16/9',
                      overflow: 'hidden',
                      borderRadius: 'var(--radius-md)',
                    }}
                  >
                    <VideoTile
                      {...video}
                      containerHeight="100%"
                      onClick={() => onFeaturedVideoClick?.(video, index)}
                    />
                  </div>
                ))}
              </div>
            ) : (
              // Desktop: Horizontal Scroll (SSR default)
              <VideoRow
                title=""
                videos={featuredVideos}
                containerHeight={isMounted ? responsiveTileSize.height : "220px"}
                tileWidth={isMounted ? responsiveTileSize.width : "280px"}
                gap={isMounted ? responsiveTileSize.gap : "24px"}
                padding={isMounted ? responsiveTileSize.padding : "24px"}
                onVideoClick={onFeaturedVideoClick}
              />
            )}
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

