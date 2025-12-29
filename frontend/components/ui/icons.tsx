/**
 * Icon Components
 * 
 * Minimal SVG icons for video metadata display.
 * All icons are 24x24 viewBox for consistent sizing.
 */

import React from "react";

export interface IconProps {
  className?: string;
  size?: number;
  color?: string;
}

/**
 * Lightning Bolt Icon - Represents TAT (Turnaround Time)
 */
export const LightningIcon: React.FC<IconProps> = ({ 
  className = "", 
  size = 14, 
  color = "currentColor" 
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M13 2L3 14h8l-1 8 10-12h-8l1-8z"
      fill={color}
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * Rupee Icon - Represents Cost
 */
export const RupeeIcon: React.FC<IconProps> = ({ 
  className = "", 
  size = 14, 
  color = "currentColor" 
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M6 3h12M6 8h12M6 8c0 2.21 1.79 4 4 4h4c1.66 0 3 1.34 3 3s-1.34 3-3 3H6l8 5"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * Building Icon - Represents Brand (fallback when logo not available)
 */
export const BuildingIcon: React.FC<IconProps> = ({ 
  className = "", 
  size = 14, 
  color = "currentColor" 
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-3M9 9v.01M9 12v.01M9 15v.01M9 18v.01"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * Chart Icon - Represents Impact/Performance
 */
export const ChartIcon: React.FC<IconProps> = ({ 
  className = "", 
  size = 14, 
  color = "currentColor" 
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M3 3v18h18M7 16l4-4 4 4 6-6"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * Star Icon - Used for rating display
 */
export const StarIcon: React.FC<IconProps & { filled?: boolean }> = ({ 
  className = "", 
  size = 12, 
  color = "currentColor",
  filled = false 
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={filled ? color : "none"}
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
      fill={filled ? color : "none"}
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * Half Star Icon - Used for decimal ratings (e.g., 4.5 stars)
 */
export const HalfStarIcon: React.FC<IconProps> = ({ 
  className = "", 
  size = 12, 
  color = "currentColor" 
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="half-star-gradient">
        <stop offset="50%" stopColor={color} stopOpacity="1" />
        <stop offset="50%" stopColor="transparent" stopOpacity="0" />
      </linearGradient>
    </defs>
    <path
      d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
      fill="url(#half-star-gradient)"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

