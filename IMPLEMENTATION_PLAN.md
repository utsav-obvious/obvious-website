# Implementation Plan
## Obvious AI Website

**Version:** 1.0  
**Status:** Ready for Implementation  
**Framework:** Next.js 14+ (App Router)  
**Hosting:** Vercel or Cloudflare Pages  
**Video CDN:** To be determined

---

## Phase 1: Project Setup & Infrastructure

### 1.1 Initialize Next.js Project ✅ COMPLETE
- [x] Create Next.js 14+ project with App Router
  - ✅ Project initialized in `/frontend` directory
  - ✅ Next.js 16.1.1 with App Router
  - ✅ TypeScript configured (Note: Rules prefer JS with JSDoc, but TS is already set up)
  - ✅ Tailwind CSS v4 installed
- [x] Set up ESLint
  - ✅ ESLint configured with `eslint-config-next`
- [x] Set up Prettier
  - ✅ Prettier installed and configured
  - ✅ Format scripts added to `package.json`
  - ✅ `.prettierrc.json` and `.prettierignore` created
- [x] Configure path aliases
  - ✅ Path aliases configured in `tsconfig.json`: `@/*` → `./*`
- [x] Set up type documentation
  - ✅ TypeScript types are used (TypeScript is configured, so TS types replace JSDoc)

### 1.2 Design System Setup
- [x] Review `DESIGN_UX_GUIDELINES.md` for complete design system specifications
- [x] Create design tokens file (`frontend/lib/design-tokens.ts`)
  - ✅ Created with all design system tokens
  - Reference `DESIGN_UX_GUIDELINES.md` sections:
    - Color System (Section 2)
    - Typography (Section 3)
    - Spacing & Layout (Section 5)
    - Visual Elements & Effects (Section 4)
- [x] Configure Tailwind with custom colors from design doc
  - ✅ Tailwind v4 theme configured in `globals.css` with CSS variables
- [x] Set up font loading per typography guidelines
  - ✅ Layout updated to use Inter font (self-hosted via @fontsource/inter)
  - ✅ Font setup completed and tested
  - ✅ All font weights (400, 500, 600, 700) imported
- [x] Create global CSS with design system variables
  - ✅ All CSS variables defined
  - ✅ Typography utilities created
  - ✅ Focus states for accessibility
- [ ] Implement component guidelines from design doc (Section 6)
  - ⏳ Will be done in Phase 2: Core Components

### 1.3 Project Structure ✅ COMPLETE
- [x] Create folder structure in `/frontend`:
  - ✅ `/app/(home)/page.tsx` - Homepage route
  - ✅ `/app/work/[slug]/page.tsx` - Dynamic case study route
  - ✅ `/components/ui/` - Base components directory
  - ✅ `/components/sections/` - Page sections directory
  - ✅ `/components/video/` - Video components directory
  - ✅ `/content/cases/` - Case studies content directory (with README)
  - ✅ `/lib/utils/` - Utility functions directory
  - ✅ `/public/posters/` - Poster images directory
  ```
  /frontend
  /app
    /(home)
        page.tsx ✅
    /work
      /[slug]
          page.tsx ✅
      layout.tsx
  /components
      /ui ✅
      /sections ✅
      /video ✅
  /content
      /cases ✅
      /{case-slug}/
        index.md
        videos.json
  /lib
      /utils ✅
  /public
      /posters ✅
  ```

### 1.4 Hosting Setup
- [ ] Choose hosting: Vercel or Cloudflare Pages
- [ ] Connect GitHub repository
- [ ] Configure build settings
- [ ] Set up environment variables (if needed)
- [ ] Test deployment pipeline

---

## Phase 2: Core Components

### 2.1 Base UI Components ✅ COMPLETE
- [x] Button component
  - ✅ Variants: primary, secondary
  - ✅ Sizes: sm, md, lg
  - ✅ Uses accent color `#E4572E`
  - ✅ Hover effects with lift and glow
