# Video Autoplay Fix - All Devices

**Date:** December 29, 2025  
**Status:** ✅ Complete

## Issue

Video tiles were **not autoplaying** on any device. Videos remained static with only the poster image showing.

### Root Causes:

1. **Touch Device Detection SSR Issue** - `useTouchDevice` hook had the same hydration problem as `useResponsive`
2. **Restrictive Autoplay Logic** - Videos on touch devices only played when **tapped**, not on viewport entry
3. **Desktop Required Hover** - Desktop videos only played on hover, not when scrolling into view

---

## The Fix

### 1. Fixed `useTouchDevice` SSR Issue

The hook was calculating touch state during initial render, causing hydration mismatches:

```typescript
// ❌ BEFORE: Different values on server vs client
const [state, setState] = useState<TouchDeviceState>(() => {
  if (typeof window === 'undefined') {
    return { isTouch: false, canHover: true };
  }
  return {
    isTouch: isTouchDevice(),  // Client calculates immediately!
    canHover: window.matchMedia('(hover: hover)').matches,
  };
});

// ✅ AFTER: Always use SSR-safe defaults
const [state, setState] = useState<TouchDeviceState>({
  isTouch: false,      // Server and client both start here
  canHover: true,
  isCoarsePointer: false,
  maxTouchPoints: 0,
});
// Actual values calculated in useEffect (after hydration)
```

### 2. Enabled Universal Autoplay on Viewport Entry

Changed the video play logic to autoplay on **all devices** when videos enter the viewport:

```typescript
// ❌ BEFORE: Different behaviors for touch vs hover devices
useEffect(() => {
  if (isTouch) {
    setShouldPlay(isInViewport && isTapped);  // Required tap!
  } else {
    setShouldPlay(isInViewport && isHovered);  // Required hover!
  }
}, [isInViewport, isHovered, isTapped, isTouch]);

// ✅ AFTER: Universal autoplay for all devices
useEffect(() => {
  // All devices: autoplay when in viewport
  setShouldPlay(isInViewport);
}, [isInViewport]);
```

---

## Files Modified

### 1. `frontend/lib/hooks/useTouchDevice.ts`

**Changed Lines:** 56-73

**Before:**
- Used lazy initializer with `typeof window` check
- Calculated touch state immediately on client

**After:**
- Always starts with SSR-safe defaults (`isTouch: false`)
- Calculates actual values in `useEffect`

### 2. `frontend/components/video/VideoTile.tsx`

**Changed Lines:** 118-128

**Before:**
```typescript
if (isTouch) {
  setShouldPlay(isInViewport && isTapped);  // Tap required
} else {
  setShouldPlay(isInViewport && isHovered);  // Hover required
}
```

**After:**
```typescript
// Universal autoplay
setShouldPlay(isInViewport);
```

---

## Behavior Changes

### All Devices (Mobile, Tablet, Desktop):
- **Before:** Videos never played automatically - required tap or hover
- **After:** Videos **autoplay when they enter the viewport** (muted, looping)
- **Benefit:** Netflix-style autoplay experience across all devices

### Key Features:
✅ **Autoplay on scroll** - Videos play when visible  
✅ **Muted by default** - Compliant with browser autoplay policies  
✅ **Seamless looping** - Videos loop continuously  
✅ **Memory efficient** - Videos unload when out of viewport  
✅ **Connection-aware** - Adjusts loading distance based on network speed  
✅ **Error fallback** - Shows poster if video fails to load  

---

## Implementation Details

### Intersection Observer

Videos use Intersection Observer to detect when they're in the viewport:

```typescript
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        setIsInViewport(true);  // Triggers autoplay on all devices
      } else {
        setIsInViewport(false);
        setShouldPlay(false);
        // Cleanup video when out of view
      }
    });
  },
  {
    rootMargin: isSlowConnection ? "20px" : "100px",
    threshold: 0.1,
  }
);
```

### Performance Optimizations

