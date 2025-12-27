# Video Optimization Scripts

Scripts for optimizing videos for the Obvious AI website.

## Prerequisites

1. **FFmpeg** must be installed on your system
   - macOS: `brew install ffmpeg`
   - Ubuntu/Debian: `sudo apt-get install ffmpeg`
   - Windows: Download from [ffmpeg.org](https://ffmpeg.org/download.html)

2. **Node.js** (v14 or higher)

## Usage

### Optimize Videos for Tile Previews

Optimizes videos for Netflix-style tile previews (3-5s loops, 720p, < 2MB):

```bash
node scripts/optimize-videos.js ./videos --type tile --duration 5
```

**Output:**
- `{filename}-tile.mp4` - Optimized video
- `{filename}-poster.webp` - Poster image

### Optimize Videos for Case Pages

Creates multiple quality variants for case page videos:

```bash
node scripts/optimize-videos.js ./videos --type case
```

**Output:**
- `{filename}-480p.mp4` - Low quality variant
- `{filename}-720p.mp4` - Medium quality variant
- `{filename}-1080p.mp4` - High quality variant
- `{filename}-poster.webp` - Poster image

## Options

- `--output <folder>` - Output folder (default: `./optimized`)
- `--type <type>` - Video type: `tile` or `case` (default: `tile`)
- `--duration <seconds>` - Duration for tile previews in seconds (default: `5`)
- `--force-16-9` - Force 16:9 aspect ratio with padding (default: preserve original aspect ratio)

## Examples

```bash
# Optimize all videos in ./videos folder for tiles
node scripts/optimize-videos.js ./videos

# Optimize for case pages with custom output folder
node scripts/optimize-videos.js ./videos --type case --output ./case-videos

# Create 3-second tile previews
node scripts/optimize-videos.js ./videos --duration 3
```

## Video Specifications

### Tile Previews
- Resolution: Max 1280x720 (720p) - preserves original aspect ratio
- Aspect Ratios: Supports different aspect ratios (16:9, 9:16, 1:1, 4:3, etc.)
- Bitrate: 1.5 Mbps
- Max size: 2MB
- Duration: 3-5 seconds (configurable)
- Format: MP4 (H.264)
- Audio: Removed (muted)
- **Aspect Ratio:** By default, preserves original aspect ratio. Use `--force-16-9` to force 16:9 with black padding.

### Case Page Videos
- Variants: 480p, 720p, 1080p (max dimensions, preserves aspect ratio)
- Aspect Ratios: Preserves original aspect ratio across all quality variants
- Format: MP4 (H.264)
- Optimized for progressive loading

## Output Structure

```
optimized/
├── video1-tile.mp4
├── video1-poster.webp
├── video2-tile.mp4
├── video2-poster.webp
└── ...
```

## Uploading to AWS S3

After optimization, upload videos to AWS S3 for CloudFront CDN distribution:

### Prerequisites
- AWS CLI installed and configured (`aws configure`)
- S3 bucket created
- CloudFront distribution set up

### Upload Commands

```bash
# Upload single optimized video
aws s3 cp optimized/video-tile.mp4 s3://your-bucket-name/cases/case-slug/video-tile.mp4

# Upload entire optimized folder
aws s3 sync optimized/ s3://your-bucket-name/cases/ --recursive

# Upload with public read access (if using public bucket)
aws s3 cp optimized/video-tile.mp4 s3://your-bucket-name/cases/case-slug/video-tile.mp4 --acl public-read

# Upload with specific content type
aws s3 cp optimized/video-tile.mp4 s3://your-bucket-name/cases/case-slug/video-tile.mp4 \
  --content-type video/mp4
```

### CloudFront URLs

After upload, videos are accessible via CloudFront:
```
https://{distribution-id}.cloudfront.net/cases/case-slug/video-tile.mp4
```

Copy these URLs to your content files (`videos.json`).

## Notes

- The script preserves subdirectory structure
- Original videos are not modified
- Poster images are generated from the first frame
- Videos are optimized with `faststart` flag for web playback
- File sizes are checked and warnings shown if targets aren't met
- Upload optimized videos to AWS S3, then reference CloudFront URLs in content files