- [x] Card component
  - ✅ Background: `#161616`
  - ✅ Border radius: 12px (strict)
  - ✅ Optional hover states (lift and shadow)
- [x] Typography components
  - ✅ Display, Heading1-3, Body, BodyLarge, BodySmall, Caption
  - ✅ Uses Inter font
  - ✅ Proper line heights and weights
- [x] Container/Layout components
  - ✅ Max width constraints (sm, md, lg, xl, 2xl, full)
  - ✅ Responsive padding

### 2.2 Video Components ✅ COMPLETE
- [x] `VideoTile` component
  - ✅ Props: `videoUrl`, `posterUrl`, `title?`, `onClick`, `aspectRatio?`, `containerHeight?`, `objectFit?`
  - ✅ Features:
    - ✅ Poster image (immediate render)
    - ✅ Lazy video loading (Intersection Observer)
    - ✅ Hover handler (desktop)
    - ✅ Autoplay on hover/viewport entry (muted)
    - ✅ Seamless looping
    - ✅ Loading state
    - ✅ **Aspect ratio handling:**
      - ✅ Support different aspect ratios via `objectFit` prop (cover/contain)
      - ✅ Container: Fixed height, flexible width for consistent row appearance
      - ✅ Video element: `object-fit: cover` or `contain` to fill container while preserving aspect ratio
      - ✅ Letterboxing/pillarboxing handled via CSS (black bars if needed)
  - ✅ Styling:
    - ✅ Border radius: 12px
    - ✅ Background: `#161616`
    - ✅ Hover accent: `#E4572E` with glow effect
    - ✅ Container: Fixed height, flexible width
- [x] `VideoPlayer` component
  - ✅ Progressive loading (poster → low quality → high quality)
  - ✅ Connection-aware quality selection (480p, 720p, 1080p)
  - ✅ Error handling with poster fallback
  - ✅ **Preserves video aspect ratio** (no forced cropping)
  - ✅ Quality variants support
- [x] `VideoRow` component (Netflix-style)
  - ✅ Horizontal scroll with smooth behavior
  - ✅ Scroll snap (mandatory)
  - ✅ Touch-friendly (touch scrolling)
  - ✅ Keyboard navigation (arrow keys)
  - ✅ Scroll arrows (left/right)
  - ✅ **Consistent tile heights** regardless of video aspect ratio
  - ✅ Custom scrollbar styling

### 2.3 Layout Components ✅ COMPLETE
- [x] Header/Navigation
  - ✅ Minimal navigation: Work, Services (optional), Contact
  - ✅ Sticky positioning with scroll effect
  - ✅ Logo link to homepage
  - ✅ "Book Call" CTA button
  - ✅ Hover effects on nav links
  - ✅ Responsive design
- [x] Footer
  - ✅ CTA section (hard conversion)
  - ✅ Re-state value proposition
  - ✅ Primary CTA button ("Book a Call")
  - ✅ Secondary CTA button ("Get Started")
  - ✅ Footer links (Work, Contact, Privacy, Terms)
  - ✅ Copyright notice
  - ✅ Integrated into root layout

---

## Phase 3: Homepage Implementation

### 3.1 Hero Section ✅ COMPLETE
- [x] Create `Hero` component
  - ✅ One-line value proposition
  - ✅ One credibility line (logos/metrics)
  - ✅ Single primary CTA ("View Work" or "Book Call")
  - ✅ No grids, no carousels, no autoplay videos
- [x] Implement smooth scroll to first row on "View Work" click
  - ✅ Smooth scroll to #video-rows section
- [x] Mobile-first responsive design
  - ✅ Responsive typography and spacing
- [ ] Performance: LCP < 2.5s (to be tested)

### 3.2 Proof Strip ✅ COMPLETE
- [x] Create `ProofStrip` component
  - ✅ Horizontal scroll on mobile
  - ✅ Minimal height
  - ✅ Secondary text color for captions
  - ✅ Content: Client logos, metrics, platforms
