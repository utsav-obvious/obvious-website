/**
 * Button Component
 * 
 * @component
 * @example
 * <Button variant="primary" size="md">Click Me</Button>
 * <Button variant="secondary" size="lg">Learn More</Button>
 */

import React from "react";

export type ButtonVariant = "primary" | "secondary";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * Button variant style
   * @default "primary"
   */
  variant?: ButtonVariant;
  /**
   * Button size
   * @default "md"
   */
  size?: ButtonSize;
  /**
   * Button content
   */
  children: React.ReactNode;
}

const sizeStyles = {
  sm: {
    padding: "0.625rem 1.5rem",
    fontSize: "var(--font-size-body-sm)",
  },
  md: {
    padding: "0.875rem 2rem",
    fontSize: "var(--font-size-body)",
  },
  lg: {
    padding: "1rem 2.5rem",
    fontSize: "var(--font-size-body-lg)",
  },
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", children, className = "", ...props }, ref) => {
    const baseStyles: React.CSSProperties = {
      fontFamily: "var(--font-inter)",
      fontWeight: 600,
      fontSize: sizeStyles[size].fontSize,
      padding: sizeStyles[size].padding,
      borderRadius: "var(--radius-md)",
      border: "none",
      textTransform: "uppercase",
      letterSpacing: "0.05em",
      transition: "var(--transition-standard)",
      cursor: "pointer",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      textDecoration: "none",
    };

    const variantStyles: Record<ButtonVariant, React.CSSProperties> = {
      primary: {
        ...baseStyles,
        background: "var(--color-accent-primary)",
        color: "var(--color-text-primary)",
      },
      secondary: {
        ...baseStyles,
        background: "transparent",
        color: "var(--color-accent-primary)",
        border: "2px solid var(--color-accent-primary)",
        padding: `calc(${sizeStyles[size].padding.split(" ")[0]} - 2px) calc(${sizeStyles[size].padding.split(" ")[1]} - 2px)`,
      },
    };

    const hoverStyles = `
      .btn-hover:hover {
        transform: translateY(-2px);
      }
      .btn-primary-hover:hover {
        background: var(--color-accent-secondary);
        box-shadow: 0 8px 24px rgba(228, 87, 46, 0.3);
      }
      .btn-secondary-hover:hover {
        background: var(--color-accent-primary);
        color: var(--color-text-primary);
        box-shadow: 0 8px 24px rgba(228, 87, 46, 0.2);
      }
      .btn-hover:active {
        transform: translateY(0);
      }
    `;

    return (
      <>
        <style>{hoverStyles}</style>
        <button
          ref={ref}
          className={`btn-hover btn-${variant}-hover ${className}`}
          style={variantStyles[variant]}
          {...props}
        >
          {children}
        </button>
      </>
    );
  }
);

Button.displayName = "Button";

