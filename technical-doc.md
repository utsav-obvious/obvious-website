# Technical Architecture Document
## Obvious AI Website

**Version:** 1.0  
**Date:** 2024  
**Focus:** High-performance video & static asset delivery

---

## Executive Summary

### Key Decisions
- **Video Storage:** AWS CDN (CloudFront + S3)
- **Video Hosting:** AWS S3 with CloudFront CDN
- **Hosting:** Cloudflare Pages or Vercel (free tier)
- **Framework:** Next.js 14+ (App Router)
- **CMS:** Git-based (Markdown/JSON files)
- **Analytics:** None (per requirements)

### Architecture Highlights
- **Video Pipeline:** **100% Manual upload** → AWS S3 → CloudFront CDN → Website
- **Processing:** Optional local optimization before manual upload
- **No Automation:** All video uploads and URL management are manual
- **Performance Target:** < 500ms video first frame, < 200ms static asset TTFB
- **Cost:** ~$15-25/month (AWS S3 + CloudFront, scales with usage)

### Critical Workflow (All Manual)
1. **Manually optimize** videos locally (optional, using FFmpeg script)
2. **Manually upload** optimized videos to AWS S3 bucket
3. CloudFront CDN automatically distributes videos globally
4. **Manually copy** CloudFront CDN URLs to content files (`videos.json`)
5. Build static site with video references
6. Served via CDN edge network

---

## 1. Performance Requirements

### Core Objectives
- **Video Loading:** < 500ms to first frame for tile previews (3-5s loops)
- **Static Assets:** < 200ms Time to First Byte (TTFB)
- **Largest Contentful Paint (LCP):** < 2.5s
- **First Input Delay (FID):** < 100ms
- **Cumulative Layout Shift (CLS):** < 0.1

### Video-Specific Targets
- Tile preview videos: 3-5s loops, < 2MB per video
- Case page videos: Full quality, progressive loading
- Autoplay on hover/viewport entry (muted)
- Smooth horizontal scroll performance (60fps)

---

## 2. Architecture Overview

### 2.1 High-Level Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    CDN Edge Network                      │
│  (Cloudflare Pages / Vercel Edge)                       │
│  - Static assets (HTML, CSS, JS, images)                │
│  - Videos (optimized MP4, served from CDN)              │
└─────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────┐
│              Static Site Generator                       │
│  (Next.js 14+ App Router)                               │
│  - Pre-rendered pages                                    │
│  - ISR for dynamic content                               │
└─────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────┐
│              Content Management                          │
│  (Git-based: Markdown/JSON)                             │
│  - Case study metadata                                   │
│  - Video CDN URLs                                        │
└─────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────┐
│              Video Storage                               │
│  (AWS S3 + CloudFront CDN)                             │
│  - Manually uploaded optimized videos                    │
│  - Organized by case study                              │
│  - Served via CloudFront edge network                    │
└─────────────────────────────────────────────────────────┘
```

### 2.2 Architecture Principles

1. **Edge-First:** Serve all static content from CDN edge locations
2. **Progressive Enhancement:** Load critical content first, enhance progressively
3. **Lazy Loading:** Videos load only when entering viewport or on hover
4. **Adaptive Quality:** Serve video quality based on connection speed
5. **Minimal JavaScript:** Ship only essential JS, defer non-critical code

---

## 3. Technology Stack Recommendations

### 3.1 Frontend Framework

**Recommended: Next.js 14+ (App Router)**

**Rationale:**
- Built-in image optimization (`next/image`)
- Server Components for reduced JS bundle
- Static Site Generation (SSG) + Incremental Static Regeneration (ISR)
- Edge runtime support
- Excellent performance out of the box

**Alternatives:**
- **Astro:** Excellent for content-heavy sites, minimal JS shipped
- **Remix:** Great for progressive enhancement
- **SvelteKit:** Small bundle size, excellent performance

### 3.2 Video Hosting & Storage

**Selected: AWS S3 + CloudFront CDN**

**AWS S3 (Storage):**
- Scalable object storage
- Organize videos in buckets by case study
- Simple upload via AWS CLI, SDK, or Console
- Versioning and lifecycle policies available
- Cost-effective storage pricing

**CloudFront CDN (Delivery):**
- Global edge network (300+ locations)
- Automatic caching and distribution
- Low latency video delivery
- Custom domain support
- SSL/TLS encryption
- Request/response compression

**Manual Workflow:**
1. **Manually optimize** videos locally (optional, using FFmpeg script)
2. **Manually upload** optimized videos to AWS S3 bucket (via Console, CLI, or SDK)
3. CloudFront CDN automatically distributes videos globally (after manual upload)
4. **Manually copy** CloudFront CDN URLs to content files (Markdown/JSON)
5. Build static site with video references
6. Videos served via CloudFront edge network

**Note:** Video uploads are completely manual. No automation, no build-time processing, no CI/CD integration.

**Configuration:**
- S3 bucket with public read access (or CloudFront OAC)
- CloudFront distribution pointing to S3 bucket
- CORS configured for website domain
- Cache policies optimized for video delivery

### 3.3 CDN & Hosting

**Recommended: Vercel or Cloudflare Pages**

**Vercel:**
- **Free tier:** 100GB bandwidth/month, unlimited requests
- Excellent Next.js integration (made by Next.js creators)
- Zero-config deployment
- Built-in Vercel Blob Storage for videos
- Automatic HTTPS
- Edge network for global distribution

**Cloudflare Pages:**
- **Free tier:** Unlimited bandwidth, unlimited requests
- Excellent performance (global edge network)
- Zero-config deployment
- Built-in Cloudflare R2 for videos (free egress)
- Automatic HTTPS
- Good Next.js support

**Decision:** Choose based on preference - both are excellent. Vercel has better Next.js integration, Cloudflare Pages has unlimited bandwidth.

### 3.4 Content Management

**Selected: Git-based CMS (Markdown/JSON)**

**Implementation:**
- Case studies stored as Markdown files in `/content/cases/`
- Video metadata stored in JSON alongside Markdown
- Build-time processing generates static pages
- Version control built-in (Git)
- Fast builds (no API calls during build)
- No CMS API latency

**Structure:**
```
/content/
  /cases/
    ai-ads-that-convert/
      index.md (case study content)
      videos.json (video references)
    ugc-style-videos/
      index.md
      videos.json