- [x] Implement horizontal scroll with scroll-snap
  - ✅ Scroll snap behavior
  - ✅ Custom scrollbar styling
- [ ] Add logos/assets (placeholder data ready)

### 3.3 Netflix-Style Rows ✅ COMPLETE
- [x] Create `VideoRow` component (already done in Phase 2.2)
  - ✅ Horizontal scrolling
  - ✅ Max 8-10 tiles per row
  - ✅ Scroll snap behavior
  - ✅ Touch-friendly
- [x] Create `VideoRows` container
  - ✅ Max 5 rows support
  - ✅ Ordered by commercial importance
  - ✅ Row titles (e.g., "AI Ads That Convert")
- [x] Implement row logic:
  - ✅ Each row answers: "If I hire Obvious AI for THIS, what will I get?"
- [ ] Performance optimizations (future):
  - Virtual scrolling (can be added later)
  - Render only visible tiles + buffer
  - Unmount off-screen videos

### 3.4 Mid-Page CTA ✅ COMPLETE
- [x] Create `MidPageCTA` component
  - ✅ Placement: After 1-2 Netflix rows
  - ✅ One intent-based line
  - ✅ One CTA button
  - ✅ Soft conversion focus

### 3.5 Homepage Assembly ✅ COMPLETE
- [x] Assemble homepage sections in order:
  1. ✅ Hero
  2. ✅ Proof Strip
  3. ✅ Video Rows (max 5)
  4. ✅ Mid-Page CTA (after 1-2 rows)
  5. ✅ More Video Rows (if applicable) - structure ready
  6. ✅ Footer CTA (already in layout)
- [x] Implement smooth scrolling between sections
  - ✅ Smooth scroll to video rows on "View Work" click
- [ ] Test performance metrics (LCP, FID, CLS) - to be tested

---

## Phase 4: Case Study Pages

### 4.1 Content Structure
- [ ] Create content folder structure in `/frontend`:
  ```
  /frontend/content/cases/
    /ai-ads-that-convert/
      index.md
      videos.json
    /ugc-style-videos/
      index.md
      videos.json
  ```
- [ ] Define Markdown frontmatter schema:
  ```yaml
  title: "Case Study Title"
  client: "Client Name"
  useCase: "Use case description"
  problem: "Problem statement"
  solution: "Why this approach worked"
  format: "Video format"
  platform: "Platform name"
  turnaround: "Turnaround time"
  slug: "case-slug"
  ```
- [ ] Define `videos.json` schema:
  ```json
  {
    "tiles": [...],
    "casePageVideo": {...}
  }
  ```

### 4.2 Case Page Template
- [ ] Create dynamic route: `/work/[slug]/page.jsx`
- [ ] Implement content loading:
  - Read Markdown file
  - Read `videos.json`
  - Parse frontmatter
- [ ] Create case page sections:
  1. Final video(s) - Full quality, progressive loading
  2. Context section:
     - Client / use-case
     - Problem statement
  3. Why this approach worked
  4. Output details:
     - Format
     - Platform
     - Turnaround time
  5. CTA (Book Call / Contact)
- [ ] Design: Skimmable blocks, visuals > text

### 4.3 Case Page Components
- [ ] `CaseHero` - Video section with full quality playback
- [ ] `CaseContext` - Client, use-case, problem
- [ ] `CaseSolution` - Why approach worked
- [ ] `CaseDetails` - Format, platform, turnaround
- [ ] `CaseCTA` - Conversion CTA

---

## Phase 5: Video Optimization & Performance

### 5.1 Video Loading Strategy
- [ ] Implement Intersection Observer for viewport detection
- [ ] Implement hover handlers for desktop
- [ ] Implement preload strategy:
  - Only preload first row's first 3 videos
  - Lazy load rest on scroll
