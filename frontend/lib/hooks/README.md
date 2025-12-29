# Mobile-Responsive Hooks

Custom React hooks for mobile-first responsive design, implementing Phase 1 of the Mobile Responsive Plan.

## Overview

These hooks provide comprehensive mobile detection, responsive breakpoint management, touch interaction support, and connection-aware loading strategies for the Obvious AI website.

## Hooks

### 1. `useResponsive`

Detects current viewport breakpoints and provides responsive utilities.

#### Usage

```tsx
import { useResponsive } from '@/lib/hooks';

function MyComponent() {
  const { 
    isMobile, 
    isTablet, 
    isDesktop, 
    breakpoint,
    isAbove,
    isBelow 
  } = useResponsive();

  return (
    <div>
      {isMobile && <MobileNav />}
      {isDesktop && <DesktopNav />}
      
      {/* Conditional rendering based on breakpoint */}
      {isAbove('md') && <TabletFeature />}
      
      <p>Current breakpoint: {breakpoint}</p>
    </div>
  );
}
```

#### API

```typescript
interface ResponsiveState {
  width: number;              // Current window width
  height: number;             // Current window height
  isMobile: boolean;          // < 640px
  isMobileLandscape: boolean; // 640px - 768px
  isTablet: boolean;          // 768px - 1024px
  isDesktop: boolean;         // >= 1024px
  isLargeDesktop: boolean;    // >= 1280px
  breakpoint: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  isAbove: (breakpoint) => boolean;
  isBelow: (breakpoint) => boolean;
}
```

#### Breakpoints

- `xs`: 0px - 640px (Mobile portrait)
- `sm`: 640px - 768px (Mobile landscape)
- `md`: 768px - 1024px (Tablet)
- `lg`: 1024px - 1280px (Desktop)
- `xl`: 1280px - 1536px (Large desktop)
- `2xl`: 1536px+ (Extra large)

#### Helper Functions

**`getResponsiveTileSize(width: number)`**

Returns Netflix-style tile sizing based on screen width:

```typescript
const { width, height, gap, padding } = getResponsiveTileSize(window.innerWidth);

// Mobile portrait (< 640px): 70vw tiles
// Mobile landscape (640-768px): 45vw tiles
// Tablet (768-1024px): 35vw tiles
// Desktop (>= 1024px): 300px tiles
```

**`getResponsiveSpacing(width: number)`**

Returns responsive spacing values:

```typescript
const { section, row, element } = getResponsiveSpacing(window.innerWidth);
```

---

### 2. `useTouchDevice`

Detects touch-capable devices and provides touch interaction utilities.

#### Usage

```tsx
import { useTouchDevice } from '@/lib/hooks';

function VideoTile() {
  const { isTouch, canHover, isCoarsePointer } = useTouchDevice();

  return (
    <div
      onMouseEnter={canHover ? handleHover : undefined}
      onTouchStart={isTouch ? handleTap : undefined}
    >
      {isTouch ? 'Tap' : 'Hover'} to preview
    </div>
  );
}
```

#### API

```typescript
interface TouchDeviceState {
  isTouch: boolean;          // Device is touch-capable
  isCoarsePointer: boolean;  // Device uses coarse pointer (touch/stylus)
  canHover: boolean;         // Device supports hover
  maxTouchPoints: number;    // Maximum touch points supported
}
```

#### Helper Functions

**`isTouchDevice(): boolean`**

Utility function for SSR-safe touch detection:

```typescript
if (isTouchDevice()) {
  // Apply touch-specific behavior
}
```

**`getTouchTargetSize(element: string)`**

Returns WCAG-compliant touch target sizes:

```typescript
const { minWidth, minHeight, padding } = getTouchTargetSize('button');
// Returns: { minWidth: '44px', minHeight: '44px', padding: '12px 24px' }
```

**`useDebouncedTouch(callback, delay?)`**

Prevents accidental double-taps:

