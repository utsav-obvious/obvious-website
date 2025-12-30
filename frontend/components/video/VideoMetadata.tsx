/**
 * Video Metadata Component
 * 
 * Displays metadata below video tiles in a two-row compact layout:
 * - Row 1: TAT, Cost, Brand
 * - Row 2: Impact (5-star rating)
 * 
 * @component
 * @example
 * <VideoMetadata
 *   tat="2d"
 *   cost={3}
 *   brand="Samsung"
 *   brandLogo="/logos/samsung.png"
 *   impact={4.5}
 * />
 */

"use client";

import React from "react";
import Image from "next/image";
import { LightningIcon, RupeeIcon, BuildingIcon, ChartIcon } from "@/components/ui/icons";
import { StarRating } from "@/components/ui/StarRating";

export interface VideoMetadata {
  /**
   * Turnaround time (e.g., "2d", "48h", "1 week")
   */
  tat: string;
  /**
   * Cost tier (1-5 rupee signs)
   * 1 = ₹, 2 = ₹₹, 3 = ₹₹₹, etc.
   */
  cost: 1 | 2 | 3 | 4 | 5;
  /**
   * Brand/client name
   */
  brand: string;
  /**
   * Optional brand logo URL
   */
  brandLogo?: string;
  /**
   * Impact/Overall score (0-5, supports decimals)
   */
  impact: number;
}

export interface VideoMetadataProps extends VideoMetadata {
  /**
   * Optional className for container
   */
  className?: string;
}

export const VideoMetadataComponent: React.FC<VideoMetadataProps> = ({
  tat,
  cost,
  brand,
  brandLogo,
  impact,
  className = "",
}) => {
  // Generate rupee signs based on cost tier
  const rupeeDisplay = "₹".repeat(cost);

  // Cost tier labels for accessibility
  const costLabels = {
    1: "Budget",
    2: "Affordable",
    3: "Mid-range",
    4: "Premium",
    5: "Enterprise",
  };

  return (
    <div
      className={`video-metadata ${className}`}
      style={{
        background: "rgba(22, 22, 22, 0.95)",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)", // Safari support
        border: "1px solid rgba(255, 255, 255, 0.05)",
        borderRadius: "0 0 var(--radius-md) var(--radius-md)",
        borderTop: "none", // Seamless connection to video tile
        padding: "8px 12px",
        display: "flex",
        flexDirection: "column",
        gap: "6px",
        fontSize: "12px",
        color: "var(--color-text-secondary)",
        transition: "all 0.3s ease",
      }}
      role="group"
      aria-label="Video metadata"
    >
      {/* Row 1: TAT, Cost, Brand */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          flexWrap: "wrap",
        }}
      >
        {/* TAT */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "4px",
            whiteSpace: "nowrap",
          }}
          aria-label={`Turnaround time: ${tat}`}
        >
          <LightningIcon
            size={14}
            color="var(--color-accent-primary)"
          />
          <span style={{ fontWeight: 500 }}>{tat}</span>
        </div>

        {/* Cost */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "4px",
            whiteSpace: "nowrap",
          }}
          aria-label={`Cost: ${costLabels[cost]}`}
        >
          <RupeeIcon
            size={14}
            color="var(--color-accent-primary)"
          />
          <span style={{ fontWeight: 500, letterSpacing: "0.5px" }}>
            {rupeeDisplay}
          </span>
        </div>

        {/* Brand */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
            flex: 1,
            minWidth: 0, // Enable text truncation
          }}
          aria-label={`Brand: ${brand}`}
        >
          {brandLogo ? (
            <div
              style={{
                width: "16px",
                height: "16px",
                borderRadius: "4px",
                overflow: "hidden",
                flexShrink: 0,
                background: "rgba(255, 255, 255, 0.05)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Image
                src={brandLogo}
                alt={brand}
                width={16}
                height={16}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                }}
                unoptimized={brandLogo.startsWith("http")}
              />
            </div>
          ) : (
            <BuildingIcon
              size={14}
              color="var(--color-accent-primary)"
            />
          )}
          <span
            style={{
              fontWeight: 500,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {brand}
          </span>
        </div>
      </div>

      {/* Row 2: Impact Rating */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "6px",
        }}
        aria-label={`Impact score: ${impact} out of 5`}
      >
        <ChartIcon
          size={14}
          color="var(--color-accent-primary)"
        />
        <StarRating
          rating={impact}
          size={12}
          color="var(--color-accent-primary)"
          emptyColor="rgba(184, 184, 184, 0.3)"
        />
        <span
          style={{
            fontSize: "11px",
            color: "var(--color-text-secondary)",
            opacity: 0.8,
          }}
        >
          ({impact.toFixed(1)})
        </span>
      </div>

      {/* Hover Effect Styles */}
      <style jsx>{`
        .video-metadata:hover {
          background: rgba(31, 31, 31, 0.98);
          border-color: rgba(228, 87, 46, 0.2);
        }

        /* Mobile Optimization */
        @media (max-width: 640px) {
          .video-metadata {
            font-size: 11px;
            padding: 6px 10px;
            gap: 4px;
          }
        }
      `}</style>
    </div>
  );
};

VideoMetadataComponent.displayName = "VideoMetadata";

// Export as default
export default VideoMetadataComponent;

