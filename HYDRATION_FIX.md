# Hydration Mismatch Fix

## Problem

Getting a hydration mismatch error:
```
A tree hydrated but some attributes of the server rendered HTML didn't match the client properties.
```

## Root Cause

The responsive hooks (`useResponsive`) return different values during:
- **Server-Side Rendering (SSR)**: Returns default values (no window object)
- **Client-Side Hydration**: Returns actual viewport values

This causes React to detect a mismatch between server HTML and client rendering.

## Solution

Added an `isMounted` state that tracks when the component has mounted on the client:

```typescript
const [isMounted, setIsMounted] = useState(false);

useEffect(() => {
  setIsMounted(true);
}, []);
```

Then use `isMounted` to conditionally apply responsive styles:

```typescript
const getHeroHeight = () => {
  if (!isMounted) {
    // SSR: Use default desktop values
    return featuredVideos ? "100vh" : "65vh";
  }
  // Client: Use responsive values
  if (featuredVideos) {
    return isMobile ? "70vh" : "100vh";
  }
  return isMobile ? "60vh" : "65vh";
};
```

## Changes Made

### Hero.tsx

1. **Added `isMounted` state**:
   ```typescript
   const [isMounted, setIsMounted] = useState(false);
   
   useEffect(() => {
     setIsMounted(true);
   }, []);
   ```

2. **Updated `getHeroHeight()`**:
   - SSR: Returns desktop defaults
   - Client: Returns responsive values

3. **Updated `getContentPadding()`**:
   - SSR: Returns desktop defaults
   - Client: Returns responsive values

4. **Updated `valuePropStyles`**:
   - Uses `(isMounted && isMobile)` instead of just `isMobile`

5. **Updated `credibilityStyles`**:
   - Uses `(isMounted && isMobile)` instead of just `isMobile`

## How It Works

### SSR (Server-Side Rendering)
1. Component renders on server
2. `isMounted` is `false`
3. Desktop defaults are used
4. HTML is sent to client

### Client Hydration
1. React hydrates the HTML
2. `isMounted` is still `false` (matches server)
3. No mismatch error
4. `useEffect` runs, sets `isMounted` to `true`
5. Component re-renders with responsive values
6. Smooth transition to mobile styles

## Result

✅ No hydration mismatch errors
✅ Responsive styles still work
✅ Smooth transition on mount
✅ SSR-safe

## Testing

1. Refresh the page
2. Check console - no hydration errors
3. Responsive styles should apply after a brief moment
4. Resize window - responsive behavior works correctly

## Alternative Approaches Considered

### 1. Suppress Hydration Warning (❌ Not Recommended)
```typescript
<div suppressHydrationWarning>
```
This hides the error but doesn't fix the root cause.

### 2. Use CSS Media Queries Only (✅ Good for Static Styles)
```css
@media (max-width: 768px) {
  .hero { height: 70vh; }
}
```
Works for CSS but not for dynamic JS calculations.

### 3. Use `isMounted` Pattern (✅ Best for Dynamic Responsive)
This is what we implemented - allows JS-based responsive logic while being SSR-safe.

## Notes

- The `isMounted` pattern is a standard React SSR solution
- There may be a brief flash of desktop styles on mobile (< 100ms)
- This is acceptable and better than hydration errors
- Fluid typography (CSS-based) works immediately without flash

## Future Improvements

If the flash is noticeable, consider:
1. Using more CSS-based responsive styles
2. Implementing a loading state
3. Using Next.js dynamic imports with `ssr: false`

For now, the current solution is optimal for our use case.

