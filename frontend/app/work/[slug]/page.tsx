/**
 * Case Study Page
 * Route: /work/[slug]
 * 
 * Displays case study with:
 * 1. Final video(s) - Full quality, progressive loading
 * 2. Context section: Client / use-case / Problem statement
 * 3. Why this approach worked
 * 4. Output details: Format / Platform / Turnaround time
 * 5. CTA (Book Call / Contact)
 */

import { notFound } from 'next/navigation';
import { getCaseStudy, getAllCaseSlugs } from '@/lib/utils/caseStudy';
import { getVideoById } from '@/lib/utils/videoData';
import { getFullVideoCDNUrl } from '@/lib/utils/videoUrl';
import { getFullVideoFilename } from '@/lib/utils/videoData';
import { videoRowsData } from '@/lib/data/videoRows';
import { VideoPlayer } from '@/components/video';
import { Container, Typography } from '@/components/ui';
import { CaseStudyCTA } from '@/components/sections/CaseStudyCTA';
import Link from 'next/link';

type Props = {
  params: Promise<{ slug: string }>;
};

// Generate static paths for all case studies
export async function generateStaticParams() {
  const slugs = getAllCaseSlugs();
  return slugs.map((slug) => ({
    slug,
  }));
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const caseStudy = await getCaseStudy(slug);

  // If case study exists, render full case study page
  if (caseStudy) {
    const { metadata, content, videos } = caseStudy;
    return <FullCaseStudyPage metadata={metadata} content={content} videos={videos} />;
  }

  // If no case study, try to find video in video rows and show generic template
  const videoData = getVideoById(slug, videoRowsData);
  
  if (!videoData) {
    notFound();
  }

  // Render generic template with full video
  return <GenericVideoPage videoData={videoData} />;
}

/**
 * Full Case Study Page Component
 * Renders the complete case study with all sections
 */
