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

// Local video data from optimized folder
// Videos should be copied to /public/videos and posters to /public/posters
const videoRowsData: VideoRowData[] = [
  {
    title: "AI Ads That Convert",
    videos: [
      {
        id: "samsung-2",
        videoUrl: "/videos/0.  Samsung 2-tile.mp4",
        posterUrl: "/posters/0.  Samsung 2-poster.webp",
        title: "Samsung 2",
        metadata: {
          tat: "2d",
          cost: 5,
          brand: "Samsung",
          impact: 4.8,
        },
      },
      {
        id: "samsung-v1",
        videoUrl: "/videos/0.  Samsung_v1-tile.mp4",
        posterUrl: "/posters/0.  Samsung_v1-poster.webp",
        title: "Samsung v1",
        metadata: {
          tat: "48h",
          cost: 5,
          brand: "Samsung",
          impact: 4.7,
        },
      },
      {
        id: "mokobara",
        videoUrl: "/videos/0.1 Mokobara x Obvious-tile.mp4",
        posterUrl: "/posters/0.1 Mokobara x Obvious-poster.webp",
        title: "Mokobara x Obvious",
        metadata: {
          tat: "2d",
          cost: 3,
          brand: "Mokobara",
          impact: 4.5,
        },
      },
      {
        id: "ritu-kumar",
        videoUrl: "/videos/01 Ritu Kumar x Obvious-tile.mp4",
        posterUrl: "/posters/01 Ritu Kumar x Obvious-poster.webp",
        title: "Ritu Kumar x Obvious",
        metadata: {
          tat: "3d",
          cost: 4,
          brand: "Ritu Kumar",
          impact: 4.6,
        },
      },
      {
        id: "go-zero",
        videoUrl: "/videos/02.Go Zero_Obvious-tile.mp4",
        posterUrl: "/posters/02.Go Zero_Obvious-poster.webp",
        title: "Go Zero x Obvious",
        metadata: {
          tat: "2d",
          cost: 3,
          brand: "Go Zero",
          impact: 4.4,
        },
      },
      {
        id: "veeba",
        videoUrl: "/videos/0.02 Veeba Salsa by Obvious AI-tile.mp4",
        posterUrl: "/posters/0.02 Veeba Salsa by Obvious AI-poster.webp",
        title: "Veeba Salsa",
        metadata: {
          tat: "24h",
          cost: 2,
          brand: "Veeba",
          impact: 4.3,
        },
      },
      {
        id: "centrepoint",
        videoUrl: "/videos/0.03 CentrePoint by Obvious AI-tile.mp4",
        posterUrl: "/posters/0.03 CentrePoint by Obvious AI-poster.webp",
        title: "CentrePoint",
        metadata: {
          tat: "2d",
          cost: 3,
          brand: "CentrePoint",
          impact: 4.5,
        },
      },
      {
        id: "arks-night",
        videoUrl: "/videos/0.04 Arks Night by Obvious AI-tile.mp4",
        posterUrl: "/posters/0.04 Arks Night by Obvious AI-poster.webp",
        title: "Arks Night",
        metadata: {
          tat: "3d",
          cost: 3,
          brand: "Arks",
          impact: 4.2,
        },
      },
    ],
  },
  {
    title: "UGC-Style AI Videos",
    videos: [
      {
        id: "airtel",
        videoUrl: "/videos/17. Airtel x Obvious-tile.mp4",
        posterUrl: "/posters/17. Airtel x Obvious-poster.webp",
        title: "Airtel x Obvious",
        metadata: {
          tat: "3d",
          cost: 5,
          brand: "Airtel",
          impact: 4.9,
        },
      },
      {
        id: "roinet-pet",
        videoUrl: "/videos/10. Roinet Pet Insurance x Obvious-tile.mp4",
        posterUrl: "/posters/10. Roinet Pet Insurance x Obvious-poster.webp",
        title: "Roinet Pet Insurance",
        metadata: {
          tat: "24h",
          cost: 2,
          brand: "Roinet",
          impact: 4.3,
        },
      },
      {
        id: "rabitat",
        videoUrl: "/videos/11. Rabitat by Headway x Obvious-tile.mp4",
        posterUrl: "/posters/11. Rabitat by Headway x Obvious-poster.webp",
        title: "Rabitat by Headway",
        metadata: {
          tat: "48h",
          cost: 2,
          brand: "Rabitat",
          impact: 4.4,
        },
      },
      {
        id: "crompton",
        videoUrl: "/videos/13. Crompton Ad by Obvious AI-tile.mp4",
        posterUrl: "/posters/13. Crompton Ad by Obvious AI-poster.webp",
        title: "Crompton",
        metadata: {
          tat: "2d",
          cost: 4,
          brand: "Crompton",
          impact: 4.6,
        },
      },
      {
        id: "roinet",
        videoUrl: "/videos/15. Roinet_Obvious-tile.mp4",
        posterUrl: "/posters/15. Roinet_Obvious-poster.webp",
        title: "Roinet",
        metadata: {
          tat: "24h",
          cost: 2,
          brand: "Roinet",
          impact: 4.2,
        },
      },
      {
        id: "excel",
        videoUrl: "/videos/16.Excel_Obvious-tile.mp4",
        posterUrl: "/posters/16.Excel_Obvious-poster.webp",
        title: "Excel x Obvious",
        metadata: {
          tat: "48h",
          cost: 3,
          brand: "Excel",
          impact: 4.5,
        },
      },
    ],
  },
  {
    title: "Product Showcases",
    videos: [
      {
        id: "neemans-1",
        videoUrl: "/videos/3. Neeman_s x Obvious 1-tile.mp4",
        posterUrl: "/posters/3. Neeman_s x Obvious 1-poster.webp",
        title: "Neeman's x Obvious 1",
        metadata: {
          tat: "2d",
          cost: 3,
          brand: "Neeman's",
          impact: 4.5,
        },
      },
      {
        id: "neemans-2",
        videoUrl: "/videos/5. Neeman_s x Obvious 2-tile.mp4",
        posterUrl: "/posters/5. Neeman_s x Obvious 2-poster.webp",
        title: "Neeman's x Obvious 2",
        metadata: {
          tat: "2d",
          cost: 3,
          brand: "Neeman's",
          impact: 4.6,
        },
      },
      {
        id: "rpcl",
        videoUrl: "/videos/4. RPCL X Obvious-tile.mp4",
        posterUrl: "/posters/4. RPCL X Obvious-poster.webp",
        title: "RPCL x Obvious",
        metadata: {
          tat: "3d",
          cost: 4,
          brand: "RPCL",
          impact: 4.4,
        },
      },
      {
        id: "souled-store",
        videoUrl: "/videos/6. Souled Store x Obvious-tile.mp4",
        posterUrl: "/posters/6. Souled Store x Obvious-poster.webp",
        title: "Souled Store",
        metadata: {
          tat: "48h",
          cost: 3,
          brand: "Souled Store",
          impact: 4.5,
        },
      },
      {
        id: "samsonite",
        videoUrl: "/videos/05. Samsonite Sample ad-tile.mp4",
        posterUrl: "/posters/05. Samsonite Sample ad-poster.webp",
        title: "Samsonite",
        metadata: {
          tat: "3d",
          cost: 4,
          brand: "Samsonite",
          impact: 4.7,
        },
      },
    ],
  },
  {
    title: "Food & Beverages",
    videos: [
      {
        id: "sting",
        videoUrl: "/videos/1. Sting Energy Sample ad-tile.mp4",
        posterUrl: "/posters/1. Sting Energy Sample ad-poster.webp",
        title: "Sting Energy",
        metadata: {
          tat: "24h",
          cost: 3,
          brand: "Sting Energy",
          impact: 4.6,
        },
      },
      {
        id: "upnourish",
        videoUrl: "/videos/1. upnourish 4k -tile.mp4",
        posterUrl: "/posters/1. upnourish 4k -poster.webp",
        title: "Upnourish",
        metadata: {
          tat: "48h",
          cost: 2,
          brand: "Upnourish",
          impact: 4.3,
        },
      },
      {
        id: "ace-blend",
        videoUrl: "/videos/Ace Blend-tile.mp4",
        posterUrl: "/posters/Ace Blend-poster.webp",
        title: "Ace Blend",
        metadata: {
          tat: "2d",
          cost: 2,
          brand: "Ace Blend",
          impact: 4.4,
        },
      },
      {
        id: "tanishq",
        videoUrl: "/videos/Tanishq by Obvious AI-tile.mp4",
        posterUrl: "/posters/Tanishq by Obvious AI-poster.webp",
        title: "Tanishq",
        metadata: {
          tat: "1 week",
          cost: 5,
          brand: "Tanishq",
          impact: 4.9,
        },
      },
    ],
  },
];

export default function HomePage() {
  const handleVideoClick = (
    video: any,
    rowIndex: number,
    videoIndex: number
  ) => {
    console.log("Video clicked:", video, "Row:", rowIndex, "Index:", videoIndex);
    // Navigate to case study page: `/work/${video.id}`
    if (video.id) {
      // window.location.href = `/work/${video.id}`;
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
        valueProposition="Create {rotate} with AI for brands that convert"
        rotatingTexts={["UGC content", "explainer videos", "product ads", "augmented testimonials", "AI avatars"]}
        backgroundVideo="/videos/0.  Samsung 2-tile.mp4"
        backgroundPoster="/posters/0.  Samsung 2-poster.webp"
        featuredVideos={videoRowsData[0].videos}
        onFeaturedVideoClick={(video, index) => handleVideoClick(video, 0, index)}
      />

      {/* Proof Strip */}
      {/* <ProofStrip items={proofItems} /> */}

      {/* Video Rows */}
      <VideoRows rows={videoRowsData} onVideoClick={handleVideoClick} />
    </main>
  );
}