```

### 3.5 Image Optimization

**Built-in Solutions:**
- Next.js Image component (automatic WebP/AVIF conversion)
- Cloudflare Images (if using Cloudflare)
- Sharp (for build-time optimization)

---

## 4. Video Upload & Storage Workflow

### 4.1 Manual Upload Process

**100% Manual Workflow (No Automation):**
1. **Optimize videos locally** (optional, using FFmpeg script)
2. **Manually upload** optimized videos to AWS S3 bucket (via AWS Console, CLI, or SDK)
3. **Manually copy** CloudFront CDN URLs to content files (`videos.json`)
4. **Commit** content files to Git
5. Build and deploy

**Important:** All video uploads are manual. There is no automated pipeline, no build-time processing, and no CI/CD integration for video uploads.

### 4.2 Video Optimization (Optional)

**Before Upload:** Optionally optimize videos locally for better performance.

**Tile Preview Optimization (3-5s loop):**
```bash
# Preserves aspect ratio, scales to fit max 1280x720
ffmpeg -i input.mp4 \
  -vf "scale=1280:720:force_original_aspect_ratio=decrease,pad=1280:720:(ow-iw)/2:(oh-ih)/2:black" \
  -c:v libx264 -preset slow -crf 23 \
  -b:v 1.5M -maxrate 2M -bufsize 4M \
  -an -t 5 \
  output-tile.mp4

# Alternative: Preserve aspect ratio without padding (letterboxing in CSS)
ffmpeg -i input.mp4 \
  -vf "scale='min(1280,iw)':'min(720,ih)':force_original_aspect_ratio=decrease" \
  -c:v libx264 -preset slow -crf 23 \
  -b:v 1.5M -maxrate 2M -bufsize 4M \
  -an -t 5 \
  output-tile.mp4
```

**Note:** The first command adds black padding to force 16:9, the second preserves original aspect ratio. Choose based on design preference.

**Poster Image Generation:**
```bash
ffmpeg -i input.mp4 -vf "scale=1280:720" -frames:v 1 \
  -q:v 2 output-poster.webp
