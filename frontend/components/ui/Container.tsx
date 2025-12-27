/**
 * Container Component
 * Provides max-width constraints and responsive padding
 * 
 * @component
 * @example
 * <Container>Content here</Container>
 * <Container size="lg">Large container</Container>
 */

import React from "react";

export type ContainerSize = "sm" | "md" | "lg" | "xl" | "2xl" | "full";

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Maximum container width
   * @default "xl"
   */
  size?: ContainerSize;
  /**
   * Container content
   */
  children: React.ReactNode;
}

const containerSizes: Record<ContainerSize, string> = {
  sm: "var(--container-sm)",
  md: "var(--container-md)",
  lg: "var(--container-lg)",
  xl: "var(--container-xl)",
  "2xl": "var(--container-2xl)",
  full: "100%",
};

export const Container = React.forwardRef<HTMLDivElement, ContainerProps>(
  ({ size = "xl", children, className = "", ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={className}
        style={{
          width: "100%",
          maxWidth: containerSizes[size],
          margin: "0 auto",
          paddingLeft: "var(--space-lg)",
          paddingRight: "var(--space-lg)",
          ...props.style,
        }}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Container.displayName = "Container";

