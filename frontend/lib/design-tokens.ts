/**
 * Design Tokens for Obvious AI Website
 * Based on DESIGN_UX_GUIDELINES.md
 */

export const designTokens = {
  colors: {
    // Primary Background
    bgPrimary: "#0B0B0B", // Charcoal Black - Deep, immersive
    bgCard: "#161616", // Deep Graphite - Subtle elevation
    bgElevated: "#1F1F1F", // Subtle elevation

    // Accent Colors
    accentPrimary: "#E4572E", // Obvious AI Orange - Vibrant, energetic
    accentSecondary: "#D6453A", // Deep Coral - Warmer variant

    // Text Colors
    textPrimary: "#FFFFFF", // Pure White - Maximum contrast
    textSecondary: "#B8B8B8", // Warm Light Gray - Subtle hierarchy
    textMuted: "#808080", // Medium Gray

    // Glass/Glossy Effect Colors (from logo outer border)
    glassLight: "#F5E6D3", // Light Beige - Subtle highlight
    glassMid: "#FFE5D4", // Faint Orange Tint - Warm transition
    glassDark: "#E4572E", // Coral Red - Base color
  },

  typography: {
    fontFamily: {
      primary:
        "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif",
    },
    // Fluid typography with clamp() for mobile-first responsive design
    fontSize: {
      // Desktop sizes (base)
      display: "3.5rem", // 56px
      h1: "2.5rem", // 40px
      h2: "2rem", // 32px
      h3: "1.5rem", // 24px
      bodyLg: "1.125rem", // 18px
      body: "1rem", // 16px
      bodySm: "0.875rem", // 14px
      caption: "0.75rem", // 12px
      
      // Fluid typography with clamp() (mobile to desktop)
      displayFluid: "clamp(1.75rem, 6vw + 0.5rem, 3.5rem)", // 28px - 56px
      h1Fluid: "clamp(1.5rem, 5vw + 0.25rem, 2.5rem)", // 24px - 40px
      h2Fluid: "clamp(1.25rem, 4vw, 2rem)", // 20px - 32px
      h3Fluid: "clamp(0.875rem, 3vw, 1.5rem)", // 14px - 24px
      bodyLgFluid: "clamp(0.875rem, 2.5vw, 1.125rem)", // 14px - 18px
      bodyFluid: "clamp(0.875rem, 2vw, 1rem)", // 14px - 16px
      
      // Row titles (Netflix-style)
      rowTitle: "clamp(0.875rem, 4vw, 1.125rem)", // 14px - 18px
      rowTitleMobile: "0.875rem", // 14px fixed on mobile
      rowTitleDesktop: "1.125rem", // 18px fixed on desktop
    },
    fontWeight: {
      display: 700,
      h1: 700,
      h2: 600,
      h3: 600,
      body: 400,
    },
    lineHeight: {
      display: 1.1,
      h1: 1.2,
      h2: 1.3,
      h3: 1.4,
      bodyLg: 1.6,
      body: 1.6,
      bodySm: 1.5,
      caption: 1.4,
    },
    letterSpacing: {
      display: "-0.02em",
      displayMobile: "-0.01em", // Slightly tighter on mobile
      button: "0.05em",
      buttonMobile: "0.03em", // Reduced for mobile
    },
  },

  spacing: {
    // Base spacing (8px unit)
    xs: "0.25rem", // 4px
    sm: "0.5rem", // 8px
    md: "1rem", // 16px
    lg: "1.5rem", // 24px
    xl: "2rem", // 32px
    "2xl": "3rem", // 48px
    "3xl": "4rem", // 64px
    "4xl": "6rem", // 96px
    "5xl": "8rem", // 128px
    
    // Mobile-specific spacing (reduced)
    mobile: {
      xs: "0.25rem", // 4px
      sm: "0.5rem", // 8px
      md: "1rem", // 16px
      lg: "1rem", // 16px (reduced from 24px)
      xl: "1.5rem", // 24px (reduced from 32px)
      "2xl": "2rem", // 32px (reduced from 48px)
      "3xl": "2.5rem", // 40px (reduced from 64px)
      "4xl": "3rem", // 48px (reduced from 96px)
      "5xl": "4rem", // 64px (reduced from 128px)
    },
    
    // Vertical spacing (Z-axis)
    vertical: {
      xs: "0.5rem", // 8px
      sm: "1rem", // 16px
      md: "1.5rem", // 24px
      lg: "2rem", // 32px
      xl: "3rem", // 48px
      "2xl": "4rem", // 64px
      "3xl": "6rem", // 96px
    },
  },

  borderRadius: {
    sm: "8px",
    md: "12px", // Standard (strict)
    lg: "16px",
    full: "9999px", // Pills, badges
  },

  breakpoints: {
    sm: "640px", // Mobile landscape
    md: "768px", // Tablet
    lg: "1024px", // Desktop
    xl: "1280px", // Large desktop
    "2xl": "1536px", // Extra large
  },

  container: {
    sm: "640px",
    md: "768px",
    lg: "1024px",
    xl: "1280px",
    "2xl": "1536px",
  },

  transitions: {
    quick: "0.2s ease",
    standard: "0.3s ease",
    complex: "0.5s ease-out",
  },
} as const;

