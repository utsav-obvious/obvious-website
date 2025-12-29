/**
 * RotatingText Component
 * 
 * Cycles through an array of text values with smooth fade transitions.
 * Perfect for hero sections to showcase different categories/features.
 * 
 * @component
 * @example
 * <RotatingText 
 *   texts={["UGC", "Explainers", "Features"]}
 *   interval={2000}
 * />
 */

"use client";

import React, { useState, useEffect } from "react";

export interface RotatingTextProps {
  /**
   * Array of text strings to rotate through
   */
  texts: string[];
  /**
   * Interval between text changes (milliseconds)
   * @default 2500
   */
  interval?: number;
  /**
   * Additional CSS classes
   */
  className?: string;
  /**
   * Additional inline styles
   */
  style?: React.CSSProperties;
}

export const RotatingText = React.memo<RotatingTextProps>(
  ({ texts, interval = 2500, className = "", style = {} }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isAnimating, setIsAnimating] = useState(false);

    useEffect(() => {
      if (texts.length <= 1) return;

      const timer = setInterval(() => {
        setIsAnimating(true);
        
        // Wait for fade out, then change text
        setTimeout(() => {
          setCurrentIndex((prevIndex) => (prevIndex + 1) % texts.length);
          setIsAnimating(false);
        }, 300); // Half of transition duration
      }, interval);

      return () => clearInterval(timer);
    }, [texts, interval]);

    const containerStyles: React.CSSProperties = {
      display: "inline-block",
      position: "relative",
      minWidth: "200px", // Prevents layout shift
      textAlign: "left",
      verticalAlign: "baseline",
      ...style,
    };

    const textStyles: React.CSSProperties = {
      display: "inline-block",
      opacity: isAnimating ? 0 : 1,
      transform: isAnimating ? "translateY(-15px)" : "translateY(0)",
      transition: "opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1), transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
      color: "var(--color-accent-primary)", // Highlight the rotating text
      fontWeight: 700,
      textShadow: "0 0 20px rgba(228, 87, 46, 0.4), 2px 2px 12px rgba(0, 0, 0, 0.9)",
      position: "relative",
    };

    return (
      <span className={className} style={containerStyles}>
        <span style={textStyles}>{texts[currentIndex]}</span>
      </span>
    );
  }
);

RotatingText.displayName = "RotatingText";

