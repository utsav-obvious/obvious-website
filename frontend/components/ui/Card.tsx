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
      background: "var(--color-bg-card)",
      borderRadius: "var(--radius-md)",
      padding: "var(--space-xl)",
      transition: "var(--transition-standard)",
    };

    const hoverStyles = `
      .card-hover:hover {
        background: var(--color-bg-elevated);
        transform: translateY(-4px);
        box-shadow: 0 12px 32px rgba(0, 0, 0, 0.4);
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