/**
 * CSS Gradient Definitions - Premium Collection
 */
export const gradients = {
  // Primary Accent Gradients
  accent: `linear-gradient(
    135deg,
    #E4572E 0%,
    #D6453A 100%
  )`,
  accentSubtle: `linear-gradient(
    135deg,
    rgba(228, 87, 46, 0.8) 0%,
    rgba(214, 69, 58, 0.9) 100%
  )`,
  accentGlow: `linear-gradient(
    135deg,
    #FF6B3D 0%,
    #E4572E 50%,
    #D6453A 100%
  )`,
  
  // Glass & Glossy Effects
  glass: `linear-gradient(
    135deg,
    rgba(245, 230, 211, 0.15) 0%,
    rgba(255, 229, 212, 0.25) 50%,
    rgba(228, 87, 46, 0.1) 100%
  )`,
  glassCard: `linear-gradient(
    135deg,
    rgba(22, 22, 22, 0.95) 0%,
    rgba(31, 31, 31, 0.9) 100%
  )`,
  glassElevated: `linear-gradient(
    135deg,
    rgba(31, 31, 31, 0.98) 0%,
    rgba(22, 22, 22, 0.95) 50%,
    rgba(31, 31, 31, 0.98) 100%
  )`,
  
  // Overlay Gradients
  overlay: `linear-gradient(
    135deg,
    rgba(245, 230, 211, 0.05) 0%,
    rgba(255, 229, 212, 0.08) 50%,
    rgba(228, 87, 46, 0.03) 100%
  )`,
  overlayTop: `linear-gradient(
    to bottom,
    rgba(11, 11, 11, 0) 0%,
    rgba(11, 11, 11, 0.6) 100%
  )`,
  overlayBottom: `linear-gradient(
    to top,
    rgba(11, 11, 11, 0.98) 0%,
    rgba(11, 11, 11, 0.85) 40%,
    rgba(11, 11, 11, 0.5) 70%,
    rgba(11, 11, 11, 0.2) 100%
  )`,
  
  // Ambient & Atmospheric
  ambient: `linear-gradient(
    135deg,
    rgba(22, 22, 22, 0.8) 0%,
    rgba(11, 11, 11, 0.95) 100%
  )`,
  atmosphericWarm: `linear-gradient(
    135deg,
    rgba(228, 87, 46, 0.03) 0%,
    rgba(22, 22, 22, 0.95) 35%,
    rgba(11, 11, 11, 1) 100%
  )`,
  atmosphericCool: `linear-gradient(
    135deg,
    rgba(22, 22, 22, 0.9) 0%,
    rgba(11, 11, 11, 0.98) 50%,
    rgba(15, 15, 15, 0.95) 100%
  )`,
  
  // Shimmer & Shine (for hover states)
  shimmer: `linear-gradient(
    90deg,
    rgba(255, 255, 255, 0) 0%,
    rgba(255, 255, 255, 0.1) 50%,
    rgba(255, 255, 255, 0) 100%
  )`,
  accentShimmer: `linear-gradient(
    90deg,
    rgba(228, 87, 46, 0) 0%,
    rgba(228, 87, 46, 0.3) 50%,
    rgba(228, 87, 46, 0) 100%
  )`,
  
  // Radial Gradients
  radialGlow: `radial-gradient(
    circle at center,
    rgba(228, 87, 46, 0.15) 0%,
    rgba(228, 87, 46, 0.05) 50%,
    rgba(228, 87, 46, 0) 100%
  )`,
  radialSpotlight: `radial-gradient(
    ellipse at top,
    rgba(228, 87, 46, 0.08) 0%,
    rgba(22, 22, 22, 0) 60%
  )`,
  
  // Button & CTA Gradients
  buttonPrimary: `linear-gradient(
    135deg,
    #FF6B3D 0%,
    #E4572E 50%,
    #D6453A 100%
  )`,
  buttonHover: `linear-gradient(
    135deg,
    #FF7A4D 0%,
    #F46435 50%,
    #E4572E 100%
  )`,
  
  // Section Backgrounds
  sectionSubtle: `linear-gradient(
    180deg,
    rgba(22, 22, 22, 0.3) 0%,
    rgba(31, 31, 31, 0.2) 100%
  )`,
  sectionPremium: `linear-gradient(
    135deg,
    rgba(228, 87, 46, 0.05) 0%,
    rgba(22, 22, 22, 0.8) 20%,
    rgba(11, 11, 11, 0.95) 60%,
    rgba(22, 22, 22, 0.8) 100%
  )`,
} as const;