```

**Case Page Optimization (Multiple Qualities - Optional):**
```bash
# 480p variant
ffmpeg -i input.mp4 -vf "scale=854:480" -c:v libx264 \
  -preset slow -crf 23 -b:v 800k output-480p.mp4

# 720p variant
ffmpeg -i input.mp4 -vf "scale=1280:720" -c:v libx264 \
  -preset slow -crf 23 -b:v 1.5M output-720p.mp4

# 1080p variant
ffmpeg -i input.mp4 -vf "scale=1920:1080" -c:v libx264 \
  -preset slow -crf 23 -b:v 3M output-1080p.mp4
```

### 4.3 Upload Methods

**AWS S3 Upload:**

**Via AWS CLI:**
```bash
# Upload single file
aws s3 cp video.mp4 s3://your-bucket-name/cases/case-slug/video.mp4

# Upload entire folder
aws s3 sync ./optimized s3://your-bucket-name/cases/ --recursive

# Set public read access (if using public bucket)
aws s3 cp video.mp4 s3://your-bucket-name/cases/case-slug/video.mp4 --acl public-read
```

**Via AWS Console:**
- Navigate to S3 bucket in AWS Console
- Upload files through web interface
- Organize by case study folders

**Via AWS SDK (Node.js/Python/etc.):**
```javascript
// Example Node.js
const AWS = require('aws-sdk');
const s3 = new AWS.S3();

