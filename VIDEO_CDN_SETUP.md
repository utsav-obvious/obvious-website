# Video CDN Setup

## Overview

The website now supports automatic CDN/local video fallback with the following strategy:
- **Always tries CloudFront CDN first** for optimal performance and global delivery
- **Automatically falls back to local server** if CDN fails (network issues, missing file, etc.)
- **Same behavior in development and production** - consistent, reliable video delivery

## CDN Configuration

**CDN Base URL**: `https://d2qlvyuwpvj5zr.cloudfront.net/obvious-ai/optimized/`

## How It Works

### 1. Video URL Format in Data Files

Keep using local paths in your data files:

```javascript
{
  videoUrl: "/videos/0.  Samsung 2-tile.mp4",
  posterUrl: "/posters/0.  Samsung 2-poster.webp",
  title: "Samsung 2"
}
```

### 2. Automatic URL Resolution

The system automatically handles URL conversion and fallback:

#### All Environments (Development & Production)
1. **First attempt**: `https://d2qlvyuwpvj5zr.cloudfront.net/obvious-ai/optimized/0.++Samsung+2-tile.mp4` (CDN)
   - Fast global delivery
   - Edge caching
   - Optimal performance

2. **On error**: Falls back to `/videos/0.  Samsung 2-tile.mp4` (Local Server)
   - Backup during development
   - Graceful degradation
   - Ensures videos always work

### 3. URL Encoding

The system handles URL encoding automatically:
- Spaces become `+` (CloudFront style)
- Special characters are URL-encoded
- Local: `/videos/0.  Samsung 2-tile.mp4`
- CDN: `https://d2qlvyuwpvj5zr.cloudfront.net/obvious-ai/optimized/0.++Samsung+2-tile.mp4`

## Video Upload Process

### Manual Upload to CDN

1. **Optimize videos** (if not already done):
   ```bash
   cd /Users/utsavchindalia/Documents/Obvious/Website/scripts
   node optimize-videos.js
   ```

2. **Upload to S3**:
   - Upload optimized videos from `/optimized` directory to S3
   - Path structure: `s3://your-bucket/obvious-ai/optimized/`

3. **Videos are automatically served via CloudFront**:
   - Base URL: `https://d2qlvyuwpvj5zr.cloudfront.net/obvious-ai/optimized/`

4. **No code changes needed**:
   - Keep local paths in your data files
   - System automatically handles CDN URLs

## File Naming Convention

Videos must follow the same naming convention in both local and CDN:
- Local: `/videos/0.  Samsung 2-tile.mp4`
- S3: `obvious-ai/optimized/0.  Samsung 2-tile.mp4`
- CDN: `https://d2qlvyuwpvj5zr.cloudfront.net/obvious-ai/optimized/0.++Samsung+2-tile.mp4`

**Important**: The system handles URL encoding automatically, so:
- Store files with actual spaces in S3: `0.  Samsung 2-tile.mp4`
- The CDN will serve them as: `0.++Samsung+2-tile.mp4`
- The system automatically converts between these formats

## Utility Functions

### `getVideoUrl(videoPath)`
Main function to get video URL (always returns CDN URL):

```typescript
import { getVideoUrl } from "@/lib/utils";

const videoUrl = getVideoUrl("/videos/0.  Samsung 2-tile.mp4");
// Returns: "https://d2qlvyuwpvj5zr.cloudfront.net/obvious-ai/optimized/0.++Samsung+2-tile.mp4"
// (CDN URL in all environments)
```

### `getLocalFallback(videoPath)`
Get local server URL for error fallback:

```typescript
import { getLocalFallback } from "@/lib/utils";

const localUrl = getLocalFallback("/videos/0.  Samsung 2-tile.mp4");
// Returns: "/videos/0.  Samsung 2-tile.mp4"
// (Used when CDN fails)
```

### `localPathToCDN(localPath)`
Convert local path to CDN URL:

```typescript
import { localPathToCDN } from "@/lib/utils";

const cdnUrl = localPathToCDN("/videos/0.  Samsung 2-tile.mp4");
// Returns: "https://d2qlvyuwpvj5zr.cloudfront.net/obvious-ai/optimized/0.++Samsung+2-tile.mp4"
```

### `cdnToLocalPath(cdnUrl)`
Convert CDN URL back to local path:

```typescript
import { cdnToLocalPath } from "@/lib/utils";

const localPath = cdnToLocalPath("https://d2qlvyuwpvj5zr.cloudfront.net/obvious-ai/optimized/0.++Samsung+2-tile.mp4");
// Returns: "/videos/0.  Samsung 2-tile.mp4"
```

## Components

### VideoTile
Automatically uses `getVideoUrl()` and handles CDN fallback on error.

```tsx
<VideoTile
  videoUrl="/videos/0.  Samsung 2-tile.mp4"  // Keep local path
  posterUrl="/posters/0.  Samsung 2-poster.webp"
  title="Samsung 2"
/>
```

### VideoPlayer
Supports quality variants with automatic URL processing:

```tsx
<VideoPlayer
  videoUrl="/videos/video.mp4"  // Keep local path
  posterUrl="/posters/poster.webp"
  variants={{
    "480p": "/videos/video-480p.mp4",
    "720p": "/videos/video-720p.mp4",
    "1080p": "/videos/video-1080p.mp4"
  }}
/>
```

## Testing

### All Environments
1. Start dev server: `npm run dev` (or deploy to production)
2. Videos will try loading from CDN first
3. If CDN fails (network issues, missing file), automatically falls back to local server
4. Check browser console for fallback messages:
   ```
   CDN video failed, trying local server fallback...
   ```

### Testing CDN
1. Ensure videos are uploaded to S3/CloudFront
2. Videos should load quickly from CDN edge locations
3. Check Network tab in DevTools - should see CloudFront URLs

### Testing Fallback
1. Temporarily block CloudFront domain in browser
2. Videos should automatically load from local server
3. Verify console shows fallback message

## Updating CDN Base URL

If you need to change the CDN base URL, update it in one place:

**File**: `/frontend/lib/utils/videoUrl.ts`

```typescript
const CDN_BASE_URL = 'https://your-new-cdn-url.cloudfront.net/path';
```

## Performance Benefits

### CDN-First Strategy
- **Global delivery**: Videos served from nearest edge location
- **Fast loading**: Sub-second video startup worldwide
- **Reliability**: CloudFront 99.9% uptime SLA
- **Bandwidth savings**: Offload traffic from your origin server
- **Automatic scaling**: Handle traffic spikes effortlessly

### Graceful Fallback
- **Always works**: Local server backup ensures 100% availability
- **Development friendly**: Test without internet if needed
- **Production safety**: Local fallback for edge cases
- **No single point of failure**: Dual-source reliability

### Best of Both Worlds
- CDN performance + Local reliability
- Same code for dev and production
- Automatic error recovery
- Zero configuration needed

## Troubleshooting

### Video not loading at all
1. Check browser console for error messages
2. Verify CDN URL is correct: `https://d2qlvyuwpvj5zr.cloudfront.net/obvious-ai/optimized/{filename}`
3. Check if file exists on S3: `obvious-ai/optimized/{filename}`
4. Verify local fallback file exists: `/frontend/public/videos/{filename}`
5. Check Network tab - should see both CDN attempt and local fallback

### CDN loading but slow
1. Check CloudFront distribution status
2. Verify edge locations are enabled globally
3. Check file size - should be < 2MB for tiles
4. Monitor CloudFront metrics in AWS Console

### Local fallback not working
1. Ensure file exists in `/frontend/public/videos/`
2. Check file naming matches exactly (including spaces)
3. Verify Next.js dev server is serving static files
4. Check for 404 errors in Network tab

### URL encoding issues
- Spaces should become `+` in CDN URLs
- System handles this automatically
- If issues persist, check S3 file naming

## Example: Adding New Videos

1. **Place video in local directory**:
   ```
   /frontend/public/videos/new-video.mp4
   ```

2. **Upload to S3**:
   ```
   s3://your-bucket/obvious-ai/optimized/new-video.mp4
   ```

3. **Add to data file** (keep local path):
   ```javascript
   {
     videoUrl: "/videos/new-video.mp4",
     posterUrl: "/posters/new-video-poster.webp",
     title: "New Video"
   }
   ```

4. **Done!** 
   - Development uses local file
   - Production uses CDN
   - Automatic fallback if local missing

## Summary

✅ **Keep local paths in data files**  
✅ **System handles URL conversion automatically**  
✅ **Development tries local first, falls back to CDN**  
✅ **Production always uses CDN**  
✅ **No manual URL management needed**  
✅ **Upload videos to S3 once, they work everywhere**