```typescript
const handleTap = useDebouncedTouch((video) => {
  playVideo(video);
}, 200);
```

**`useActiveTouchSession()`**

Detects active touch sessions (useful for disabling hover effects):

```typescript
const isActiveTouchSession = useActiveTouchSession();

// Keeps touch session active for 500ms after last touch
```

---

### 3. `useConnectionAware`

Detects network connection quality and provides adaptive loading strategies.

#### Usage

```tsx
import { useConnectionAware, getVideoUrlByQuality } from '@/lib/hooks';

function VideoPlayer({ videoUrl, variants }) {
  const { 
    effectiveType, 
    isSlowConnection, 
    getVideoQuality,
    getPreloadCount 
  } = useConnectionAware();
  
  const quality = getVideoQuality();
  const adaptiveUrl = getVideoUrlByQuality(videoUrl, quality, variants);

  return (
    <video
      src={adaptiveUrl}
      preload={isSlowConnection ? 'none' : 'auto'}
    />
  );
}
```

#### API

```typescript
interface ConnectionState {
  effectiveType: 'slow-2g' | '2g' | '3g' | '4g' | '5g' | 'wifi' | 'unknown';
  downlink: number;           // Downlink speed in Mbps
  rtt: number;                // Round-trip time in ms
  isSlowConnection: boolean;  // 2g or slow-2g
  isFastConnection: boolean;  // 4g or better
  saveData: boolean;          // User's save-data preference
  getVideoQuality: () => 'low' | 'medium' | 'high';
  getPreloadCount: () => number;
}
```

#### Loading Strategy

The hook automatically adjusts loading strategy based on connection:

| Connection | Preload Count | Quality | Autoplay |
|------------|---------------|---------|----------|
| slow-2g/2g | 1 video       | Low     | Disabled |
| 3g         | 2 videos      | Medium  | Enabled  |
| 4g/5g/wifi | 3 videos      | High    | Enabled  |

#### Helper Functions

**`getVideoLoadingStrategy(effectiveType)`**

Returns comprehensive loading configuration:

```typescript
const strategy = getVideoLoadingStrategy('3g');
// Returns:
// {
//   preloadFirst: 2,
//   quality: 'medium',
//   disableAutoplay: false,
//   usePosters: true,
//   chunkSize: 'medium'
// }
```

**`getVideoUrlByQuality(baseUrl, quality, variants?)`**

Selects appropriate video quality:

```typescript
const url = getVideoUrlByQuality(
  '/videos/base.mp4',
  'medium',
  {
    '480p': '/videos/480p.mp4',
    '720p': '/videos/720p.mp4',
    '1080p': '/videos/1080p.mp4'
  }
);
```

**`useNetworkStatus()`**

Monitors online/offline status:

```typescript
const isOnline = useNetworkStatus();

if (!isOnline) {
  return <OfflineMessage />;
}
```

---

## Mobile Detection Utilities

See [`lib/utils/mobileDetection.ts`](../utils/mobileDetection.ts) for comprehensive mobile detection utilities.

### Quick Reference

```typescript
import {
  isMobileDevice,
  isTabletDevice,
  isIPhone,
  isIPad,
  isAndroid,
  getMobileOS,
  getOrientation,
  isRetinaDisplay,
  getDeviceInfo,
} from '@/lib/utils';

// Detect device type
if (isMobileDevice()) {
  // Mobile-specific code
}

// Get device info
const deviceInfo = getDeviceInfo();
console.log(deviceInfo);
```

---

## Design Tokens

Mobile-specific design tokens are available in `lib/design-tokens.ts` and `app/globals.css`:

### Fluid Typography

Use fluid typography classes for automatic responsive scaling:

```tsx
<h1 className="display-fluid">Responsive Headline</h1>
<h2 className="h1-fluid">Responsive Subheading</h2>
<p className="body-fluid">Responsive body text</p>
```

### CSS Variables