await s3.putObject({
  Bucket: 'your-bucket-name',
  Key: 'cases/case-slug/video.mp4',
  Body: fs.readFileSync('video.mp4'),
  ContentType: 'video/mp4',
  ACL: 'public-read' // or use CloudFront OAC
}).promise();
```

**CloudFront CDN URLs:**
After upload, videos are accessible via CloudFront distribution URL:
```
https://d1234567890.cloudfront.net/cases/case-slug/video.mp4
```

### 4.4 Content File Structure

**Example: `/content/cases/ai-ads-that-convert/videos.json`**
```json
{
  "tiles": [
    {
      "videoUrl": "https://d1234567890.cloudfront.net/cases/ai-ads-that-convert/tile-1.mp4",
      "posterUrl": "/posters/ai-ads-tile-1.webp",
      "title": "E-commerce Ad Example"
    }
  ],
  "casePageVideo": {
    "videoUrl": "https://d1234567890.cloudfront.net/cases/ai-ads-that-convert/case-video.mp4",
    "posterUrl": "/posters/ai-ads-case-poster.webp",
    "variants": {
      "480p": "https://d1234567890.cloudfront.net/cases/ai-ads-that-convert/case-video-480p.mp4",
      "720p": "https://d1234567890.cloudfront.net/cases/ai-ads-that-convert/case-video-720p.mp4",
      "1080p": "https://d1234567890.cloudfront.net/cases/ai-ads-that-convert/case-video-1080p.mp4"
    }
  }
}
```

**Note:** CloudFront CDN URLs are **manually stored** directly in content files. No build-time processing, no automation - all video uploads and URL management are manual.

---

## 5. Video Optimization Strategy

### 5.1 Video Encoding Specifications

**Tile Preview Videos (3-5s loops):**
- **Format:** MP4 (H.264) + WebM (VP9) fallback
- **Resolution:** Max 1280x720 (720p) or equivalent for different aspect ratios
- **Aspect Ratios:** Videos can have different aspect ratios (16:9, 9:16, 1:1, etc.)
- **Optimization:** Preserve original aspect ratio, scale to fit max dimensions
- **Bitrate:** 1-2 Mbps
- **Frame Rate:** 24-30fps
- **Target Size:** < 2MB per video
- **Audio:** Muted (no audio track needed)

**Case Page Videos:**
- **Format:** Adaptive streaming (HLS/DASH)
- **Resolutions:** 480p, 720p, 1080p variants (preserving aspect ratio)
- **Aspect Ratios:** Preserve original aspect ratio across all quality variants
- **Progressive Enhancement:** Start with 480p, upgrade based on connection

### 5.2 Video Delivery Strategy

**1. Preload Strategy:**
```javascript
// Only preload first row's first 3 videos
// Lazy load rest on scroll
```

**2. Intersection Observer:**
```javascript
// Load video when tile enters viewport
// Start playback when hovered (desktop) or visible (mobile)
```

**3. Quality Selection:**
```javascript
// Use Network Information API or connection speed detection
// Serve appropriate quality variant
```

**4. Thumbnail Fallback:**
```javascript
// Show poster image immediately
// Replace with video on hover/viewport entry
// Fallback to poster if video fails to load
```

### 5.3 Video Loading Implementation

**Progressive Loading Pattern:**
1. **Initial Load:** Poster image (WebP, < 50KB)
2. **On Hover/Viewport Entry:** Load low-quality preview (480p, < 500KB)
3. **On Play:** Upgrade to higher quality if connection allows
4. **Loop:** Preload next iteration for seamless looping

**Code Pattern:**
```javascript
// Pseudo-code structure
- Intersection Observer for viewport detection
- Hover event listeners for desktop
- Video preloading with priority queue
- Connection-aware quality selection
- Automatic cleanup of off-screen videos
```

---

## 6. Static Asset Optimization

### 5.1 Asset Pipeline

**Build-Time Optimization:**
- **Images:** Convert to WebP/AVIF, generate responsive sizes
- **CSS:** Minify, purge unused styles, critical CSS inlining
- **JavaScript:** Code splitting, tree shaking, minification
- **Fonts:** Subset fonts, preload critical fonts, use `font-display: swap`

### 5.2 Caching Strategy

**Static Assets:**
- **Cache-Control:** `public, max-age=31536000, immutable`
- **Versioned URLs:** `/assets/v1.2.3/script.js` for cache busting
- **Service Worker:** Cache static assets for offline-first

**Dynamic Content:**
- **Cache-Control:** `public, s-maxage=3600, stale-while-revalidate=86400`
- **ISR:** Revalidate every hour, serve stale content while revalidating

### 5.3 Font Optimization

**Strategy:**
- Use system fonts where possible (SF Pro on macOS, Inter fallback)
- Self-host fonts (no Google Fonts API latency)
- Preload critical font files
- Use `font-display: swap` for non-blocking font loading

---

## 7. Performance Optimizations

### 6.1 Critical Rendering Path

**Optimizations:**
1. **Inline Critical CSS:** First 14KB of CSS in `<head>`
2. **Defer Non-Critical JS:** Load below-the-fold scripts async
3. **Preconnect:** DNS prefetch for video/CDN domains
4. **Resource Hints:** `preload` for critical assets, `prefetch` for likely next pages

### 6.2 JavaScript Optimization

**Bundle Strategy:**
- **Initial Bundle:** < 100KB gzipped
- **Code Splitting:** Route-based + component-based
- **Dynamic Imports:** Lazy load video player, analytics, etc.
- **Tree Shaking:** Remove unused code

**Framework-Specific:**
- **Next.js:** Use Server Components (zero JS shipped)
- **React:** Lazy load components, use `React.memo` for expensive renders

### 6.3 Image Optimization

**Strategy:**
- **Format:** WebP with JPEG fallback
- **Responsive Images:** `srcset` with multiple sizes
- **Lazy Loading:** Native `loading="lazy"` attribute
- **Placeholder:** Blur-up or low-quality placeholder

---

## 8. Infrastructure & CDN

### 7.1 CDN Configuration

**Edge Caching:**
- **Static Assets:** Cache at edge, 1 year TTL
- **HTML Pages:** Cache at edge, 1 hour TTL, stale-while-revalidate
- **Video:** Cache at edge, 7 days TTL

**Geographic Distribution:**
- Deploy to multiple edge locations
- Route users to nearest edge
- Automatic failover

### 7.2 Video CDN Configuration

**AWS S3 Setup:**
- Create S3 bucket (e.g., `obvious-ai-videos`)
- Configure bucket policy for CloudFront access
- Organize videos by case study: `cases/{case-slug}/{video-name}.mp4`
- Enable versioning (optional, for rollback capability)
- Set lifecycle policies (optional, for cost optimization)

**CloudFront Distribution:**
- Create CloudFront distribution pointing to S3 bucket
- Configure Origin Access Control (OAC) or Origin Access Identity (OAI)
- Set up custom domain (optional): `videos.obvious.ai`
- Configure cache behaviors:
  - Video files: Long cache (7-30 days)
  - Headers: Cache-Control, ETag
- Enable compression (Gzip/Brotli)
- Configure CORS headers for website domain

**Security & Access:**
- Use CloudFront OAC/OAI instead of public S3 bucket (recommended)
- Restrict S3 bucket access to CloudFront only
- Configure CORS for website domain
- Set appropriate cache headers

**Video Organization:**
- S3 bucket structure: `cases/{case-slug}/{video-name}.mp4`
- CloudFront URL format: `https://{distribution-id}.cloudfront.net/cases/{case-slug}/{video-name}.mp4`
- **Manually store** CloudFront URLs directly in content JSON files
- **No build-time processing** - all videos are manually uploaded and URLs manually added to content files