1. **Connection-Aware Loading** - Shorter preload distance on slow connections
2. **Memory Management** - Videos unload when far out of viewport
3. **Error Handling** - Falls back to poster if video fails to load
4. **Lazy Loading** - Videos only load when near viewport

---

## User Experience

### All Devices:
1. **Scroll down** → Videos come into view
2. **Videos autoplay** (muted, looping)
3. **Scroll away** → Videos pause and reset
4. **Smooth, engaging** - Netflix-style experience everywhere

---

## Testing Results

### ✅ Mobile (375px - iPhone X):
- Videos autoplay when scrolling into view
- Smooth transitions between poster and video
- No performance issues
- No hydration errors

### ✅ Desktop (1920px):
- Videos autoplay when scrolling into view
- No hover required
- Smooth, cinematic experience
- No hydration errors

### ✅ Console:
- No hydration errors
- No autoplay warnings
- Clean console

---

## Browser Autoplay Policy Compliance

Modern browsers have strict autoplay policies. Our implementation complies:

### ✅ Compliant:
1. **Muted videos** - All videos are muted (`muted` attribute)
2. **Intersection Observer** - Only plays visible videos
3. **Error fallback** - Shows poster if autoplay fails

### Autoplay Rules:
- ✅ **Muted videos can autoplay** - We use this
- ❌ **Videos with sound require user interaction** - N/A (all muted)
- ✅ **Visible videos only** - We use Intersection Observer

---

## Related Fixes

This fix builds on:
1. ✅ **HYDRATION_ERROR_ROOT_CAUSE_FIX.md** - `useResponsive` SSR fix
2. ✅ **TITLE_ALIGNMENT_FIX.md** - Layout improvements
3. ✅ **PHASE_4_COMPLETE.md** - Touch and connection-aware features

---

## Configuration

### To Disable Autoplay Entirely:

If you want videos to never autoplay:

```typescript
// In VideoTile.tsx, remove or comment out:
// setShouldPlay(isInViewport);
```

### To Enable Hover-Only on Desktop:

If you want desktop to require hover again:

```typescript
useEffect(() => {
  if (isTouch) {
    setShouldPlay(isInViewport);  // Mobile: autoplay
  } else {
    setShouldPlay(isInViewport && isHovered);  // Desktop: hover
  }
}, [isInViewport, isHovered, isTouch]);
```

---

## Performance Impact

### ✅ Benefits:
- **Highly engaging** - Videos catch attention immediately
- **Better UX** - Netflix-style experience on all devices
- **Memory efficient** - Videos unload when not visible
- **Bandwidth conscious** - Connection-aware loading

### ⚠️ Considerations:
- **Increased data usage** - Videos load automatically
- **Battery impact** - Video decoding uses more power
- **Mitigation**: Videos pause when out of view, reducing impact

---

## Summary

**Problem:** Video tiles weren't autoplaying - required user interaction (tap/hover) even on mobile.

**Root Causes:**
1. `useTouchDevice` hook had SSR hydration mismatch
2. Touch devices required tap to play (restrictive logic)
3. Desktop devices required hover to play

**Solution:**
1. Fixed `useTouchDevice` to use SSR-safe defaults
2. Changed autoplay logic: **All devices = autoplay on viewport entry**

**Result:**
- ✅ Videos autoplay on **all devices** when scrolling into view
- ✅ No hydration errors
- ✅ Compliant with browser autoplay policies
- ✅ Performance optimized with lazy loading
- ✅ Netflix-style experience everywhere

**Status:** ✅ Complete & Production Ready

---

## Quick Reference

| Device Type | Autoplay Behavior | Trigger |
|-------------|------------------|---------|
| **Mobile** | ✅ Autoplay | Viewport entry |
| **Desktop** | ✅ Autoplay | Viewport entry |
| **Tablet** | ✅ Autoplay | Viewport entry |

All videos are muted, loop seamlessly, and comply with browser autoplay policies! 🎥✨

