/**
 * Star Rating Component
 * 
 * Displays a 5-star rating system with support for decimal values (e.g., 4.5).
 * Used to show "Impact" or "Overall Score" for video tiles.
 * 
 * @component
 * @example
 * <StarRating rating={4.5} size={12} />
 */

import React from "react";
import { StarIcon } from "./icons";

export interface StarRatingProps {
  /**
   * Rating value (0-5, supports decimals)
   * @example 4.5
   */
  rating: number;
  /**
   * Star size in pixels
   * @default 12
   */
  size?: number;
  /**
   * Color for filled stars
   * @default "var(--color-accent-primary)"
   */
  color?: string;
  /**
   * Color for empty stars
   * @default "var(--color-text-secondary)"
   */
  emptyColor?: string;
  /**
   * Show numeric rating next to stars
   * @default false
   */
  showNumeric?: boolean;
  /**
   * Optional className for container
   */
  className?: string;
}

export const StarRating: React.FC<StarRatingProps> = ({
  rating,
  size = 12,
  color = "var(--color-accent-primary)",
  emptyColor = "var(--color-text-secondary)",
  showNumeric = false,
  className = "",
}) => {
  // Clamp rating between 0 and 5
  const clampedRating = Math.max(0, Math.min(5, rating));
  const fullStars = Math.floor(clampedRating);
  const hasHalfStar = clampedRating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <div
      className={className}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "2px",
      }}
      role="img"
      aria-label={`Rating: ${clampedRating.toFixed(1)} out of 5 stars`}
    >
      {/* Filled Stars */}
      {Array.from({ length: fullStars }).map((_, index) => (
        <StarIcon
          key={`filled-${index}`}
          size={size}
          color={color}
          filled={true}
        />
      ))}

      {/* Half Star */}
      {hasHalfStar && (
        <div style={{ position: "relative", width: size, height: size }}>
          {/* Empty star background */}
          <div style={{ position: "absolute", top: 0, left: 0 }}>
            <StarIcon size={size} color={emptyColor} filled={false} />
          </div>
          {/* Half-filled star overlay */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "50%",
              overflow: "hidden",
            }}
          >
            <StarIcon size={size} color={color} filled={true} />
          </div>
        </div>
      )}

      {/* Empty Stars */}
      {Array.from({ length: emptyStars }).map((_, index) => (
        <StarIcon
          key={`empty-${index}`}
          size={size}
          color={emptyColor}
          filled={false}
        />
      ))}

      {/* Optional Numeric Display */}
      {showNumeric && (
        <span
          style={{
            fontSize: `${size}px`,
            color: "var(--color-text-secondary)",
            marginLeft: "4px",
            fontWeight: 500,
          }}
        >
          ({clampedRating.toFixed(1)})
        </span>
      )}
    </div>
  );
};

