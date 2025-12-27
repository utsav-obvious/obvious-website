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
      paddingTop: "var(--space-5xl)",
      paddingBottom: "var(--space-5xl)",
      textAlign: "center",
    };

    const textStyles: React.CSSProperties = {
      marginBottom: "var(--space-2xl)",
      maxWidth: "600px",
      margin: "0 auto var(--space-2xl)",
    };

    return (
      <section style={sectionStyles} className={className}>
        <Container>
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