- [ ] Implement connection-aware quality selection
- [ ] Implement automatic cleanup of off-screen videos
- [ ] **Implement aspect ratio detection:**
  - Detect video aspect ratio on load
  - Apply appropriate CSS (`object-fit: cover` or `contain`)
  - Handle letterboxing/pillarboxing gracefully
  - Ensure consistent tile appearance in rows

### 5.2 Performance Optimizations
- [ ] Optimize video loading:
  - Poster image first (< 50KB WebP)
  - Low-quality preview on hover/viewport entry
  - Upgrade quality based on connection
  - Preload next loop iteration
- [ ] Implement video preloading priority queue
- [ ] Add error handling with poster fallback
- [ ] Test video load time: < 500ms to first frame

### 5.3 Static Asset Optimization
- [ ] Configure Next.js Image optimization
- [ ] Optimize poster images (WebP, < 50KB)
- [ ] Implement lazy loading for images
- [ ] Set up font optimization:
  - Self-host Inter font
  - Use `font-display: swap`
  - Preload critical fonts

### 5.4 JavaScript Optimization
- [ ] Code splitting:
  - Route-based splitting
  - Component-based splitting
  - Lazy load video components
- [ ] Use Server Components where possible
- [ ] Implement `React.memo` for expensive renders
- [ ] Target: Initial bundle < 100KB gzipped

---

## Phase 6: Content Management

### 6.1 Content Loading Utilities
- [ ] Create `frontend/lib/content.js` (or `.ts`):
  - `getAllCases()` - Get all case studies
  - `getCaseBySlug(slug)` - Get single case study
  - `getCaseVideos(slug)` - Get videos for case
- [ ] Implement Markdown parsing
- [ ] Implement JSON loading for videos
- [ ] Add JSDoc type definitions for content

### 6.2 Content Types
- [ ] Define JSDoc type definitions:
  ```javascript
  /**
   * @typedef {Object} CaseStudy
   * @property {string} title - Case study title
   * @property {string} client - Client name
   * @property {string} useCase - Use case description
   * @property {string} problem - Problem statement
   * @property {string} solution - Why this approach worked
   * @property {string} format - Video format
   * @property {string} platform - Platform name
   * @property {string} turnaround - Turnaround time
   * @property {string} slug - Case study slug
   */
  
  /**
   * @typedef {Object} VideoTile
   * @property {string} videoUrl - CloudFront CDN URL
   * @property {string} posterUrl - Poster image URL
   * @property {string} [title] - Optional video title
   */
  
  /**
   * @typedef {Object} CaseVideos
   * @property {VideoTile[]} tiles - Array of video tiles
   * @property {Object} casePageVideo - Main case page video
   * @property {string} casePageVideo.videoUrl - CloudFront CDN URL
   * @property {string} casePageVideo.posterUrl - Poster image URL
   * @property {Object} [casePageVideo.variants] - Optional quality variants
   * @property {string} [casePageVideo.variants."480p"] - 480p variant URL
   * @property {string} [casePageVideo.variants."720p"] - 720p variant URL
   * @property {string} [casePageVideo.variants."1080p"] - 1080p variant URL
   */
  ```

### 6.3 Content Examples
- [ ] Create example case study:
  - Markdown file with frontmatter
  - `videos.json` with CloudFront URLs
  - Test data structure

---

## Phase 7: Styling & Design System

### 7.1 Global Styles
- [ ] Reference `DESIGN_UX_GUIDELINES.md` for complete specifications
- [ ] Set up global CSS:
  - Reset/normalize
  - Design token variables (from design doc Section 2: Color System)
  - Typography base styles (from design doc Section 3: Typography)
  - Color system implementation
- [ ] Configure Tailwind:
  - Custom colors from design doc (Section 2)
  - Custom spacing scale (from design doc Section 5: Spacing & Layout)
  - Border radius specifications (from design doc)
- [ ] Mobile-first responsive breakpoints (from design doc Section 9: Responsive Design)

