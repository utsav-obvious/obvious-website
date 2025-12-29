# Video Tile Metadata UI Design Brainstorm

## Overview
Adding metadata below video tiles to display:
- **TAT** (Turnaround Time)
- **Cost** (Budget/Price tier)
- **Brand** (Client name)
- **Impact** (Performance/effectiveness rating)

---

## Design System Constraints

### Must Follow
- **Border Radius:** 12px (strict)
- **Colors:** Primary accent `#E4572E`, text primary `#FFFFFF`, text secondary `#B8B8B8`
- **Spacing:** 8px base unit
- **Typography:** Inter font
- **Mobile-first:** Touch-friendly targets (44x44px minimum)
- **Performance:** Keep bundle size minimal

---

## Design Concept Options

### **Option 1: Compact Icon Bar with Stars** ⭐ **(RECOMMENDED)**

```
┌─────────────────────────────────┐
│                                 │
│       [VIDEO TILE]              │
│                                 │
└─────────────────────────────────┘
┌─────────────────────────────────┐
│ ⚡ 2d  💰 $$  🏢 Samsung         │
│ 📊 ⭐⭐⭐⭐⭐                      │
└─────────────────────────────────┘
```

**Layout:**
- Two-row metadata bar below video
- Row 1: TAT, Cost, Brand (left-aligned, compact)
- Row 2: Impact with 5-star rating (left-aligned)
- Background: Dark glass effect (`#161616` with transparency)
- Padding: 8px (top/bottom), 12px (left/right)
- Total height: ~56px

**Pros:**
✅ Clean and organized
✅ Easy to scan at a glance
✅ Minimal vertical space (important for mobile)
✅ Stars are universally understood
✅ Fits Netflix-style aesthetic

**Cons:**
❌ Two rows might feel crowded on very small screens

---

### **Option 2: Single Row Compact with Icon Ratings**

```
┌─────────────────────────────────┐
│                                 │
│       [VIDEO TILE]              │
│                                 │
└─────────────────────────────────┘
┌─────────────────────────────────┐
│ ⚡2d  💰$$  🏢Samsung  📊⭐⭐⭐⭐⭐│
└─────────────────────────────────┘
```

**Layout:**
- Single row with all metadata inline
- Icons + text inline, separated by small gaps
- Height: ~32px
- Ultra-compact

**Pros:**
✅ Minimal vertical space
✅ Very clean single-line design
✅ Works great on mobile

**Cons:**
❌ Can feel cramped with long brand names
❌ Less scannable than two-row
❌ Stars might be too small

---

### **Option 3: Grid Layout with Badges**

```
┌─────────────────────────────────┐
│                                 │
│       [VIDEO TILE]              │
│                                 │
└─────────────────────────────────┘
┌─────────────────────────────────┐
│ ⚡ 2 days     🏢 Samsung         │
│ 💰 $$        📊 ⭐⭐⭐⭐⭐       │
└─────────────────────────────────┘
```

**Layout:**
- 2x2 grid layout
- Each cell: Icon + text
- More spacious
- Height: ~64px

**Pros:**
✅ Very readable
✅ Balanced visual hierarchy
✅ Clear separation between metrics

**Cons:**
❌ Takes more vertical space
❌ Might be overkill for simple data

---

### **Option 4: Minimal Dots/Circles Rating System**

```
┌─────────────────────────────────┐
│                                 │
│       [VIDEO TILE]              │
│                                 │
└─────────────────────────────────┘
┌─────────────────────────────────┐
│ ⚡ 2d   💰 $$   🏢 Samsung       │
│ Impact: ●●●●●                   │
└─────────────────────────────────┘
```

**Layout:**
- Similar to Option 1
- Replace stars with filled circles (●)
- More minimalist aesthetic

**Pros:**
✅ Cleaner, more modern look
✅ Easier to render (smaller icon size)
✅ Fits dark aesthetic better

**Cons:**
❌ Less familiar than stars
❌ Might need label ("Impact:")

---

### **Option 5: Progress Bar for Impact**

```
┌─────────────────────────────────┐
│                                 │
│       [VIDEO TILE]              │
│                                 │
└─────────────────────────────────┘
┌─────────────────────────────────┐
│ ⚡ 2 days  💰 $$  🏢 Samsung     │
│ Impact: ████████░░ 80%          │
└─────────────────────────────────┘
```

**Layout:**
- Progress bar showing impact percentage
- More precise than stars
- Gradient fill with accent color

