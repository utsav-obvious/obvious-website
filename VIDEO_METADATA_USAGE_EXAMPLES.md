# Video Metadata Usage Examples

This document shows how to use the new video metadata feature in your content files.

---

## Overview

Video tiles can now display metadata below them, including:
- **TAT** (Turnaround Time) - How quickly the video was produced
- **Cost** - Budget tier (₹ to ₹₹₹₹₹)
- **Brand** - Client name with optional logo
- **Impact** - Overall performance score (0-5 stars)

---

## Content Structure

### videos.json Schema

Add a `metadata` object to each video tile:

```json
{
  "tiles": [
    {
      "videoUrl": "https://cdn.example.com/samsung.mp4",
      "posterUrl": "/posters/samsung.webp",
      "title": "Samsung Galaxy Campaign",
      "metadata": {
        "tat": "2d",
        "cost": 3,
        "brand": "Samsung",
        "brandLogo": "/logos/samsung.png",
        "impact": 4.5
      }
    }
  ]
}
```

---

## Field Specifications

### `tat` (Turnaround Time)
**Type:** `string`  
**Format:** Any readable time format  
**Examples:**
- `"2d"` - 2 days
- `"48h"` - 48 hours
- `"1 week"` - 1 week
- `"24-48h"` - 24 to 48 hours
- `"Same day"` - Same day delivery

**Recommendation:** Use short formats (e.g., "2d") for better mobile display

---

### `cost` (Budget Tier)
**Type:** `1 | 2 | 3 | 4 | 5`  
**Display:** Rupee signs (₹ to ₹₹₹₹₹)  
**Meaning:**

| Value | Display | Tier Label | Typical Budget Range |
|-------|---------|------------|---------------------|
| 1     | ₹       | Budget     | < ₹50,000 |
| 2     | ₹₹      | Affordable | ₹50,000 - ₹1,50,000 |
| 3     | ₹₹₹     | Mid-range  | ₹1,50,000 - ₹5,00,000 |
| 4     | ₹₹₹₹    | Premium    | ₹5,00,000 - ₹15,00,000 |
| 5     | ₹₹₹₹₹   | Enterprise | > ₹15,00,000 |

**Example:**
```json
"cost": 3  // Displays as "₹₹₹"
```

---

### `brand` (Client Name)
**Type:** `string`  
**Required:** Yes  
**Examples:**
- `"Samsung"`
- `"Ritu Kumar"`
- `"Mokobara"`
- `"PhonePe"`

**Notes:**
- Long names will be truncated with ellipsis on mobile
- Keep brand names concise (< 20 characters recommended)

---

### `brandLogo` (Brand Logo URL)
**Type:** `string` (optional)  
**Format:** Image URL (PNG, WEBP, SVG)  
**Size:** Recommended 64x64px or larger  
**Display:** 16x16px (scaled down)

**Examples:**
```json
"brandLogo": "/logos/samsung.png"
"brandLogo": "https://cdn.example.com/logos/samsung.webp"
```

**Fallback:** If not provided, shows a building icon 🏢

---

### `impact` (Overall Score)
**Type:** `number`  
**Range:** `0` to `5` (supports decimals)  
**Display:** 5-star rating system

**What it measures:**
- Overall campaign performance
- Combination of views, engagement, conversions, ROI
- Client satisfaction score
- Creative effectiveness

**Examples:**
```json
"impact": 5.0   // ⭐⭐⭐⭐⭐ (5.0)
"impact": 4.5   // ⭐⭐⭐⭐☆ (4.5)
"impact": 4.0   // ⭐⭐⭐⭐☆ (4.0)
"impact": 3.5   // ⭐⭐⭐☆☆ (3.5)
```

**Rating Guide:**

| Score | Stars | Performance Level |
|-------|-------|------------------|
| 5.0   | ⭐⭐⭐⭐⭐ | Exceptional - Viral success |
| 4.5   | ⭐⭐⭐⭐☆ | Excellent - Above expectations |
| 4.0   | ⭐⭐⭐⭐☆ | Great - Met all goals |
| 3.5   | ⭐⭐⭐☆☆ | Good - Solid performance |
| 3.0   | ⭐⭐⭐☆☆ | Average - Met basic goals |
| < 3.0 | Lower | Below expectations |

---

## Complete Example: videos.json