### 7.2 Component Styling
- [ ] Reference `DESIGN_UX_GUIDELINES.md` Section 6: Component Guidelines
- [ ] Style all components per design system:
  - Colors: Follow design doc Section 2 (Color System)
  - Typography: Follow design doc Section 3 (Typography)
  - Spacing: Follow design doc Section 5 (Spacing & Layout)
  - Visual elements: Follow design doc Section 4 (Visual Elements & Effects)
  - Border radius: As specified in design doc
- [ ] Implement interaction patterns (from design doc Section 7: Interaction Patterns)
- [ ] Implement hover states per design doc
- [ ] Implement focus states (from design doc Section 8: Accessibility)

### 7.3 Responsive Design
- [ ] Mobile-first approach (9:16 aspect ratio focus)
- [ ] Tablet breakpoints
- [ ] Desktop breakpoints
- [ ] Test horizontal scroll on mobile
- [ ] Test touch interactions

---

## Phase 8: Performance & Testing

### 8.1 Performance Budget
- [ ] Set up performance budgets:
  - Initial HTML: < 50KB
  - Critical CSS: < 14KB
  - Initial JS: < 100KB gzipped
  - Tile Video: < 2MB per video
  - Poster Image: < 50KB per image
  - Font Files: < 100KB total
- [ ] Implement performance monitoring
- [ ] Set up Lighthouse CI

### 8.2 Performance Testing
- [ ] Test Core Web Vitals:
  - LCP: < 2.5s
  - FID: < 100ms
  - CLS: < 0.1
- [ ] Test video loading:
  - Time to first frame: < 500ms
  - Smooth playback
  - Loop performance
- [ ] Test on various connections:
  - 3G: Critical content < 3s
  - 4G: Full page load < 2s
  - 5G/WiFi: Instant load
- [ ] Test on mobile devices
- [ ] Test horizontal scroll performance (60fps)

### 8.3 Video-Specific Testing
- [ ] Test video load on hover
- [ ] Test smooth looping playback
- [ ] Test quality switching
- [ ] Test multiple videos in viewport
- [ ] Test memory usage with many videos
- [ ] Test error handling (fallback to poster)

---

## Phase 9: Deployment & CI/CD

### 9.1 Build Configuration
- [ ] Configure Next.js build:
  - Static export (if using Cloudflare Pages)
  - Or standard Next.js build (if using Vercel)
- [ ] Optimize build output
- [ ] Set up environment variables
- [ ] Configure cache headers

### 9.2 CI/CD Pipeline
- [ ] Set up GitHub Actions:
  - On push to main: Build → Test → Deploy
  - On PR: Build → Test → Preview deployment
- [ ] Add Lighthouse CI:
  - Automated performance testing
  - Performance budget enforcement
- [ ] Add visual regression testing (optional)
- [ ] Configure deployment to hosting platform

### 9.3 Deployment Checklist
- [ ] Test production build locally
- [ ] Verify all assets load correctly
- [ ] Verify CDN URLs work
- [ ] Test video playback in production
- [ ] Verify performance metrics
- [ ] Test on multiple devices/browsers
- [ ] Set up monitoring (if needed)

---

## Phase 10: Content & Video Setup

