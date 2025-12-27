/**
 * Video Components Test Page
 * Route: /test-videos
 * 
 * Test page for VideoTile, VideoRow, and VideoPlayer components
 */

"use client";

import { Container, Heading1, Heading2, Heading3, Body, BodySmall } from "@/components/ui";
import { VideoTile, VideoRow, VideoPlayer } from "@/components/video";

// Mock video data - Replace with real CDN URLs when available
const mockVideos = [
  {
    id: "1",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    posterUrl: "https://peach.blender.org/wp-content/uploads/title_anouncement.jpg?x11217",
    title: "Big Buck Bunny",
  },
  {
    id: "2",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    posterUrl: "https://download.blender.org/ED/1080p/ED_1080p_001.jpg",
    title: "Elephant's Dream",
  },
  {
    id: "3",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    posterUrl: "https://storage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerBlazes.jpg",
    title: "For Bigger Blazes",
  },
  {
    id: "4",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    posterUrl: "https://storage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerEscapes.jpg",
    title: "For Bigger Escapes",
  },
  {
    id: "5",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    posterUrl: "https://storage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerFun.jpg",
    title: "For Bigger Fun",
  },
  {
    id: "6",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
    posterUrl: "https://storage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerJoyrides.jpg",
    title: "For Bigger Joyrides",
  },
];

export default function TestVideosPage() {
  const handleVideoClick = (video: any, index: number) => {
    console.log("Video clicked:", video, "Index:", index);
    // Navigate to case study page or open modal
  };

  return (
    <main
      style={{
        backgroundColor: "var(--color-bg-primary)",
        color: "var(--color-text-primary)",
        minHeight: "100vh",
        padding: "var(--space-5xl) 0",
      }}
    >
      <Container>
        <Heading1 style={{ marginBottom: "var(--space-md)" }}>
          Video Components Test
        </Heading1>
        <Body
          style={{
            color: "var(--color-text-secondary)",
            marginBottom: "var(--space-3xl)",
          }}
        >
          Test page for VideoTile, VideoRow, and VideoPlayer components.
          Scroll down to see different video components in action.
        </Body>

        {/* Single VideoTile Test */}
        <section style={{ marginBottom: "var(--space-5xl)" }}>
          <Heading2 style={{ marginBottom: "var(--space-lg)" }}>
            Single VideoTile
          </Heading2>
          <div style={{ maxWidth: "400px" }}>
            <VideoTile
              videoUrl={mockVideos[0].videoUrl}
              posterUrl={mockVideos[0].posterUrl}
              title={mockVideos[0].title}
              onClick={() => console.log("VideoTile clicked")}
              containerHeight="225px"
            />
          </div>
          <BodySmall
            secondary
            style={{ marginTop: "var(--space-sm)" }}
          >
            Hover over the tile to see autoplay. Click to trigger onClick handler.
          </BodySmall>
        </section>

        {/* VideoRow Test */}
        <section style={{ marginBottom: "var(--space-5xl)" }}>
          <VideoRow
            title="AI Ads That Convert"
            videos={mockVideos.slice(0, 6)}
            containerHeight="200px"
            tileWidth="300px"
            onVideoClick={handleVideoClick}
          />
          <BodySmall
            secondary
            style={{ marginTop: "var(--space-sm)", paddingLeft: "var(--space-lg)" }}
          >
            Scroll horizontally, use arrow keys, or click the arrow buttons. Hover over tiles to see autoplay.
          </BodySmall>
        </section>

        {/* Another VideoRow with different height */}
        <section style={{ marginBottom: "var(--space-5xl)" }}>
          <VideoRow
            title="UGC Style Videos"
            videos={mockVideos.slice(0, 4)}
            containerHeight="250px"
            tileWidth="350px"
            onVideoClick={handleVideoClick}
          />
        </section>

        {/* VideoPlayer Test */}
        <section style={{ marginBottom: "var(--space-5xl)" }}>
          <Heading2 style={{ marginBottom: "var(--space-lg)" }}>
            VideoPlayer (Full Player)
          </Heading2>
          <div style={{ maxWidth: "800px", margin: "0 auto" }}>
            <VideoPlayer
              videoUrl={mockVideos[0].videoUrl}
              posterUrl={mockVideos[0].posterUrl}
              title={mockVideos[0].title}
              variants={{
                "480p": mockVideos[0].videoUrl,
                "720p": mockVideos[0].videoUrl,
                "1080p": mockVideos[0].videoUrl,
              }}
              controls={true}
              autoplay={false}
            />
          </div>
          <BodySmall
            secondary
            style={{ marginTop: "var(--space-sm)" }}
          >
            Full-featured video player with progressive loading and connection-aware quality selection.
          </BodySmall>
        </section>

        {/* VideoTile with different object-fit modes */}
        <section style={{ marginBottom: "var(--space-5xl)" }}>
          <Heading2 style={{ marginBottom: "var(--space-lg)" }}>
            Object Fit Modes
          </Heading2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "var(--space-lg)",
            }}
          >
            <div>
              <Heading3 style={{ marginBottom: "var(--space-sm)", fontSize: "var(--font-size-body)" }}>
                Cover (default)
              </Heading3>
              <VideoTile
                videoUrl={mockVideos[1].videoUrl}
                posterUrl={mockVideos[1].posterUrl}
                title="Cover Mode"
                containerHeight="200px"
                objectFit="cover"
              />
            </div>
            <div>
              <Heading3 style={{ marginBottom: "var(--space-sm)", fontSize: "var(--font-size-body)" }}>
                Contain
              </Heading3>
              <VideoTile
                videoUrl={mockVideos[1].videoUrl}
                posterUrl={mockVideos[1].posterUrl}
                title="Contain Mode"
                containerHeight="200px"
                objectFit="contain"
              />
            </div>
          </div>
        </section>

        {/* Instructions */}
        <section
          style={{
            backgroundColor: "var(--color-bg-card)",
            padding: "var(--space-xl)",
            borderRadius: "var(--radius-md)",
            marginTop: "var(--space-5xl)",
          }}
        >
          <Heading2 style={{ marginBottom: "var(--space-md)" }}>
            Testing Instructions
          </Heading2>
          <Body style={{ marginBottom: "var(--space-sm)" }}>
            <strong>VideoTile:</strong>
          </Body>
          <BodySmall secondary style={{ marginBottom: "var(--space-md)" }}>
            • Hover over tiles to see autoplay (desktop)
            • Scroll to see lazy loading trigger
            • Click to trigger onClick handler
            • Check console for click events
          </BodySmall>

          <Body style={{ marginBottom: "var(--space-sm)" }}>
            <strong>VideoRow:</strong>
          </Body>
          <BodySmall secondary style={{ marginBottom: "var(--space-md)" }}>
            • Scroll horizontally with mouse/trackpad
            • Use arrow keys when row is focused
            • Click arrow buttons to scroll
            • Touch scroll on mobile devices
            • Hover over tiles to see autoplay
          </BodySmall>

          <Body style={{ marginBottom: "var(--space-sm)" }}>
            <strong>VideoPlayer:</strong>
          </Body>
          <BodySmall secondary>
            • Uses connection-aware quality selection
            • Progressive loading (poster → low → high quality)
            • Full video controls
            • Error handling with poster fallback
          </BodySmall>
        </section>
      </Container>
    </main>
  );
}

