# Case Studies Content

Each case study should have its own directory with the following structure:

```
/{case-slug}/
  index.md          # Case study content with frontmatter
  videos.json       # Video metadata and CDN URLs
```

## Example Structure

```
/ai-ads-that-convert/
  index.md
  videos.json
```

## Markdown Frontmatter Schema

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

## Videos JSON Schema

```json
{
  "tiles": [
    {
      "videoUrl": "https://cdn.example.com/video.mp4",
      "posterUrl": "/posters/poster.webp",
      "title": "Optional video title"
    }
  ],
  "casePageVideo": {
    "videoUrl": "https://cdn.example.com/case-video.mp4",
    "posterUrl": "/posters/case-poster.webp",
    "variants": {
      "480p": "https://cdn.example.com/video-480p.mp4",
      "720p": "https://cdn.example.com/video-720p.mp4",
      "1080p": "https://cdn.example.com/video-1080p.mp4"
    }
  }
}
```