### 10.1 Video Optimization
- [ ] Use optimization script: `node scripts/optimize-videos.js ./videos`
- [ ] Optimize all videos for tile previews:
  - 720p max dimensions, < 2MB, 3-5s loops
  - **Preserve original aspect ratio** (don't force 16:9)
  - Generate poster images matching video aspect ratio
- [ ] Optimize case page videos (if needed):
  - Multiple quality variants (480p, 720p, 1080p)
  - **Preserve aspect ratio across all quality variants**
- [ ] **Test with different aspect ratios:**
  - 16:9 (landscape)
  - 9:16 (vertical/portrait)
  - 1:1 (square)
  - 4:3 (traditional)
  - Other ratios as needed

### 10.2 Video Upload (Manual)
- [ ] Upload optimized videos to CDN:
  - Organize by case study: `cases/{case-slug}/{video-name}.mp4`
  - Use CDN provider's upload method (Console, CLI, or SDK)
- [ ] Verify CDN distribution
- [ ] Test CDN URLs
- [ ] Document CDN URL pattern

### 10.3 Content Creation
- [ ] Create case study Markdown files
- [ ] Add CDN URLs to `videos.json` files
- [ ] Add poster images to `/frontend/public/posters/`
- [ ] Verify all content loads correctly
- [ ] Test case study pages

---

## Phase 11: Final Polish & Launch

### 11.1 Accessibility
- [ ] Add ARIA labels where needed
- [ ] Test keyboard navigation
- [ ] Test screen reader compatibility
- [ ] Ensure color contrast meets WCAG AA
- [ ] Add focus indicators

### 11.2 SEO (Basic)
- [ ] Add meta tags (title, description)
- [ ] Add Open Graph tags
- [ ] Add structured data (if needed)
- [ ] Test social sharing previews

### 11.3 Final Testing
- [ ] Cross-browser testing:
  - Chrome, Firefox, Safari, Edge
- [ ] Cross-device testing:
  - Mobile (iOS, Android)
  - Tablet
  - Desktop
- [ ] Performance audit:
  - Lighthouse score > 90
  - All Core Web Vitals pass
- [ ] Video playback testing:
  - All videos load correctly
  - Smooth playback
  - No errors

### 11.4 Launch Checklist
- [ ] All content finalized
- [ ] All videos uploaded and URLs added
- [ ] Performance targets met
- [ ] All tests passing
- [ ] Production deployment successful
- [ ] Monitoring set up (if needed)
- [ ] Documentation complete

---

## Technical Specifications Reference

### Performance Targets
- Video Loading: < 500ms to first frame
- Static Assets TTFB: < 200ms
- LCP: < 2.5s
- FID: < 100ms
- CLS: < 0.1

### Design System
- **Reference:** See `DESIGN_UX_GUIDELINES.md` for complete design system
- Colors: See design doc Section 2 (Color System)
- Typography: See design doc Section 3 (Typography)
- Spacing & Layout: See design doc Section 5 (Spacing & Layout)
- Visual Elements: See design doc Section 4 (Visual Elements & Effects)
- Component Guidelines: See design doc Section 6 (Component Guidelines)
- Interaction Patterns: See design doc Section 7 (Interaction Patterns)
- Accessibility: See design doc Section 8 (Accessibility)
- Responsive Design: See design doc Section 9 (Responsive Design)

### Video Specifications
- Tile Previews: 720p max dimensions, < 2MB, 3-5s loops, MP4 (H.264)
- **Aspect Ratios: Support multiple aspect ratios (16:9, 9:16, 1:1, 4:3, etc.)**
- **Aspect Ratio Handling: Preserve original ratio, scale to fit max dimensions**
- Case Page: Multiple quality variants (480p, 720p, 1080p), preserve aspect ratio
- Poster Images: WebP, < 50KB, match video aspect ratio

### Content Structure
- Max 5 rows on homepage
- Max 8-10 tiles per row
- Case studies in `/frontend/content/cases/{slug}/`

---

## Notes

- **All video uploads are manual** - No automation, no build-time processing
- **CDN URLs must be manually added** to `videos.json` files
- **Performance is critical** - Test early and often
- **Mobile-first** - Design and test for mobile first
- **No analytics** - Per requirements, no third-party analytics

---

## Quick Start Commands

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies (if not already installed)
npm install

# Run development server
npm run dev

# Optimize videos (from root directory)
node scripts/optimize-videos.js ./videos --type tile

# Build for production
npm run build

# Deploy (after connecting to hosting)
# Vercel: vercel deploy (from frontend directory)
# Cloudflare Pages: Auto-deploy on push to main
```

---

**Status:** Ready for implementation  
**Last Updated:** 2024