function FullCaseStudyPage({ 
  metadata, 
  content, 
  videos 
}: { 
  metadata: any; 
  content: string; 
  videos: any;
}) {

  return (
    <main
      style={{
        backgroundColor: 'var(--color-bg-primary)',
        color: 'var(--color-text-primary)',
        minHeight: '100vh',
        paddingTop: 'var(--space-3xl)',
        paddingBottom: 'var(--space-4xl)',
      }}
    >
      <Container>
        {/* Back Button */}
        <div
          style={{
            marginBottom: 'var(--space-2xl)',
          }}
        >
          <Link 
            href="/"
            style={{
              display: 'inline-block',
              textDecoration: 'none',
            }}
          >
            <div
              style={{
                fontFamily: 'var(--font-inter)',
                fontWeight: 600,
                fontSize: 'var(--font-size-body-sm)',
                padding: '0.625rem 1.5rem',
                borderRadius: 'var(--radius-md)',
                background: 'transparent',
                color: 'var(--color-accent-primary)',
                border: '2px solid var(--color-accent-primary)',
                cursor: 'pointer',
                transition: 'all var(--transition-standard)',
              }}
            >
              ← Back to Work
            </div>
          </Link>
        </div>

        {/* Section 1: Final Video */}
        <section
          style={{
            marginBottom: 'var(--space-4xl)',
          }}
        >
          <div
            style={{
              maxWidth: '1200px',
              margin: '0 auto',
              borderRadius: 'var(--radius-lg)',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-elevated)',
            }}
          >
            <VideoPlayer
              videoUrl={videos.casePageVideo.videoUrl}
              posterUrl={videos.casePageVideo.posterUrl}
              variants={videos.casePageVideo.variants}
              title={metadata.title}
              autoplay={true}
              controls={true}
            />
          </div>
        </section>

        {/* Section 2: Context Section */}
        <section
          style={{
            marginBottom: 'var(--space-4xl)',
            maxWidth: '900px',
            margin: '0 auto var(--space-4xl)',
          }}
        >
          <Typography
            variant="h1"
            style={{
              marginBottom: 'var(--space-2xl)',
              textAlign: 'center',
            }}
          >
            {metadata.title}
          </Typography>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: 'var(--space-xl)',
              marginBottom: 'var(--space-3xl)',
            }}
          >
            {/* Client */}
            <div
              style={{
                padding: 'var(--space-lg)',
                background: 'var(--color-bg-card)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
              }}
            >
              <Typography
                variant="body-sm"
                style={{
                  color: 'var(--color-text-secondary)',
                  marginBottom: 'var(--space-xs)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                }}
              >
                Client
              </Typography>
              <Typography variant="h3">{metadata.client}</Typography>
            </div>

            {/* Use Case */}
            <div
              style={{
                padding: 'var(--space-lg)',
                background: 'var(--color-bg-card)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
              }}
            >
              <Typography
                variant="body-sm"
                style={{
                  color: 'var(--color-text-secondary)',
                  marginBottom: 'var(--space-xs)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                }}
              >
                Use Case
              </Typography>
              <Typography variant="h3">{metadata.useCase}</Typography>
            </div>
          </div>

          {/* Problem Statement */}
          <div
            style={{
              padding: 'var(--space-2xl)',
              background: 'var(--gradient-glass-card)',
              borderRadius: 'var(--radius-md)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              boxShadow: 'var(--shadow-soft)',
            }}
          >
            <Typography
              variant="body-sm"
              style={{
                color: 'var(--color-accent-primary)',
                marginBottom: 'var(--space-md)',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                fontWeight: 600,
              }}
            >
              The Challenge
            </Typography>
            <Typography
              variant="h2"
              style={{
                marginBottom: 'var(--space-md)',
              }}
            >
              Problem
            </Typography>
            <Typography
              variant="body"
              style={{
                lineHeight: 1.8,
                color: 'var(--color-text-primary)',
              }}
            >
              {metadata.problem}
            </Typography>
          </div>
        </section>

        {/* Section 3: Solution - Why This Approach Worked */}
        <section
          style={{
            marginBottom: 'var(--space-4xl)',
            maxWidth: '900px',
            margin: '0 auto var(--space-4xl)',
          }}
        >
          <div
            style={{
              padding: 'var(--space-2xl)',
              background: 'var(--gradient-glass-card)',
              borderRadius: 'var(--radius-md)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              boxShadow: 'var(--shadow-soft)',
            }}
          >
            <Typography
              variant="body-sm"
              style={{
                color: 'var(--color-accent-primary)',
                marginBottom: 'var(--space-md)',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                fontWeight: 600,
              }}
            >
              Our Approach
            </Typography>
            <Typography
              variant="h2"
              style={{
                marginBottom: 'var(--space-md)',
              }}
            >
              Why This Worked
            </Typography>
            <Typography
              variant="body"
              style={{
                lineHeight: 1.8,
                color: 'var(--color-text-primary)',
              }}
            >
              {metadata.solution}
            </Typography>
          </div>
        </section>

        {/* Section 4: Output Details */}
        <section
          style={{
            marginBottom: 'var(--space-4xl)',
            maxWidth: '900px',
            margin: '0 auto var(--space-4xl)',
          }}
        >
          <Typography
            variant="h2"
            style={{
              marginBottom: 'var(--space-xl)',
              textAlign: 'center',
            }}
          >
            Output Details
          </Typography>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: 'var(--space-lg)',
            }}
          >
            {/* Format */}
            <div
              style={{
                padding: 'var(--space-lg)',
                background: 'var(--color-bg-card)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                textAlign: 'center',
              }}
            >
              <Typography
                variant="body-sm"
                style={{
                  color: 'var(--color-text-secondary)',
                  marginBottom: 'var(--space-xs)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                }}
              >
                Format
              </Typography>
              <Typography variant="h3">{metadata.format}</Typography>
            </div>

            {/* Platform */}
            <div
              style={{
                padding: 'var(--space-lg)',
                background: 'var(--color-bg-card)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                textAlign: 'center',
              }}
            >
              <Typography
                variant="body-sm"
                style={{
                  color: 'var(--color-text-secondary)',
                  marginBottom: 'var(--space-xs)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                }}
              >
                Platform
              </Typography>
              <Typography variant="h3">{metadata.platform}</Typography>
            </div>

            {/* Turnaround */}
            <div
              style={{
                padding: 'var(--space-lg)',
                background: 'var(--color-bg-card)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                textAlign: 'center',
              }}
            >
              <Typography
                variant="body-sm"
                style={{
                  color: 'var(--color-text-secondary)',
                  marginBottom: 'var(--space-xs)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                }}
              >
                Turnaround
              </Typography>
              <Typography variant="h3">{metadata.turnaround}</Typography>
            </div>
          </div>
        </section>

        {/* Section 5: CTA */}
        <CaseStudyCTA />
      </Container>
    </main>
  );
}

/**
 * Generic Video Page Component
 * Renders a simple template for videos without case studies
 * Shows the full video playing with minimal information
 */
function GenericVideoPage({ videoData }: { videoData: any }) {
  // Convert tile URL to full video CDN URL
  const fullVideoFilename = getFullVideoFilename(videoData.videoUrl);
  const fullVideoUrl = getFullVideoCDNUrl(fullVideoFilename);

  return (
    <main
      style={{
        backgroundColor: 'var(--color-bg-primary)',
        color: 'var(--color-text-primary)',
        minHeight: '100vh',
        paddingTop: 'var(--space-3xl)',
        paddingBottom: 'var(--space-4xl)',
      }}
    >
      <Container>
        {/* Back Button */}
        <div
          style={{
            marginBottom: 'var(--space-2xl)',
          }}
        >
          <Link 
            href="/"
            style={{
              display: 'inline-block',
              textDecoration: 'none',
            }}
          >
            <div
              style={{
                fontFamily: 'var(--font-inter)',
                fontWeight: 600,
                fontSize: 'var(--font-size-body-sm)',
                padding: '0.625rem 1.5rem',
                borderRadius: 'var(--radius-md)',
                background: 'transparent',
                color: 'var(--color-accent-primary)',
                border: '2px solid var(--color-accent-primary)',
                cursor: 'pointer',
                transition: 'all var(--transition-standard)',
              }}
            >
              ← Back to Work
            </div>
          </Link>
        </div>

        {/* Video Section */}
        <section
          style={{
            marginBottom: 'var(--space-4xl)',
          }}
        >
          <div
            style={{
              maxWidth: '1200px',
              margin: '0 auto',
              borderRadius: 'var(--radius-lg)',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-elevated)',
            }}
          >
            <VideoPlayer
              videoUrl={fullVideoUrl}
              posterUrl={videoData.posterUrl}
              title={videoData.title}
              autoplay={true}
              controls={true}
            />
          </div>
        </section>

        {/* Basic Info Section */}
        {videoData.metadata && (
          <section
            style={{
              marginBottom: 'var(--space-4xl)',
              maxWidth: '900px',
              margin: '0 auto',
            }}
          >
            <Typography
              variant="h1"
              style={{
                marginBottom: 'var(--space-2xl)',
                textAlign: 'center',
              }}
            >
              {videoData.title}
            </Typography>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: 'var(--space-lg)',
              }}
            >
              {videoData.metadata.brand && (
                <div
                  style={{
                    padding: 'var(--space-lg)',
                    background: 'var(--color-bg-card)',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    textAlign: 'center',
                  }}
                >
                  <Typography
                    variant="body-sm"
                    style={{
                      color: 'var(--color-text-secondary)',
                      marginBottom: 'var(--space-xs)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                    }}
                  >
                    Brand
                  </Typography>
                  <Typography variant="h3">{videoData.metadata.brand}</Typography>
                </div>
              )}

              {videoData.metadata.tat && (
                <div
                  style={{
                    padding: 'var(--space-lg)',
                    background: 'var(--color-bg-card)',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    textAlign: 'center',
                  }}
                >
                  <Typography
                    variant="body-sm"
                    style={{
                      color: 'var(--color-text-secondary)',
                      marginBottom: 'var(--space-xs)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                    }}
                  >
                    Turnaround
                  </Typography>
                  <Typography variant="h3">{videoData.metadata.tat}</Typography>
                </div>
              )}

              {videoData.metadata.impact && (
                <div
                  style={{
                    padding: 'var(--space-lg)',
                    background: 'var(--color-bg-card)',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    textAlign: 'center',
                  }}
                >
                  <Typography
                    variant="body-sm"
                    style={{
                      color: 'var(--color-text-secondary)',
                      marginBottom: 'var(--space-xs)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                    }}
                  >
                    Impact
                  </Typography>
                  <Typography variant="h3">{videoData.metadata.impact}/5</Typography>
                </div>
              )}
            </div>
          </section>
        )}

        {/* CTA Section */}
        <CaseStudyCTA />
      </Container>
    </main>
  );
}
