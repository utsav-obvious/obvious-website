/**
 * Proof Strip Component
 * 
 * Horizontal scrolling proof strip with client logos, metrics, and platforms.
 * Reduces skepticism before browsing.
 * 
 * @component
 * @example
 * <ProofStrip
 *   items={[
 *     { type: "logo", src: "/logos/client1.svg", alt: "Client 1" },
 *     { type: "metric", text: "120+ videos delivered" },
 *     { type: "platform", text: "Instagram, TikTok, YouTube" }
 *   ]}
 * />
 */

"use client";

import React from "react";
import Image from "next/image";
import { Container, BodySmall } from "@/components/ui";

export type ProofItemType = "logo" | "metric" | "platform";

export interface ProofItem {
  /**
   * Type of proof item
   */
  type: ProofItemType;
  /**
   * For logos: image source
   */
  src?: string;
  /**
   * For logos: alt text
   */
  alt?: string;
  /**
   * For metrics/platforms: text content
   */
  text?: string;
}

export interface ProofStripProps {
  /**
   * Array of proof items (logos, metrics, platforms)
   */
  items: ProofItem[];
  /**
   * Optional custom className
   */
  className?: string;
}

export const ProofStrip = React.memo<ProofStripProps>(({ items, className = "" }) => {
  const containerStyles: React.CSSProperties = {
    paddingTop: "var(--space-3xl)",
    paddingBottom: "var(--space-3xl)",
    borderTop: "1px solid rgba(255, 255, 255, 0.1)",
    borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
  };

  const scrollContainerStyles: React.CSSProperties = {
    display: "flex",
    overflowX: "auto",
    overflowY: "hidden",
    scrollSnapType: "x mandatory",
    scrollBehavior: "smooth",
    gap: "var(--space-3xl)",
    paddingLeft: "var(--space-lg)",
    paddingRight: "var(--space-lg)",
    scrollbarWidth: "thin",
    scrollbarColor: "var(--color-accent-primary) transparent",
    WebkitOverflowScrolling: "touch",
  };

  const itemStyles: React.CSSProperties = {
    flex: "0 0 auto",
    scrollSnapAlign: "start",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  };

  const logoStyles: React.CSSProperties = {
    height: "40px",
    width: "auto",
    maxWidth: "150px",
    objectFit: "contain",
    filter: "brightness(0) invert(1) opacity(0.7)",
    transition: "var(--transition-standard)",
  };

  const textStyles: React.CSSProperties = {
    color: "var(--color-text-secondary)",
    whiteSpace: "nowrap",
    fontSize: "var(--font-size-body-sm)",
  };

  const logoHoverStyles = `
    .proof-logo:hover {
      filter: brightness(0) invert(1) opacity(1);
    }
  `;

  return (
    <>
      <style>{logoHoverStyles}</style>
      <section style={containerStyles} className={className}>
        <Container>
          <div style={scrollContainerStyles} className="proof-strip-scroll">
            {items.map((item, index) => (
              <div key={index} style={itemStyles}>
                {item.type === "logo" && item.src ? (
                  <Image
                    src={item.src}
                    alt={item.alt || "Client logo"}
                    width={150}
                    height={40}
                    style={logoStyles}
                    className="proof-logo"
                    unoptimized={item.src.startsWith("http")}
                  />
                ) : (
                  <BodySmall style={textStyles}>{item.text}</BodySmall>
                )}
              </div>
            ))}
          </div>
        </Container>
        <style>{`
          .proof-strip-scroll::-webkit-scrollbar {
            height: 4px;
          }
          .proof-strip-scroll::-webkit-scrollbar-track {
            background: transparent;
          }
          .proof-strip-scroll::-webkit-scrollbar-thumb {
            background: var(--color-accent-primary);
            border-radius: 2px;
          }
        `}</style>
      </section>
    </>
  );
});

ProofStrip.displayName = "ProofStrip";