```json
{
  "tiles": [
    {
      "videoUrl": "https://cdn.obvious.ai/samsung-galaxy.mp4",
      "posterUrl": "/posters/samsung-galaxy.webp",
      "title": "Samsung Galaxy S24 Launch",
      "metadata": {
        "tat": "2d",
        "cost": 4,
        "brand": "Samsung",
        "brandLogo": "/logos/samsung.png",
        "impact": 4.8
      }
    },
    {
      "videoUrl": "https://cdn.obvious.ai/ritu-kumar-diwali.mp4",
      "posterUrl": "/posters/ritu-kumar-diwali.webp",
      "title": "Ritu Kumar Diwali Collection",
      "metadata": {
        "tat": "3d",
        "cost": 3,
        "brand": "Ritu Kumar",
        "brandLogo": "/logos/ritu-kumar.png",
        "impact": 4.5
      }
    },
    {
      "videoUrl": "https://cdn.obvious.ai/mokobara-travel.mp4",
      "posterUrl": "/posters/mokobara-travel.webp",
      "title": "Mokobara Travel Series",
      "metadata": {
        "tat": "48h",
        "cost": 2,
        "brand": "Mokobara",
        "brandLogo": "/logos/mokobara.png",
        "impact": 4.2
      }
    },
    {
      "videoUrl": "https://cdn.obvious.ai/phonepe-upi.mp4",
      "posterUrl": "/posters/phonepe-upi.webp",
      "title": "PhonePe UPI Campaign",
      "metadata": {
        "tat": "1 week",
        "cost": 5,
        "brand": "PhonePe",
        "brandLogo": "/logos/phonepe.png",
        "impact": 5.0
      }
    }
  ],
  "casePageVideo": {
    "videoUrl": "https://cdn.obvious.ai/case-main.mp4",
    "posterUrl": "/posters/case-main.webp",
    "variants": {
      "480p": "https://cdn.obvious.ai/case-main-480p.mp4",
      "720p": "https://cdn.obvious.ai/case-main-720p.mp4",
      "1080p": "https://cdn.obvious.ai/case-main-1080p.mp4"
    }
  }
}
```

---

## Component Usage Examples

### Example 1: Basic Usage

```tsx
import { VideoTile } from "@/components/video";

<VideoTile
  videoUrl="https://cdn.obvious.ai/samsung.mp4"
  posterUrl="/posters/samsung.webp"
  title="Samsung Galaxy Campaign"
  metadata={{
    tat: "2d",
    cost: 3,
    brand: "Samsung",
    brandLogo: "/logos/samsung.png",
    impact: 4.5
  }}
  onClick={() => navigate('/work/samsung')}
/>
```

---

### Example 2: Without Brand Logo

```tsx
<VideoTile
  videoUrl="https://cdn.obvious.ai/startup-campaign.mp4"
  posterUrl="/posters/startup.webp"
  title="Startup Campaign"
  metadata={{
    tat: "24h",
    cost: 1,
    brand: "Startup Inc",
    // brandLogo omitted - will show building icon
    impact: 4.0
  }}
/>
```

---

### Example 3: Without Metadata (Original behavior)

```tsx
<VideoTile
  videoUrl="https://cdn.obvious.ai/video.mp4"
  posterUrl="/posters/video.webp"
  title="Video Title"
  // No metadata prop - displays as before
  onClick={() => console.log('clicked')}
/>
```

---

### Example 4: In VideoRow

```tsx
import { VideoRow } from "@/components/video";

const videos = [
  {
    id: "samsung",
    videoUrl: "https://cdn.obvious.ai/samsung.mp4",
    posterUrl: "/posters/samsung.webp",
    title: "Samsung",
    metadata: {
      tat: "2d",
      cost: 4,
      brand: "Samsung",
      brandLogo: "/logos/samsung.png",
      impact: 4.8
    }
  },
  // ... more videos
];

<VideoRow
  title="High-Impact Campaigns"
  videos={videos}
  onVideoClick={(video) => navigate(`/work/${video.id}`)}
/>
```

---

## Migration Guide

### Step 1: Update Content Files

For each `videos.json` file in your content directory:

1. Open `/content/cases/{case-slug}/videos.json`
2. Add `metadata` object to each tile:

```json
{
  "tiles": [
    {
      "videoUrl": "...",
      "posterUrl": "...",
      "title": "...",
      "metadata": {
        "tat": "2d",
        "cost": 3,
        "brand": "Client Name",
        "brandLogo": "/logos/client.png",
        "impact": 4.5
      }
    }
  ]
}
```

### Step 2: Add Brand Logos

1. Create `/public/logos/` directory if not exists
2. Add brand logos (PNG, WEBP, or SVG)
3. Recommended size: 64x64px to 256x256px
4. Use transparent backgrounds

### Step 3: Determine Impact Scores