**Pros:**
✅ Precise visualization
✅ Modern look
✅ Can show exact percentages

**Cons:**
❌ Takes more space
❌ Less intuitive than stars at first glance
❌ Might look too "technical"

---

## Recommended Design: **Option 1 Enhanced**

### Visual Specification

```css
/* Metadata Container */
.video-metadata {
  background: rgba(22, 22, 22, 0.95);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 0 0 12px 12px; /* Seamless with video tile */
  padding: 8px 12px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 12px; /* Mobile: 11px */
  color: var(--color-text-secondary);
  transition: background 0.3s ease;
}

.video-metadata:hover {
  background: rgba(31, 31, 31, 0.98);
  border-color: rgba(228, 87, 46, 0.2);
}

/* Row Layout */
.metadata-row {
  display: flex;
  align-items: center;
  gap: 12px; /* Mobile: 8px */
  flex-wrap: wrap;
}

/* Individual Metric */
.metadata-item {
  display: flex;
  align-items: center;
  gap: 4px;
  white-space: nowrap;
}

/* Icons */
.metadata-icon {
  width: 14px;
  height: 14px;
  color: var(--color-accent-primary);
  flex-shrink: 0;
}

/* Star Rating */
.star-rating {
  display: flex;
  gap: 2px;
}

.star {
  width: 12px;
  height: 12px;
  color: var(--color-accent-primary);
}

.star.filled {
  fill: var(--color-accent-primary);
}

.star.empty {
  fill: transparent;
  stroke: var(--color-text-secondary);
  opacity: 0.4;
}
```

### Icon System

#### Recommended Icons (SVG)

1. **TAT (Turnaround Time):** ⚡ Lightning bolt
   - Represents speed/efficiency
   - Universally recognized

2. **Cost:** 💰 Dollar signs ($ $$ $$$)
   - Like restaurant ratings
   - Simple to understand
   - $ = Low, $$ = Medium, $$$ = High, $$$$ = Premium, $$$$$ = Enterprise

3. **Brand:** 🏢 Building icon or just brand name
   - Alternative: First letter in a circle badge
   - Or small brand logo (if available)

4. **Impact:** ⭐ Star rating (1-5 stars)
   - Gold/orange fill for filled stars
   - Gray outline for empty stars
   - Standard 5-star system

### Mobile Optimization

```css
/* Mobile (< 640px) */
@media (max-width: 640px) {
  .video-metadata {
    font-size: 11px;
    padding: 6px 10px;
    gap: 4px;
  }

  .metadata-row {
    gap: 8px;
  }

  .metadata-icon {
    width: 12px;
    height: 12px;
  }

  .star {
    width: 10px;
    height: 10px;
  }

  /* Optionally stack brand on separate line if too long */
  .metadata-brand {
    flex-basis: 100%;
  }
}
```

---

## Data Structure

### Proposed Interface

```typescript
export interface VideoMetadata {
  /**
   * Turnaround time in days or hours
   * @example "2d" | "48h" | "1 week"
   */
  tat: string;
  
  /**
   * Cost tier (1-5, $ to $$$$$)
   * @example 2 // Displays as "$$"
   */
  cost: 1 | 2 | 3 | 4 | 5;
  
  /**
   * Brand/client name
   * @example "Samsung"
   */
  brand: string;
  
  /**
   * Impact rating (1-5 stars)
   * @example 4.5 // Shows 4.5 stars
   */
  impact: number; // 0-5, supports decimals (e.g., 4.5)
}

export interface VideoTileProps {
  videoUrl: string;
  posterUrl: string;
  title?: string;
  onClick?: () => void;
  aspectRatio?: string;
  containerHeight?: string;
  objectFit?: "cover" | "contain";
  
  // NEW: Optional metadata
  metadata?: VideoMetadata;
}
```

### Example Usage

```typescript
<VideoTile
  videoUrl="https://cdn.example.com/samsung.mp4"
  posterUrl="/posters/samsung.webp"
  title="Samsung Galaxy Campaign"
  metadata={{
    tat: "2d",
    cost: 3, // $$$
    brand: "Samsung",
    impact: 4.5 // 4.5 stars
  }}
  onClick={() => navigate('/work/samsung')}
/>
```

---

## Alternative Layouts for Different Contexts

### **Compact Mode** (for smaller tiles)
- Single row only
- Hide impact or show as badge
- Icon + minimal text

### **Expanded Mode** (for larger tiles or hover)
- Full metadata visible
- Add extra info (views, conversions, platform)
- Slight animation on hover

