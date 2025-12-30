/**
 * Case Study CTA Component
 * Client component for case study page CTA section
 */

"use client";

import React from "react";
import Link from "next/link";
import { Button, Typography } from "@/components/ui";

export interface CaseStudyCTAProps {
  /**
   * CTA title
   */
  title?: string;
  /**
   * CTA description
   */
  description?: string;
  /**
   * Primary CTA text
   * @default "Book a Call"
   */
  primaryCTA?: string;
  /**
   * Secondary CTA text
   * @default "View More Work"
   */
  secondaryCTA?: string;
  /**
   * Primary CTA click handler
   */
  onPrimaryClick?: () => void;
}

export const CaseStudyCTA: React.FC<CaseStudyCTAProps> = ({
  title = "Ready to create your AI video?",
  description = "Let's discuss how we can help you create engaging video content that converts.",
  primaryCTA = "Book a Call",
  secondaryCTA = "View More Work",
  onPrimaryClick,
}) => {
  return (
    <section
      style={{
        maxWidth: "700px",
        margin: "0 auto",
        textAlign: "center",
        padding: "var(--space-3xl)",
        background: "var(--gradient-glass-card)",
        borderRadius: "var(--radius-lg)",
        border: "1px solid rgba(255, 255, 255, 0.08)",
        boxShadow: "var(--shadow-elevated)",
      }}
    >
      <Typography
        variant="h2"
        style={{
          marginBottom: "var(--space-md)",
        }}
      >
        {title}
      </Typography>
      <Typography
        variant="body"
        style={{
          marginBottom: "var(--space-2xl)",
          color: "var(--color-text-secondary)",
        }}
      >
        {description}
      </Typography>
      <div
        style={{
          display: "flex",
          gap: "var(--space-md)",
          justifyContent: "center",
          flexWrap: "wrap",
        }}
      >
        <Button
          variant="primary"
          size="lg"
          onClick={onPrimaryClick || (() => {
            // TODO: Add contact/booking functionality
            console.log("Book a call clicked");
          })}
        >
          {primaryCTA}
        </Button>
        <Link
          href="/"
          style={{
            textDecoration: "none",
          }}
        >
          <div
            style={{
              fontFamily: "var(--font-inter)",
              fontWeight: 600,
              fontSize: "var(--font-size-body-lg)",
              padding: "1rem 2.5rem",
              borderRadius: "var(--radius-md)",
              background: "transparent",
              color: "var(--color-accent-primary)",
              border: "2px solid var(--color-accent-primary)",
              textTransform: "uppercase",
              letterSpacing: "var(--letter-spacing-button)",
              cursor: "pointer",
              transition: "all var(--transition-standard)",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {secondaryCTA}
          </div>
        </Link>
      </div>
    </section>
  );
};

