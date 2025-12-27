/**
 * Homepage
 * Route: /
 * 
 * Complete homepage with Hero, Proof Strip, Video Rows, and CTAs.
 */

"use client";

import {
  Hero,
  ProofStrip,
  VideoRows,
  MidPageCTA,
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

// Mock video data - Replace with real data from content files
const videoRowsData: VideoRowData[] = [
  {
    title: "AI Ads That Convert",
    videos: [
      {
        id: "1",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
        posterUrl: "https://peach.blender.org/wp-content/uploads/title_anouncement.jpg?x11217",
        title: "Sample Video 1",
      },
      {
        id: "2",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
        posterUrl: "https://download.blender.org/ED/1080p/ED_1080p_001.jpg",
        title: "Sample Video 2",
      },
      {
        id: "3",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
        posterUrl: "https://storage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerBlazes.jpg",
        title: "Sample Video 3",
      },
      {
        id: "4",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
        posterUrl: "https://storage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerEscapes.jpg",
        title: "Sample Video 4",
      },
      {
        id: "5",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
        posterUrl: "https://storage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerFun.jpg",
        title: "Sample Video 5",
      },
    ],
  },
  {
    title: "UGC-Style AI Videos",
    videos: [
      {
        id: "6",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
        posterUrl: "https://storage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerJoyrides.jpg",
        title: "Sample Video 6",
      },
      {
        id: "7",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
        posterUrl: "https://storage.googleapis.com/gtv-videos-bucket/sample/images/Sintel.jpg",
        title: "Sample Video 7",
      },
      {
        id: "8",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",
        posterUrl: "https://storage.googleapis.com/gtv-videos-bucket/sample/images/SubaruOutbackOnStreetAndDirt.jpg",
        title: "Sample Video 8",
      },
    ],
  },
  // Add more rows as needed (max 5 total)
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
      {/* Hero Section */}
      <Hero
        valueProposition="AI-powered video creation for brands that convert"
        credibilityLine="120+ videos delivered for leading brands across Instagram, TikTok, and YouTube"
        ctaText="View Work"
      />

      {/* Proof Strip */}
      {/* <ProofStrip items={proofItems} /> */}

      {/* Video Rows */}
      <VideoRows rows={videoRowsData} onVideoClick={handleVideoClick} />

      {/* Mid-Page CTA (after first row) */}
      <MidPageCTA
        text="Ready to see what we can create for you?"
        ctaText="Book a Call"
        ctaLink="/contact"
      />

      {/* More Video Rows (if applicable) */}
      {/* Add additional rows here if needed */}
    </main>
  );
}
