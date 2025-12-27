/**
 * Card Component
 * 
 * @component
 * @example
 * <Card>Card content</Card>
 * <Card hover>Card with hover effect</Card>
 */

import React from "react";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Enable hover effect (lift and shadow)
   * @default false
   */
  hover?: boolean;
  /**
   * Card content
   */
  children: React.ReactNode;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ hover = false, children, className = "", ...props }, ref) => {
    const baseStyles: React.CSSProperties = {
      background: "var(--gradient-glass-card)",
      borderRadius: "var(--radius-md)",
      padding: "var(--space-xl)",
      border: "1px solid rgba(255, 255, 255, 0.08)",
      boxShadow: "var(--shadow-soft)",
      transition: "all var(--transition-standard)",
      position: "relative",
      overflow: "hidden",
      backdropFilter: "blur(10px)",
    };

    const hoverStyles = `
      .card-hover {
        position: relative;
      }
      
      .card-hover::before {
        content: '';
        position: absolute;
        top: -50%;
        left: -50%;
        width: 200%;
        height: 200%;
        background: var(--gradient-radial-glow);
        opacity: 0;
        transition: opacity var(--transition-standard);
        pointer-events: none;
        z-index: 0;
      }
      
      .card-hover::after {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: var(--gradient-glass);
        opacity: 0;
        transition: opacity var(--transition-standard);
        pointer-events: none;
        z-index: 0;
      }
      
      .card-hover > * {
        position: relative;
        z-index: 1;
      }
      
      .card-hover:hover {
        background: var(--gradient-glass-elevated);
        transform: translateY(-4px);
        box-shadow: var(--shadow-medium), 0 0 40px rgba(228, 87, 46, 0.1);
        border-color: rgba(228, 87, 46, 0.3);
      }
      
      .card-hover:hover::before {
        opacity: 0.5;
      }
      
      .card-hover:hover::after {
        opacity: 1;
      }
    `;

    return (
      <>
        {hover && <style>{hoverStyles}</style>}
        <div
          ref={ref}
          className={hover ? `card-hover ${className}` : className}
          style={baseStyles}
          {...props}
        >
          {children}
        </div>
      </>
    );
  }
);

Card.displayName = "Card";