### 7.3 Performance Monitoring

**Built-in Monitoring:**
- Cloudflare Pages Analytics (free, privacy-focused)
- Lighthouse CI in CI/CD pipeline
- Chrome DevTools Performance profiling

**Key Metrics to Track:**
- Video load time (time to first frame)
- Video playback start time
- Static asset load times
- LCP, FID, CLS scores

**Note:** No third-party analytics required per requirements

---

## 9. Implementation Details

### 9.1 Video Component Architecture

**Component Structure:**
```
VideoTile
├── Container (fixed aspect ratio or flexible)
│   ├── AspectRatioWrapper (handles different ratios)
│   │   ├── PosterImage (immediate render, object-fit: cover/contain)
│   │   ├── VideoPlayer (lazy load, preserves aspect ratio)
│   │   │   ├── IntersectionObserver (viewport detection)
│   │   │   ├── HoverHandler (desktop)
│   │   │   ├── QualitySelector (connection-aware)
│   │   │   └── LoopController (seamless looping)
│   │   └── LoadingState (skeleton/spinner)
│   └── Overlay (optional, for hover effects)
└── Metadata (title, etc. - optional)
```

**Aspect Ratio Handling:**
- Videos can have different aspect ratios (16:9, 9:16, 1:1, 4:3, etc.)
- Container uses fixed height with flexible width for consistent row appearance
- Video element uses `object-fit: cover` to fill container while preserving aspect ratio
- Letterboxing/pillarboxing handled via CSS (black bars if needed)
- Alternative: Use `object-fit: contain` to show full video with padding

### 9.2 Netflix-Style Row Implementation

**Horizontal Scroll:**
- Native CSS `overflow-x: scroll` with `scroll-snap`
- Smooth scrolling with `scroll-behavior: smooth`
- Touch-friendly on mobile
- Keyboard navigation support

**Performance:**
- Virtual scrolling for rows with many tiles
- Render only visible tiles + buffer
- Unmount off-screen videos to free memory

### 9.3 State Management

**Minimal State:**
- Use React Context for global state (theme, user preferences)
- Local state for component-specific data
- URL state for navigation (Next.js router)
- No heavy state management library needed

---

## 10. Deployment Pipeline

### 10.1 Build Process

**Steps:**
1. **Content Processing:** Generate static pages from CMS/content files
2. **Asset Optimization:** Optimize images, videos, fonts
3. **Code Compilation:** Build Next.js/React app
4. **Static Generation:** Pre-render all pages
5. **Deployment:** Push to CDN edge network

### 10.2 CI/CD Pipeline

**Recommended: GitHub Actions**

**Workflow:**
1. On push to main: Build → Test → Deploy
2. On PR: Build → Test → Preview deployment
3. Automated performance testing (Lighthouse CI)
4. Automated visual regression testing

---

## 11. Performance Budget

### 11.1 Asset Size Limits

- **Initial HTML:** < 50KB
- **Critical CSS:** < 14KB
- **Initial JS:** < 100KB gzipped
- **Tile Video:** < 2MB per video
- **Poster Image:** < 50KB per image
- **Font Files:** < 100KB total

### 11.2 Network Budget

- **3G Connection:** Load critical content in < 3s
- **4G Connection:** Full page load in < 2s
- **5G/WiFi:** Instant load, smooth video playback

---

## 12. Testing Strategy

### 12.1 Performance Testing

**Tools:**
- Lighthouse CI (automated)
- WebPageTest (manual deep dives)
- Chrome DevTools Performance Profiler
- Real User Monitoring (production)