For each video, calculate impact score based on:

- **Views:** How many people watched it
- **Engagement:** Likes, shares, comments
- **Conversions:** Click-through rate, sales
- **ROI:** Return on investment
- **Client Satisfaction:** Feedback and repeat business

**Formula suggestion:**
```
Impact Score = (
  Views_Score * 0.2 +
  Engagement_Score * 0.3 +
  Conversions_Score * 0.3 +
  ROI_Score * 0.1 +
  Client_Satisfaction * 0.1
) * 5
```

Scale each component from 0-1, then multiply by 5 for final score.

---

## TypeScript Types

For reference, here are the TypeScript interfaces:

```typescript
export interface VideoMetadata {
  /**
   * Turnaround time (e.g., "2d", "48h", "1 week")
   */
  tat: string;
  
  /**
   * Cost tier (1-5 rupee signs)
   * 1 = ₹, 2 = ₹₹, 3 = ₹₹₹, etc.
   */
  cost: 1 | 2 | 3 | 4 | 5;
  
  /**
   * Brand/client name
   */
  brand: string;
  
  /**
   * Optional brand logo URL
   */
  brandLogo?: string;
  
  /**
   * Impact/Overall score (0-5, supports decimals)
   */
  impact: number;
}

export interface VideoTileProps {
  videoUrl: string;
  posterUrl: string;
  title?: string;
  onClick?: () => void;
  aspectRatio?: string;
  containerHeight?: string;
  objectFit?: "cover" | "contain";
  
  /**
   * Optional metadata to display below video
   */
  metadata?: VideoMetadata;
}
```

---

## Styling Customization

If you need to customize the metadata styling:

```css
/* Target the metadata container */
.video-metadata {
  /* Custom styles here */
}

/* On hover */
.video-metadata:hover {
  background: rgba(31, 31, 31, 0.98);
  border-color: rgba(228, 87, 46, 0.2);
}

/* Mobile adjustments */
@media (max-width: 640px) {
  .video-metadata {
    font-size: 11px;
    padding: 6px 10px;
  }
}
```

---

## Accessibility

The metadata component is fully accessible:

- **Screen readers:** Each metric has descriptive aria-labels
- **Keyboard navigation:** All interactive elements are keyboard accessible
- **Color contrast:** Meets WCAG AA standards
- **Semantic HTML:** Proper role attributes

**Example screen reader output:**
> "Video metadata. Turnaround time: 2 days. Cost: Mid-range. Brand: Samsung. Impact score: 4.5 out of 5 stars."

---

## Best Practices

### 1. Keep TAT Concise
- ✅ Good: "2d", "48h", "1w"
- ❌ Avoid: "2 days, 3 hours, 15 minutes"

### 2. Be Consistent with Cost Tiers
- Define your budget ranges upfront
- Apply consistently across all videos
- Document your ranges for team reference

### 3. Use High-Quality Brand Logos
- Vector formats (SVG) preferred
- Transparent backgrounds
- Consistent sizing

### 4. Calculate Impact Scores Fairly
- Use objective metrics
- Document your calculation method
- Update scores as campaigns evolve

### 5. Test on Mobile
- View on actual mobile devices
- Check text truncation
- Verify touch targets

---

## Troubleshooting

### Metadata not showing?
- Check that `metadata` prop is passed to `VideoTile`
- Verify all required fields are present (tat, cost, brand, impact)
- Check browser console for TypeScript errors

### Brand logo not loading?
- Verify logo file exists in `/public/logos/`
- Check file path is correct (case-sensitive)
- Try using unoptimized prop for external URLs

### Stars not displaying correctly?
- Ensure `impact` value is between 0 and 5
- Check for valid number type (not string)
- Verify CSS variables are defined

### Metadata overlapping video?
- Check `containerHeight` on VideoTile
- Ensure parent container has enough height
- Verify no conflicting CSS

---

## Future Enhancements

Potential additions (not implemented yet):

1. **Expanded Hover State**
   - Show detailed metrics on hover
   - Animated transitions

2. **Compact Mode**
   - Single-row layout for smaller tiles
   - Toggle between compact/full views

3. **Additional Metrics**
   - Platform (Instagram, YouTube, etc.)
   - Views count
   - Engagement rate percentage

4. **Tooltips**
   - Hover tooltips with more details
   - Explain what impact score means

5. **Sorting/Filtering**
   - Filter videos by cost tier
   - Sort by impact score
   - Filter by turnaround time

---

**Ready to use!** Start adding metadata to your video tiles and showcase the full value of your work. 🎯

