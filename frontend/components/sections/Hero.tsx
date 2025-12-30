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
      // Mobile: Fit hero content + 2x2 grid in one viewport
      ...(isMounted && isMobile && featuredVideos && {
        minHeight: "100vh", // Force viewport height
        maxHeight: "100vh", // Prevent overflow
        paddingTop: "var(--space-xl)", // 32px - Enough to show background video
        paddingBottom: "var(--space-sm)", // 8px - Minimal bottom padding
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
          paddingBottom: featuredVideos ? "var(--space-sm)" : "var(--space-mobile-2xl)", // Minimal spacing before video grid (8px)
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
      // Mobile: Fixed flex-basis with responsive bottom padding to anchor grid
      flex: isMounted && isMobile ? "0 0 auto" : "initial",
      paddingBottom: isMounted && isMobile 
        ? "clamp(60px, 12vh, 100px)" // Responsive: 60px-100px based on viewport height
        : "var(--space-xl)",
    };

    const contentWrapperStyles: React.CSSProperties = {
      maxWidth: "700px",
      textAlign: "left",
    };

    // Phase 2: Fluid typography for hero text
    // Uses CSS variables for automatic scaling
    // Use isMounted to prevent hydration mismatch
    const valuePropStyles: React.CSSProperties = {
      marginBottom: (isMounted && isMobile && featuredVideos) 
        ? "var(--space-sm)" // Reduced to 8px when videos present to save space
        : (isMounted && isMobile) 
          ? "var(--space-md)" 
          : "var(--space-lg)",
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
      marginBottom: (isMounted && isMobile && featuredVideos)
        ? "0" // No bottom margin when videos present - spacing handled by content padding
        : ctaText 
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
              // Mobile: Show first 4+ videos (9:16) in horizontally scrollable row, other videos in 2-column grid below
              (() => {
                const topRowVideos = featuredVideos.slice(0, 4); // First 4 videos for top row (9:16)
                const otherVideos = featuredVideos.slice(4, 6); // Next 2 videos for bottom row (16:9)
                
                // Show top row with 9:16 videos (horizontally scrollable) and bottom row with 16:9 videos
                if (topRowVideos.length > 0) {
                  return (
                    <div style={{
                      width: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '10px',
                      padding: '0 12px',
                      maxWidth: '100%',
                      boxSizing: 'border-box',
                    }}>
                      {/* Top Row: 4+ videos (9:16) - Horizontally scrollable */}
                      <div style={{
                        display: 'flex',
                        overflowX: 'auto',
                        overflowY: 'hidden',
                        scrollSnapType: 'x mandatory',
                        scrollBehavior: 'smooth',
                        gap: '10px',
                        paddingTop: '8px',
                        paddingBottom: '8px',
                        scrollbarWidth: 'none', // Hide scrollbar on Firefox
                        WebkitOverflowScrolling: 'touch',
                        msOverflowStyle: 'none', // Hide scrollbar on IE/Edge
                      }}>
                        <style>{`
                          div::-webkit-scrollbar {
                            display: none; /* Hide scrollbar on Chrome/Safari */
                          }
                        `}</style>
                        {topRowVideos.map((video, index) => (
                          <div
                            key={video.id || index}
                            style={{
                              flex: '0 0 auto',
                              width: 'calc((100vw - 48px) * 0.35)', // 35% of viewport width minus padding
                              minWidth: '120px', // Minimum width for very small screens
                              maxWidth: '160px', // Maximum width to keep cards compact
                              aspectRatio: '9/16', // 9:16 portrait format
                              overflow: 'hidden',
                              borderRadius: 'var(--radius-md)',
                              scrollSnapAlign: 'start',
                            }}
                          >
                            <VideoTile
                              {...video}
                              containerHeight="100%"
                              aspectRatio="9:16"
                              onClick={() => onFeaturedVideoClick?.(video, index)}
                            />
                          </div>
                        ))}
                      </div>
                      
                      {/* Bottom Row: 2 other videos (16:9) side by side */}
                      {otherVideos.length > 0 && (
                        <div style={{
                          display: 'grid',
                          gridTemplateColumns: '1fr 1fr',
                          gap: '10px',
                          width: '100%',
                        }}>
                          {otherVideos.map((video, index) => (
                            <div
                              key={video.id || index + 4}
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
                                onClick={() => onFeaturedVideoClick?.(video, index + 4)}
                              />
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }
                
                // Default: 2x2 Grid Layout (4 videos, 16:9)
                return (
                  <div style={{
                    width: '100%',
                  }}>
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: '10px', // Slightly reduced gap to 10px for more space
                      padding: '0 12px', // Horizontal padding only
                      maxWidth: '100%',
                      boxSizing: 'border-box',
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
                  </div>
                );
              })()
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

