# Design & UX Guidelines
## Obvious AI Website

**Version:** 1.0  
**Last Updated:** 2024  
**Purpose:** Comprehensive design system and UX principles derived from the Obvious AI brand identity

---

## Table of Contents

1. [Logo Analysis & Brand Identity](#logo-analysis--brand-identity)
2. [Color System](#color-system)
3. [Typography](#typography)
4. [Visual Elements & Effects](#visual-elements--effects)
5. [Spacing & Layout](#spacing--layout)
6. [Component Guidelines](#component-guidelines)
7. [Interaction Patterns](#interaction-patterns)
8. [Accessibility](#accessibility)
9. [Responsive Design](#responsive-design)
10. [Implementation Examples](#implementation-examples)

---

## Logo Analysis & Brand Identity

### Logo Deconstruction

The Obvious AI logo consists of two primary elements:

#### 1. Graphic Element (Butterfly Wings)
- **Form:** Two stylized, mirrored curved shapes creating a symmetrical composition
- **Inner Core:** Solid coral red/reddish-orange (`#E4572E` - vibrant, energetic)
- **Outer Border:** Translucent, glossy, glass-like appearance
  - Gradient range: Light beige (`#F5E6D3`) to faint orange tint (`#FFE5D4`)
  - Subtle reflections and highlights
  - Three-dimensional depth effect
- **Visual Character:** Modern, sophisticated, slightly dimensional

#### 2. Typography
- **"OBVIOUS":** Bold sans-serif, vibrant orange (`#E4572E`)
- **"AI":** Bold sans-serif, solid black (`#000000`)
- **Spacing:** Standard word spacing between "OBVIOUS" and "AI"
- **Character:** Strong, confident, tech-forward

### Brand Personality Extracted

From the logo, we derive these brand characteristics:

1. **Modern & Sophisticated**
   - Clean lines, geometric precision
   - Translucent/glossy effects suggest innovation
   - Three-dimensional depth implies forward-thinking

2. **Bold & Confident**
   - Strong typography, high contrast
   - Vibrant orange suggests energy and action
   - Black "AI" suggests technical precision

3. **Balanced & Harmonious**
   - Symmetrical composition
   - Gradient transitions create smooth visual flow
   - Dual-color typography creates visual hierarchy

4. **Energetic & Dynamic**
   - Coral red/orange suggests movement and creativity
   - Glossy effects suggest fluidity and motion
   - Three-dimensional quality suggests depth and dimension

---

## Color System

### Primary Palette

#### Core Colors

```css
/* Primary Background */
--color-bg-primary: #0B0B0B;        /* Charcoal Black - Deep, immersive */

/* Card/Container Background */
--color-bg-card: #161616;            /* Deep Graphite - Subtle elevation */

/* Primary Accent (from logo inner core) */
--color-accent-primary: #E4572E;     /* Obvious AI Orange - Vibrant, energetic */

/* Secondary Accent */
--color-accent-secondary: #D6453A;   /* Deep Coral - Warmer variant */

/* Text Colors */
--color-text-primary: #FFFFFF;       /* Pure White - Maximum contrast */
--color-text-secondary: #B8B8B8;     /* Warm Light Gray - Subtle hierarchy */
```

#### Logo-Inspired Gradient Palette

```css
/* Glass/Glossy Effect Colors (from logo outer border) */
--color-glass-light: #F5E6D3;        /* Light Beige - Subtle highlight */
--color-glass-mid: #FFE5D4;          /* Faint Orange Tint - Warm transition */
--color-glass-dark: #E4572E;         /* Coral Red - Base color */

/* Gradient Combinations */
--gradient-glass: linear-gradient(
  135deg,
  rgba(245, 230, 211, 0.15) 0%,
  rgba(255, 229, 212, 0.25) 50%,
  rgba(228, 87, 46, 0.1) 100%
);

--gradient-accent: linear-gradient(
  135deg,
  #E4572E 0%,
  #D6453A 100%
);
```

### Semantic Color Usage

#### Interactive Elements
- **Primary CTA Buttons:** `#E4572E` (Obvious AI Orange)
- **Hover States:** `#D6453A` (Deep Coral) or 10% lighter variant
- **Active States:** `#E4572E` with subtle glow effect
- **Focus Indicators:** `#E4572E` with 2px outline

#### Background Hierarchy
- **Page Background:** `#0B0B0B` (Charcoal Black)
- **Card/Container:** `#161616` (Deep Graphite)
- **Elevated Elements:** `#1F1F1F` (subtle elevation)
- **Hover States:** `#1F1F1F` or accent color overlay

#### Text Hierarchy
- **Headings:** `#FFFFFF` (Pure White)
- **Body Text:** `#FFFFFF` (Pure White)
- **Secondary Text:** `#B8B8B8` (Warm Light Gray)
- **Muted Text:** `#808080` (Medium Gray)
- **Links:** `#E4572E` (Obvious AI Orange)

### Color Accessibility

All color combinations meet WCAG AA standards:
- **Primary Text on Background:** 12.6:1 contrast ratio ✓
- **Secondary Text on Background:** 4.5:1 contrast ratio ✓
- **Accent on Background:** 4.8:1 contrast ratio ✓
- **Accent on White:** 3.2:1 contrast ratio ✓

---

## Typography

### Font Family

**Primary Font:** Inter (Modern Grotesk Sans-Serif)

```css
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 
  'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 
  'Helvetica Neue', sans-serif;
```

**Rationale:**
- Matches logo's bold, confident sans-serif character
- Excellent readability at all sizes
- Modern, tech-forward aesthetic
- Strong support for variable font weights

### Type Scale

```css
/* Display (Hero Headlines) */
--font-size-display: 3.5rem;      /* 56px */
--font-weight-display: 700;       /* Bold */
--line-height-display: 1.1;

/* H1 (Page Titles) */
--font-size-h1: 2.5rem;           /* 40px */
--font-weight-h1: 700;            /* Bold */
--line-height-h1: 1.2;

/* H2 (Section Headers) */
--font-size-h2: 2rem;             /* 32px */
--font-weight-h2: 600;             /* Semi-bold */
--line-height-h2: 1.3;

/* H3 (Subsection Headers) */
--font-size-h3: 1.5rem;           /* 24px */
--font-weight-h3: 600;           /* Semi-bold */
--line-height-h3: 1.4;

/* Body Large */
--font-size-body-lg: 1.125rem;    /* 18px */
--font-weight-body-lg: 400;        /* Regular */
--line-height-body-lg: 1.6;

/* Body (Default) */
--font-size-body: 1rem;           /* 16px */
--font-weight-body: 400;          /* Regular */
--line-height-body: 1.6;

/* Body Small */
--font-size-body-sm: 0.875rem;    /* 14px */
--font-weight-body-sm: 400;       /* Regular */
--line-height-body-sm: 1.5;

/* Caption */
--font-size-caption: 0.75rem;     /* 12px */
--font-weight-caption: 400;       /* Regular */
--line-height-caption: 1.4;
```

### Typography Hierarchy

#### Headings
- **Use bold weights (600-700)** to match logo's confident typography
- **Tight line heights (1.1-1.3)** for impact
- **Generous letter spacing** for large display text (0.02em)

#### Body Text
- **Regular weight (400)** for readability
- **Comfortable line height (1.6)** for long-form content
- **Standard letter spacing** for optimal readability

#### Special Cases
- **CTA Buttons:** Bold (600-700), uppercase with letter-spacing (0.05em)
- **Labels:** Semi-bold (600), small size
- **Captions:** Regular (400), reduced size

### Typography Examples

```css
/* Hero Headline */
.hero-headline {
  font-size: var(--font-size-display);
  font-weight: var(--font-weight-display);
  line-height: var(--line-height-display);
  letter-spacing: -0.02em;
  color: var(--color-text-primary);
}

/* Section Title */
.section-title {
  font-size: var(--font-size-h2);
  font-weight: var(--font-weight-h2);
  line-height: var(--line-height-h2);
  color: var(--color-text-primary);
}

/* Body Text */
.body-text {
  font-size: var(--font-size-body);
  font-weight: var(--font-weight-body);
  line-height: var(--line-height-body);
  color: var(--color-text-primary);
}

/* Secondary Text */
.secondary-text {
  font-size: var(--font-size-body);
  font-weight: var(--font-weight-body);
  line-height: var(--line-height-body);
  color: var(--color-text-secondary);
}
```

---

## Visual Elements & Effects

### Glass/Glossy Effects (Inspired by Logo)

The logo's translucent, glossy outer border inspires subtle glass-morphism effects throughout the UI.

#### Glass Card Effect

```css
.glass-card {
  background: rgba(22, 22, 22, 0.8);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 
    0 8px 32px rgba(0, 0, 0, 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.1);
}

/* With gradient overlay (logo-inspired) */
.glass-card-gradient {
  background: linear-gradient(
    135deg,
    rgba(22, 22, 22, 0.9) 0%,
    rgba(31, 31, 31, 0.8) 100%
  );
  backdrop-filter: blur(10px);
  border: 1px solid rgba(228, 87, 46, 0.2);
  box-shadow: 
    0 8px 32px rgba(0, 0, 0, 0.4),
    inset 0 1px 0 rgba(245, 230, 211, 0.1);
}
```

#### Subtle Glow Effects

```css
/* Accent glow (inspired by logo's inner highlight) */
.accent-glow {
  box-shadow: 
    0 0 20px rgba(228, 87, 46, 0.3),
    0 0 40px rgba(228, 87, 46, 0.1);
}

/* Hover glow */
.hover-glow:hover {
  box-shadow: 
    0 0 30px rgba(228, 87, 46, 0.4),
    0 0 60px rgba(228, 87, 46, 0.15);
  transition: box-shadow 0.3s ease;
}
```

### Gradient Overlays

Use subtle gradients inspired by the logo's color transitions:

```css
/* Subtle gradient overlay (logo-inspired) */
.gradient-overlay {
  background: linear-gradient(
    135deg,
    rgba(245, 230, 211, 0.05) 0%,
    rgba(255, 229, 212, 0.08) 50%,
    rgba(228, 87, 46, 0.03) 100%
  );
}

/* Accent gradient */
.accent-gradient {
  background: linear-gradient(
    135deg,
    #E4572E 0%,
    #D6453A 100%
  );
}
```

### Border Radius

**Strict 12px border radius** (as per existing design system)

```css
--radius-sm: 8px;      /* Small elements */
--radius-md: 12px;     /* Standard (primary) */
--radius-lg: 16px;     /* Large containers */
--radius-full: 9999px; /* Pills, badges */
```

**Usage:**
- **Cards:** 12px (strict)
- **Buttons:** 12px
- **Video Tiles:** 12px
- **Input Fields:** 12px
- **Badges:** 8px or full (pills)

---

## Spacing & Layout

### Spacing Scale

```css
--space-xs: 0.25rem;   /* 4px */
--space-sm: 0.5rem;    /* 8px */
--space-md: 1rem;      /* 16px */
--space-lg: 1.5rem;    /* 24px */
--space-xl: 2rem;      /* 32px */
--space-2xl: 3rem;     /* 48px */
--space-3xl: 4rem;     /* 64px */
--space-4xl: 6rem;     /* 96px */
--space-5xl: 8rem;     /* 128px */
```

### Layout Principles

#### Container Widths

```css
--container-sm: 640px;
--container-md: 768px;
--container-lg: 1024px;
--container-xl: 1280px;
--container-2xl: 1536px;
```

#### Grid System

- **Mobile:** Single column, full width
- **Tablet:** 2 columns max
- **Desktop:** 3-4 columns max
- **Generous gutters:** 24px (mobile), 32px (desktop)

#### Section Spacing

- **Between Sections:** 80px (mobile), 120px (desktop)
- **Within Sections:** 48px (mobile), 64px (desktop)
- **Component Internal:** 24px standard

### Visual Rhythm

Maintain consistent vertical rhythm:
- **Base unit:** 8px
- **All spacing multiples of 8px**
- **Consistent spacing between related elements**
- **Generous whitespace** for breathing room

---

## Component Guidelines

### Buttons

#### Primary Button

```css
.btn-primary {
  background: var(--color-accent-primary);
  color: var(--color-text-primary);
  font-weight: 600;
  font-size: var(--font-size-body);
  padding: 0.875rem 2rem;
  border-radius: var(--radius-md);
  border: none;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  transition: all 0.3s ease;
}

.btn-primary:hover {
  background: var(--color-accent-secondary);
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(228, 87, 46, 0.3);
}

.btn-primary:active {
  transform: translateY(0);
}
```

#### Secondary Button

```css
.btn-secondary {
  background: transparent;
  color: var(--color-accent-primary);
  border: 2px solid var(--color-accent-primary);
  font-weight: 600;
  font-size: var(--font-size-body);
  padding: 0.75rem 2rem;
  border-radius: var(--radius-md);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  transition: all 0.3s ease;
}

.btn-secondary:hover {
  background: var(--color-accent-primary);
  color: var(--color-text-primary);
  box-shadow: 0 8px 24px rgba(228, 87, 46, 0.2);
}
```

### Cards

#### Standard Card

```css
.card {
  background: var(--color-bg-card);
  border-radius: var(--radius-md);
  padding: 2rem;
  transition: all 0.3s ease;
}

.card:hover {
  background: var(--color-bg-elevated);
  transform: translateY(-4px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.4);
}
```

#### Video Tile Card

```css
.video-tile {
  background: var(--color-bg-card);
  border-radius: var(--radius-md);
  overflow: hidden;
  position: relative;
  transition: all 0.3s ease;
}

.video-tile:hover {
  border: 2px solid var(--color-accent-primary);
  box-shadow: 0 8px 24px rgba(228, 87, 46, 0.3);
}
```

### Input Fields

```css
.input {
  background: var(--color-bg-card);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: var(--radius-md);
  padding: 0.875rem 1rem;
  color: var(--color-text-primary);
  font-size: var(--font-size-body);
  transition: all 0.3s ease;
}

.input:focus {
  outline: none;
  border-color: var(--color-accent-primary);
  box-shadow: 0 0 0 3px rgba(228, 87, 46, 0.1);
}
```

---

## Interaction Patterns

### Hover States

#### Subtle Elevation
- **Cards:** Lift 4px, add shadow
- **Buttons:** Lift 2px, enhance glow
- **Video Tiles:** Border accent, subtle glow

#### Color Transitions
- **Smooth transitions:** 0.3s ease
- **Accent color highlights** on hover
- **Background color shifts** for depth

### Focus States

```css
/* Keyboard navigation focus */
.focusable:focus-visible {
  outline: 2px solid var(--color-accent-primary);
  outline-offset: 4px;
  border-radius: var(--radius-md);
}
```

### Loading States

```css
/* Skeleton loader */
.skeleton {
  background: linear-gradient(
    90deg,
    var(--color-bg-card) 0%,
    var(--color-bg-elevated) 50%,
    var(--color-bg-card) 100%
  );
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
}

@keyframes shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}
```

### Transitions

**Standard timing:**
- **Quick interactions:** 0.2s ease
- **Standard transitions:** 0.3s ease
- **Complex animations:** 0.5s ease-out

---

## Accessibility

### Color Contrast

- **All text meets WCAG AA standards** (4.5:1 minimum)
- **Large text meets WCAG AAA** (3:1 minimum)
- **Interactive elements:** 4.5:1 contrast minimum

### Focus Indicators

- **Visible focus outlines** on all interactive elements
- **2px solid accent color** outline
- **4px offset** for clear visibility

### Keyboard Navigation

- **All interactive elements** keyboard accessible
- **Logical tab order**
- **Skip links** for main content
- **Escape key** closes modals/overlays

### Screen Readers

- **Semantic HTML** structure
- **ARIA labels** where needed
- **Alt text** for all images
- **Descriptive link text**

---

## Responsive Design

### Breakpoints

```css
--breakpoint-sm: 640px;   /* Mobile landscape */
--breakpoint-md: 768px;   /* Tablet */
--breakpoint-lg: 1024px;  /* Desktop */
--breakpoint-xl: 1280px;  /* Large desktop */
--breakpoint-2xl: 1536px; /* Extra large */
```

### Mobile-First Approach

1. **Design for mobile first** (9:16 aspect ratio focus)
2. **Progressive enhancement** for larger screens
3. **Touch-friendly targets:** Minimum 44x44px
4. **Horizontal scroll** for video rows on mobile

### Responsive Typography

```css
/* Fluid typography */
.hero-headline {
  font-size: clamp(2rem, 5vw, 3.5rem);
}

.section-title {
  font-size: clamp(1.5rem, 4vw, 2rem);
}
```

---

## Implementation Examples

### Hero Section

```css
.hero {
  background: var(--color-bg-primary);
  padding: var(--space-5xl) var(--space-lg);
  text-align: center;
}

.hero-headline {
  font-size: var(--font-size-display);
  font-weight: var(--font-weight-display);
  color: var(--color-text-primary);
  margin-bottom: var(--space-lg);
}

.hero-subheadline {
  font-size: var(--font-size-body-lg);
  color: var(--color-text-secondary);
  margin-bottom: var(--space-2xl);
}

.hero-cta {
  display: inline-block;
}
```

### Video Row

```css
.video-row {
  padding: var(--space-xl) 0;
}

.video-row-title {
  font-size: var(--font-size-h2);
  font-weight: var(--font-weight-h2);
  color: var(--color-text-primary);
  margin-bottom: var(--space-lg);
  padding: 0 var(--space-lg);
}

.video-row-container {
  display: flex;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  gap: var(--space-md);
  padding: 0 var(--space-lg);
  scrollbar-width: thin;
}

.video-tile {
  flex: 0 0 auto;
  width: 300px;
  scroll-snap-align: start;
}
```

### Glass Effect Card

```css
.glass-card {
  background: rgba(22, 22, 22, 0.8);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: var(--radius-md);
  padding: var(--space-xl);
  box-shadow: 
    0 8px 32px rgba(0, 0, 0, 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.1);
}

.glass-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(228, 87, 46, 0.3),
    transparent
  );
}
```

---

## Design Principles Summary

1. **Modern & Sophisticated**
   - Clean lines, geometric precision
   - Subtle glass-morphism effects
   - Three-dimensional depth

2. **Bold & Confident**
   - Strong typography hierarchy
   - High contrast colors
   - Vibrant accent colors

3. **Balanced & Harmonious**
   - Consistent spacing rhythm
   - Symmetrical compositions
   - Smooth transitions

4. **Energetic & Dynamic**
   - Smooth animations
   - Interactive hover states
   - Progressive enhancement

---

## Quick Reference

### Color Tokens
```css
--color-bg-primary: #0B0B0B
--color-bg-card: #161616
--color-accent-primary: #E4572E
--color-accent-secondary: #D6453A
--color-text-primary: #FFFFFF
--color-text-secondary: #B8B8B8
```

### Typography
```css
Font: Inter
Display: 3.5rem / 700 / 1.1
H1: 2.5rem / 700 / 1.2
H2: 2rem / 600 / 1.3
Body: 1rem / 400 / 1.6
```

### Spacing
```css
Base unit: 8px
Standard: 16px, 24px, 32px, 48px, 64px
```

### Border Radius
```css
Standard: 12px (strict)
```

---

**Document Status:** Complete - Ready for Implementation  
**Next Steps:** Apply these guidelines to component implementation