```css
/* Fluid font sizes */
font-size: var(--font-size-display-fluid);
font-size: var(--font-size-h1-fluid);
font-size: var(--font-size-h2-fluid);

/* Mobile spacing */
padding: var(--space-mobile-lg);
margin-bottom: var(--space-mobile-2xl);

/* Row titles */
font-size: var(--font-size-row-title);
```

---

## Performance Considerations

### Debouncing

All hooks use debounced resize listeners (150ms) to prevent performance issues during window resizing.

### SSR Safety

All hooks are SSR-safe and return sensible defaults during server-side rendering:

- `useResponsive`: Returns `isMobile: false`, `isDesktop: false`
- `useTouchDevice`: Returns `isTouch: false`, `canHover: true`
- `useConnectionAware`: Returns `effectiveType: '4g'`

### Memory Management

Hooks properly clean up event listeners on unmount to prevent memory leaks.

---

## Testing

### Manual Testing Checklist

- [ ] Test responsive breakpoints on actual devices
- [ ] Test touch interactions on mobile/tablet
- [ ] Test hover states on desktop
- [ ] Test connection-aware loading on 3G/4G/5G
- [ ] Test orientation changes (portrait/landscape)
- [ ] Test SSR rendering (no hydration errors)

### Device Testing Matrix

- iPhone SE (375px)
- iPhone 14 Pro (393px)
- iPad Mini (768px)
- Desktop (1024px+)

---

## Examples

### Responsive Video Row

```tsx
import { useResponsive, getResponsiveTileSize } from '@/lib/hooks';

function VideoRow({ videos }) {
  const { width, isMobile } = useResponsive();
  const { width: tileWidth, height: tileHeight, gap } = getResponsiveTileSize(width);

  return (
    <div
      style={{
        display: 'flex',
        gap,
        overflowX: 'auto',
        scrollSnapType: 'x mandatory',
      }}
    >
      {videos.map(video => (
        <VideoTile
          key={video.id}
          width={tileWidth}
          height={tileHeight}
          {...video}
        />
      ))}
    </div>
  );
}
```

### Touch-Aware Video Tile

```tsx
import { useTouchDevice, useDebouncedTouch } from '@/lib/hooks';

function VideoTile({ video }) {
  const { isTouch, canHover } = useTouchDevice();
  const [isPlaying, setIsPlaying] = useState(false);

  const handleTap = useDebouncedTouch(() => {
    setIsPlaying(true);
  }, 200);

  return (
    <div
      onMouseEnter={canHover ? () => setIsPlaying(true) : undefined}
      onTouchStart={isTouch ? handleTap : undefined}
    >
      <video
        src={video.url}
        muted
        loop
        autoPlay={isPlaying}
      />
    </div>
  );
}
```

### Connection-Aware Video Loading

```tsx
import { useConnectionAware, getVideoUrlByQuality } from '@/lib/hooks';

function VideoPlayer({ video }) {
  const { 
    effectiveType, 
    isSlowConnection, 
    getVideoQuality,
    saveData 
  } = useConnectionAware();

  const quality = getVideoQuality();
  const videoUrl = getVideoUrlByQuality(video.url, quality, video.variants);

  return (
    <>
      {isSlowConnection && <p>Loading optimized for your connection...</p>}
      <video
        src={videoUrl}
        poster={video.poster}
        preload={isSlowConnection || saveData ? 'none' : 'auto'}
      />
    </>
  );
}
```

---

## Next Steps (Phase 2+)

Once Phase 1 is complete, these hooks will be used in:

- **Phase 2**: Hero Section responsive optimization
- **Phase 3**: Video Row mobile scrolling
- **Phase 4**: Video Tile touch interactions
- **Phase 5**: Mobile navigation
- **Phase 6**: Supporting components
- **Phase 7**: Performance optimization

See [MOBILE_RESPONSIVE_PLAN.md](../../../MOBILE_RESPONSIVE_PLAN.md) for full implementation roadmap.

