/**
 * Typography Components
 * 
 * @component
 * @example
 * <Heading1>Main Title</Heading1>
 * <Heading2>Section Title</Heading2>
 * <Body>Body text content</Body>
 */

import React from "react";

interface BaseTypographyProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  className?: string;
}

/**
 * Display Text (Hero Headlines)
 */
export const Display = React.forwardRef<HTMLHeadingElement, BaseTypographyProps>(
  ({ children, className = "", ...props }, ref) => {
    return (
      <h1
        ref={ref}
        className={`display ${className}`}
        style={{
          fontSize: "var(--font-size-display)",
          fontWeight: "var(--font-weight-display)",
          lineHeight: "var(--line-height-display)",
          letterSpacing: "var(--letter-spacing-display)",
          color: "var(--color-text-primary)",
        }}
        {...props}
      >
        {children}
      </h1>
    );
  }
);
Display.displayName = "Display";

/**
 * Heading 1 (Page Titles)
 */
export const Heading1 = React.forwardRef<HTMLHeadingElement, BaseTypographyProps>(
  ({ children, className = "", ...props }, ref) => {
    return (
      <h1
        ref={ref}
        className={`h1 ${className}`}
        style={{
          fontSize: "var(--font-size-h1)",
          fontWeight: "var(--font-weight-h1)",
          lineHeight: "var(--line-height-h1)",
          color: "var(--color-text-primary)",
        }}
        {...props}
      >
        {children}
      </h1>
    );
  }
);
Heading1.displayName = "Heading1";

/**
 * Heading 2 (Section Headers)
 */
export const Heading2 = React.forwardRef<HTMLHeadingElement, BaseTypographyProps>(
  ({ children, className = "", ...props }, ref) => {
    return (
      <h2
        ref={ref}
        className={`h2 ${className}`}
        style={{
          fontSize: "var(--font-size-h2)",
          fontWeight: "var(--font-weight-h2)",
          lineHeight: "var(--line-height-h2)",
          color: "var(--color-text-primary)",
        }}
        {...props}
      >
        {children}
      </h2>
    );
  }
);
Heading2.displayName = "Heading2";

/**
 * Heading 3 (Subsection Headers)
 */
export const Heading3 = React.forwardRef<HTMLHeadingElement, BaseTypographyProps>(
  ({ children, className = "", ...props }, ref) => {
    return (
      <h3
        ref={ref}
        className={`h3 ${className}`}
        style={{
          fontSize: "var(--font-size-h3)",
          fontWeight: "var(--font-weight-h3)",
          lineHeight: "var(--line-height-h3)",
          color: "var(--color-text-primary)",
        }}
        {...props}
      >
        {children}
      </h3>
    );
  }
);
Heading3.displayName = "Heading3";

/**
 * Body Text (Default)
 */
export const Body = React.forwardRef<HTMLParagraphElement, BaseTypographyProps>(
  ({ children, className = "", ...props }, ref) => {
    return (
      <p
        ref={ref}
        className={`body ${className}`}
        style={{
          fontSize: "var(--font-size-body)",
          fontWeight: "var(--font-weight-body)",
          lineHeight: "var(--line-height-body)",
          color: "var(--color-text-primary)",
        }}
        {...props}
      >
        {children}
      </p>
    );
  }
);
Body.displayName = "Body";

/**
 * Body Large
 */
export const BodyLarge = React.forwardRef<HTMLParagraphElement, BaseTypographyProps>(
  ({ children, className = "", ...props }, ref) => {
    return (
      <p
        ref={ref}
        className={`body-lg ${className}`}
        style={{
          fontSize: "var(--font-size-body-lg)",
          fontWeight: "var(--font-weight-body)",
          lineHeight: "var(--line-height-body-lg)",
          color: "var(--color-text-primary)",
        }}
        {...props}
      >
        {children}
      </p>
    );
  }
);
BodyLarge.displayName = "BodyLarge";

/**
 * Body Small
 */
export const BodySmall = React.forwardRef<HTMLParagraphElement, BaseTypographyProps & { secondary?: boolean }>(
  ({ children, className = "", secondary = false, ...props }, ref) => {
    return (
      <p
        ref={ref}
        className={`body-sm ${className}`}
        style={{
          fontSize: "var(--font-size-body-sm)",
          fontWeight: "var(--font-weight-body)",
          lineHeight: "var(--line-height-body-sm)",
          color: secondary ? "var(--color-text-secondary)" : "var(--color-text-primary)",
        }}
        {...props}
      >
        {children}
      </p>
    );
  }
);
BodySmall.displayName = "BodySmall";

/**
 * Caption Text
 */
export const Caption = React.forwardRef<HTMLParagraphElement, BaseTypographyProps & { muted?: boolean }>(
  ({ children, className = "", muted = false, ...props }, ref) => {
    return (
      <p
        ref={ref}
        className={`caption ${className}`}
        style={{
          fontSize: "var(--font-size-caption)",
          fontWeight: "var(--font-weight-body)",
          lineHeight: "var(--line-height-caption)",
          color: muted ? "var(--color-text-muted)" : "var(--color-text-secondary)",
        }}
        {...props}
      >
        {children}
      </p>
    );
  }
);
Caption.displayName = "Caption";

/**
 * Typography Component with variant prop
 * Wrapper component that maps variants to specific typography components
 */
export interface TypographyProps extends React.HTMLAttributes<HTMLElement> {
  /**
   * Typography variant
   */
  variant?: "display" | "h1" | "h2" | "h3" | "body" | "body-lg" | "body-sm" | "caption";
  /**
   * Component children
   */
  children: React.ReactNode;
  /**
   * Optional className
   */
  className?: string;
}

export const Typography = React.forwardRef<HTMLElement, TypographyProps>(
  ({ variant = "body", children, className = "", ...props }, ref) => {
    const commonProps = {
      ref: ref as any,
      className,
      ...props,
    };

    switch (variant) {
      case "display":
        return <Display {...commonProps}>{children}</Display>;
      case "h1":
        return <Heading1 {...commonProps}>{children}</Heading1>;
      case "h2":
        return <Heading2 {...commonProps}>{children}</Heading2>;
      case "h3":
        return <Heading3 {...commonProps}>{children}</Heading3>;
      case "body-lg":
        return <BodyLarge {...commonProps}>{children}</BodyLarge>;
      case "body-sm":
        return <BodySmall {...commonProps}>{children}</BodySmall>;
      case "caption":
        return <Caption {...commonProps}>{children}</Caption>;
      case "body":
      default:
        return <Body {...commonProps}>{children}</Body>;
    }
  }
);

Typography.displayName = "Typography";

