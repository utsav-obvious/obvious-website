/**
 * Proof Strip Component
 * 
 * Enhanced proof section with metrics, platforms, and client logos.
 * Features sectioned layout with visual hierarchy and subtle animations.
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

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { Container } from "@/components/ui";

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
  const sectionRef = useRef<HTMLElement>(null);

  // Intersection observer for fade-in animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in");
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section 
        ref={sectionRef}
        className={`proof-strip-section ${className}`}
        style={{
          paddingTop: "var(--space-3xl)",
          paddingBottom: "var(--space-3xl)",
          borderTop: "1px solid rgba(228, 87, 46, 0.15)",
          borderBottom: "1px solid rgba(228, 87, 46, 0.15)",
          backgroundColor: "transparent", // Allow page-level gradients to show through
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Enhanced gradient overlay with orange tint */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "radial-gradient(ellipse at center, rgba(228, 87, 46, 0.06) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <Container>
          <div className="proof-strip-horizontal">
            {items.map((item, index) => (
              <React.Fragment key={index}>
                {/* Render item */}
                <div className="proof-item">
                  {item.type === "logo" && item.src ? (
                    <div className="proof-logo-wrapper">
                      <Image
                        src={item.src}
                        alt={item.alt || "Client logo"}
                        width={120}
                        height={40}
                        className="proof-logo"
                        unoptimized={item.src.startsWith("http")}
                      />
                    </div>
                  ) : (
                    <div className={item.type === "metric" ? "metric-item" : "platform-item"}>
                      {item.type === "metric" ? (
                        <>
                          <div className="metric-value">
                            {item.text?.split(" ")[0]}
                          </div>
                          <div className="metric-label">
                            {item.text?.split(" ").slice(1).join(" ")}
                          </div>
                        </>
                      ) : (
                        <span className="platform-text">{item.text}</span>
                      )}
                    </div>
                  )}
                </div>

                {/* Add divider between items (except last one) */}
                {index < items.length - 1 && (
                  <div className="proof-divider" />
                )}
              </React.Fragment>
            ))}
          </div>
        </Container>

        <style jsx>{`
          .proof-strip-section {
            opacity: 0;
            transform: translateY(20px);
            transition: opacity 0.8s ease, transform 0.8s ease;
          }

          .proof-strip-section.animate-in {
            opacity: 1;
            transform: translateY(0);
          }

          .proof-strip-horizontal {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: var(--space-2xl);
            overflow-x: auto;
            overflow-y: hidden;
            padding: var(--space-md) var(--space-lg);
            scroll-snap-type: x mandatory;
            scroll-behavior: smooth;
            -webkit-overflow-scrolling: touch;
            scrollbar-width: thin;
            scrollbar-color: rgba(228, 87, 46, 0.5) transparent;
          }

          .proof-item {
            flex: 0 0 auto;
            scroll-snap-align: center;
            text-align: center;
          }

          /* Metric Styles */
          .metric-item {
            padding: var(--space-md) var(--space-xl);
            border-radius: 12px;
            background: rgba(22, 22, 22, 0.6);
            backdrop-filter: blur(10px);
            border: 1px solid rgba(228, 87, 46, 0.1);
            transition: all 0.3s ease;
            min-width: 200px;
            white-space: nowrap;
          }

          .metric-item:hover {
            background: rgba(22, 22, 22, 0.8);
            border-color: rgba(228, 87, 46, 0.3);
            transform: translateY(-2px);
            box-shadow: 0 8px 24px rgba(228, 87, 46, 0.15);
          }

          .metric-value {
            font-size: 1.75rem;
            font-weight: 700;
            color: var(--color-accent-primary);
            letter-spacing: -0.02em;
            line-height: 1.2;
            margin-bottom: var(--space-xs);
          }

          .metric-label {
            font-size: 0.875rem;
            font-weight: 500;
            color: var(--color-text-secondary);
            letter-spacing: 0.02em;
            white-space: normal;
          }

          /* Platform Styles */
          .platform-item {
            padding: var(--space-md) var(--space-xl);
            border-radius: 12px;
            background: rgba(22, 22, 22, 0.4);
            border: 1px solid rgba(255, 255, 255, 0.05);
            transition: all 0.3s ease;
            min-width: 200px;
            white-space: nowrap;
          }

          .platform-item:hover {
            background: rgba(22, 22, 22, 0.6);
            border-color: rgba(255, 255, 255, 0.1);
            transform: translateY(-2px);
          }

          .platform-text {
            font-size: 0.9375rem;
            font-weight: 500;
            color: var(--color-text-primary);
            letter-spacing: 0.02em;
          }

          /* Divider Styles */
          .proof-divider {
            width: 1px;
            height: 60px;
            background: linear-gradient(
              to bottom,
              transparent 0%,
              rgba(228, 87, 46, 0.3) 50%,
              transparent 100%
            );
            flex-shrink: 0;
          }

          /* Logo Styles */
          .proof-logo-wrapper {
            padding: var(--space-md) var(--space-lg);
            transition: transform 0.3s ease, opacity 0.3s ease;
            opacity: 0.7;
          }

          .proof-logo-wrapper:hover {
            transform: scale(1.1);
            opacity: 1;
          }

          .proof-logo {
            height: auto;
            width: auto;
            max-width: 120px;
            max-height: 40px;
            object-fit: contain;
            filter: brightness(0) invert(1) opacity(0.7);
            transition: filter 0.3s ease;
          }

          .proof-logo-wrapper:hover .proof-logo {
            filter: brightness(0) invert(1) opacity(1);
          }

          /* Custom Scrollbar */
          .proof-strip-horizontal::-webkit-scrollbar {
            height: 4px;
          }

          .proof-strip-horizontal::-webkit-scrollbar-track {
            background: transparent;
          }

          .proof-strip-horizontal::-webkit-scrollbar-thumb {
            background: rgba(228, 87, 46, 0.5);
            border-radius: 2px;
          }

          .proof-strip-horizontal::-webkit-scrollbar-thumb:hover {
            background: rgba(228, 87, 46, 0.8);
          }

          /* Mobile Responsive */
          @media (max-width: 768px) {
            .proof-strip-horizontal {
              justify-content: flex-start;
              gap: var(--space-xl);
              padding: var(--space-md);
            }

            .metric-value {
              font-size: 1.5rem;
            }

            .metric-item,
            .platform-item {
              min-width: 180px;
            }

            .proof-divider {
              height: 50px;
            }
          }

          /* Tablet Responsive */
          @media (min-width: 769px) and (max-width: 1024px) {
            .proof-strip-horizontal {
              gap: var(--space-xl);
            }

            .metric-value {
              font-size: 1.625rem;
            }
          }

          /* Desktop - larger screens */
          @media (min-width: 1025px) {
            .metric-value {
              font-size: 2rem;
            }

            .metric-item,
            .platform-item {
              min-width: 220px;
            }

            .proof-divider {
              height: 70px;
            }
          }
        `}</style>
      </section>
    </>
  );
});

ProofStrip.displayName = "ProofStrip";
