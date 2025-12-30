/**
 * Homepage
 * Route: /
 * 
 * Complete homepage with Hero, Proof Strip, Video Rows, and CTAs.
 * Uses local videos from /public/videos and /public/posters
 */

"use client";

import {
  Hero,
  ProofStrip,
  VideoRows,
} from "@/components/sections";
import type { VideoRowData, ProofItem } from "@/components/sections";

// Mock data - Replace with real data from content files
const proofItems: ProofItem[] = [
  { type: "metric", text: "120+ AI videos delivered" },
  { type: "metric", text: "50+ brands trust us" },
  { type: "platform", text: "Instagram, TikTok, YouTube" },
  { type: "platform", text: "Meta, Google, LinkedIn" },
  // Add logo items when you have logo images:
  // { type: "logo", src: "/logos/client1.svg", alt: "Client 1" },
];

// Import shared video data
import { videoRowsData } from '@/lib/data/videoRows';

export default function HomePage() {
  const handleVideoClick = (
    video: any,
    rowIndex: number,
    videoIndex: number
  ) => {
    console.log("Video clicked:", video, "Row:", rowIndex, "Index:", videoIndex);
    // Navigate to case study page: `/work/${video.id}`
    if (video.id) {
      window.location.href = `/work/${video.id}`;
    }
  };

  return (
    <main
      style={{
        backgroundColor: "transparent", // Allow page-level gradients to show through
        color: "var(--color-text-primary)",
        minHeight: "100vh",
      }}
    >
      {/* Hero Section (Netflix-Style) with Video Tiles */}
      <Hero
        valueProposition="We deliver {rotate} with AI for brands that convert"
        rotatingTexts={["UGC content", "Explainer videos", "Product Ads", "Testimonials", "Avatars"]}
        backgroundVideo="/videos/0.  Samsung 2-tile.mp4"
        backgroundPoster="/posters/0.  Samsung 2-poster.webp"
        featuredVideos={videoRowsData[0].videos.map(({ metadata, ...video }) => video)}
        onFeaturedVideoClick={(video, index) => handleVideoClick(video, 0, index)}
      />

      {/* Proof Strip */}
      {/* <ProofStrip items={proofItems} /> */}

      {/* Video Rows */}
      <VideoRows rows={videoRowsData} onVideoClick={handleVideoClick} />
    </main>
  );
}
