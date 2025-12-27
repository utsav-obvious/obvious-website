/**
 * Mid-Page CTA Component
 * 
 * Soft conversion CTA placed after 1-2 video rows.
 * One intent-based line and one CTA button.
 * 
 * @component
 * @example
 * <MidPageCTA
 *   text="Ready to see what we can create for you?"
 *   ctaText="Book a Call"
 *   ctaLink="/contact"
 * />
 */

import React from "react";
import Link from "next/link";
import { Container, Heading2, Button } from "@/components/ui";

export interface MidPageCTAProps {
  /**
   * Intent-based line
   */
  text: string;
  /**
   * CTA button text
   * @default "Book a Call"
   */
  ctaText?: string;
  /**
   * CTA link
   * @default "/contact"
   */
  ctaLink?: string;
  /**
   * Optional custom className
   */
  className?: string;
}

export const MidPageCTA = React.memo<MidPageCTAProps>(
  ({
    text,
    ctaText = "Book a Call",
    ctaLink = "/contact",
    className = "",
  }) => {
    const sectionStyles: React.CSSProperties = {
      position: "relative",
      paddingTop: "var(--space-5xl)",
      paddingBottom: "var(--space-5xl)",
      textAlign: "center",
      background: "var(--gradient-section-premium)",
      borderRadius: "var(--radius-lg)",
      margin: "var(--space-5xl) var(--space-lg)",
      border: "1px solid rgba(228, 87, 46, 0.2)",
      boxShadow: "var(--shadow-medium), 0 0 60px rgba(228, 87, 46, 0.1)",
      overflow: "hidden",
    };

    const glowStyles: React.CSSProperties = {
      position: "absolute",
      top: "50%",
      left: "50%",
      transform: "translate(-50%, -50%)",
      width: "150%",
      height: "150%",
      background: "var(--gradient-radial-glow)",
      opacity: 0.4,
      pointerEvents: "none",
      zIndex: 0,
    };

    const contentWrapperStyles: React.CSSProperties = {
      position: "relative",
      zIndex: 1,
    };

    const textStyles: React.CSSProperties = {
      marginBottom: "var(--space-2xl)",
      maxWidth: "600px",
      margin: "0 auto var(--space-2xl)",
      color: "var(--color-text-primary)",
      textShadow: "0 2px 8px rgba(0, 0, 0, 0.3)",
    };

    return (
      <section style={sectionStyles} className={className}>
        <div style={glowStyles} aria-hidden="true" />
        <Container style={contentWrapperStyles}>
          <Heading2 style={textStyles}>{text}</Heading2>
          <Link href={ctaLink} style={{ textDecoration: "none" }}>
            <Button variant="primary" size="lg">
              {ctaText}
            </Button>
          </Link>
        </Container>
      </section>
    );
  }
);

MidPageCTA.displayName = "MidPageCTA";