**Test Scenarios:**
- First load (cold cache)
- Repeat visit (warm cache)
- Slow 3G connection
- Mobile device testing
- Video playback performance

### 12.2 Video-Specific Testing

**Scenarios:**
- Video load time on hover
- Smooth looping playback
- Quality switching
- Multiple videos in viewport
- Memory usage with many videos

---

## 13. Open Technical Questions

1. **Video Format:** MP4 only (simpler) or MP4 + WebM (better compression)?
2. **CloudFront Configuration:** Custom domain or default CloudFront domain?
3. **Hosting Choice:** Vercel or Cloudflare Pages?
4. **Video Optimization:** Pre-optimize locally or upload as-is?
5. **S3 Access:** Public bucket or CloudFront OAC/OAI (recommended)?
6. **Aspect Ratio Handling:** Preserve original ratios or force 16:9 with padding?
7. **Tile Container:** Fixed aspect ratio container or flexible based on video?
8. **Internationalization:** Multi-language support needed?

---

## 14. Risk Mitigation

### 14.1 Video Loading Failures

**Mitigation:**
- Fallback to poster image
- Retry logic with exponential backoff
- Graceful degradation (show static image)
- Error tracking and monitoring

### 14.2 Performance Degradation

**Mitigation:**
- Performance budgets enforced in CI
- Regular performance audits
- Monitoring alerts for performance regressions
- Canary deployments with performance comparison

### 14.3 CDN Failures

**Mitigation:**
- Multiple CDN providers (primary + fallback)
- Static asset fallback to origin server
- Health checks and automatic failover

---

## 15. Next Steps

1. **Choose Hosting Platform:** Vercel or Cloudflare Pages
2. **Set Up AWS Infrastructure:**
   - Create S3 bucket for videos
   - Create CloudFront distribution
   - Configure OAC/OAI for secure access
   - Set up CORS and cache policies
3. **Upload Initial Videos:** **Manually upload** optimized videos to S3 (via Console, CLI, or SDK)
4. **Create Content Structure:** **Manually add** CloudFront URLs to Git-based content files
5. **Build MVP Components:** Video tile, Netflix row, case page
6. **Test Video Loading:** Validate video loading performance (< 500ms target)
7. **Performance Testing:** Run Lighthouse CI, test on various connections
8. **Deploy Staging:** Test on production infrastructure

**Note:** All video uploads and URL management are manual processes. No automation is involved.

---

## Appendix A: Selected Tools & Services

### Video Storage & CDN
- **AWS S3:** Object storage for videos
  - Pay-as-you-go pricing
  - First 50TB: $0.023 per GB/month
  - Data transfer: Free to CloudFront
  - Request pricing: $0.0004 per 1,000 requests

- **AWS CloudFront:** Global CDN for video delivery
  - Pay-as-you-go pricing
  - Data transfer out: $0.085 per GB (first 10TB)
  - HTTP/HTTPS requests: $0.0075 per 10,000 requests
  - Free tier: 1TB data transfer, 10M requests/month (first year)

**Cost Estimate Example (100 videos, ~200GB/month):**
- S3 storage (50GB): ~$1.15/month
- CloudFront data transfer (200GB): ~$17/month
- CloudFront requests (1M): ~$0.75/month
- **Total: ~$19/month** (after free tier expires)

### CDN & Hosting
- **Vercel:** Free tier (100GB bandwidth/month)
  - Excellent Next.js integration
  - Zero-config deployment

- **Cloudflare Pages:** Free tier (unlimited bandwidth)
  - Excellent performance
  - Built-in CDN

### Video Processing (Optional)
- **FFmpeg:** Free, open-source video processing
  - Optimize videos locally before upload
  - Generate thumbnails
  - Extract poster frames

### Performance Testing
- **Lighthouse CI:** Free, automated (in CI/CD)
- **Chrome DevTools:** Built-in performance profiling
- **WebPageTest:** Free, manual deep dives

### Cost Estimate (Monthly)
- **Vercel/Cloudflare Pages:** $0 (free tier)
- **AWS S3 + CloudFront:** ~$15-25/month (depending on traffic)
- **Total: ~$15-25/month** (scales with usage)

---

**Document Status:** Draft - Ready for Discussion