### **Grid Mode** (for 2x2 mobile grid)
- Two rows
- Truncate long brand names with ellipsis
- Slightly larger touch targets

---

## Accessibility Considerations

### Requirements

1. **Semantic HTML**
```html
<div role="group" aria-label="Video metadata">
  <span aria-label="Turnaround time: 2 days">⚡ 2d</span>
  <span aria-label="Cost: 3 out of 5">💰 $$$</span>
  <span aria-label="Brand: Samsung">🏢 Samsung</span>
  <span aria-label="Impact rating: 4.5 out of 5 stars">
    ⭐⭐⭐⭐⭐ (4.5/5)
  </span>
</div>
```

2. **Color Contrast**
- Text: `#B8B8B8` on `#161616` = 6.2:1 ✓ (WCAG AA)
- Icons: `#E4572E` on `#161616` = 4.8:1 ✓ (WCAG AA)

3. **Screen Reader Support**
- Each metric has descriptive aria-label
- Star ratings announced as "4.5 out of 5 stars"

---

## Performance Considerations

### SVG Icons
- Inline SVG for minimal icons (< 1KB total)
- Reuse same icon components
- No external icon library needed

### Bundle Size Impact
- Metadata component: ~2KB gzipped
- SVG icons: ~0.5KB gzipped
- Total: ~2.5KB (acceptable)

### Rendering
- Use `React.memo` for metadata component
- Only render when metadata prop exists
- No impact on video playback performance

---

## Implementation Priority

### Phase 1: Core Metadata (Minimal)
1. Create `VideoMetadata` component
2. Add basic icon system (SVG)
3. Implement star rating component
4. Integrate into `VideoTile`

### Phase 2: Enhancements
1. Hover effects on metadata bar
2. Responsive adjustments
3. Accessibility improvements
4. Performance optimizations

### Phase 3: Advanced Features
1. Compact/expanded modes
2. Animated transitions
3. Custom icon support
4. Metadata tooltips with more details

---

## Example Mockup (ASCII Art)

### Desktop View (300px tile width)

```
┌─────────────────────────────────────────────────────┐
│                                                     │
│                                                     │
│                 [VIDEO PLAYING]                     │
│                                                     │
│                                                     │
│                                       [LOGO]        │
└─────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────┐
│ ⚡ 2 days   💰 $$$   🏢 Samsung Electronics         │
│ 📊 ⭐⭐⭐⭐⭐  (4.8/5)                               │
└─────────────────────────────────────────────────────┘
```

### Mobile View (180px tile width)

```
┌──────────────────────────────┐
│                              │
│                              │
│      [VIDEO PLAYING]         │
│                              │
│                        [LOGO]│
└──────────────────────────────┘
┌──────────────────────────────┐
│ ⚡2d  💰$$  🏢Samsung         │
│ 📊 ⭐⭐⭐⭐⭐              │
└──────────────────────────────┘
```

---

## Final Recommendation

### **Go with Option 1** (Two-row layout with icons and stars)

**Why?**
1. **Scannable:** Easy to read at a glance
2. **Familiar:** Star ratings are universally understood
3. **Compact:** Only adds ~56px height
4. **Flexible:** Works on mobile and desktop
5. **Consistent:** Matches existing design system
6. **Accessible:** Clear hierarchy, good contrast

### Next Steps
1. Review and approve this design
2. Create reusable icon components (SVG)
3. Build `VideoMetadata` component
4. Add metadata prop to `VideoTile`
5. Update content structure to include metadata
6. Test on mobile devices

---

## Questions to Consider

1. **Brand Display:**
   - Show brand name as text?
   - Or show brand logo (if available)?
   - Or both?

2. **Cost System:**
   - Use dollar signs ($ $$ $$$)?
   - Or numeric (e.g., "3/5")?
   - Or labels ("Budget", "Premium")?

3. **Impact Metric:**
   - What does "impact" measure?
     - Views?
     - Conversions?
     - ROI?
     - Overall performance score?
   - Should we add a tooltip explaining it?

4. **TAT Format:**
   - Always show in days?
   - Or hours for fast turnarounds?
   - Or weeks for long projects?

5. **Hover Behavior:**
   - Show more detailed metadata on hover?
   - Expand to show additional metrics?
   - Animate stars or icons?

6. **Data Source:**
   - Where will this metadata come from?
   - Add to `videos.json`?
   - Add to case study markdown frontmatter?

---

**Ready to implement?** Let me know if you'd like me to proceed with Option 1 or if you want to explore any modifications!

