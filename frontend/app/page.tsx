/**
 * Homepage
 * Route: /
 * Testing the design system setup and components
 */

import Link from "next/link";
import {
  Button,
  Card,
  Container,
  Display,
  Heading1,
  Heading2,
  Heading3,
  Body,
  BodyLarge,
  BodySmall,
  Caption,
} from "@/components/ui";

export default function HomePage() {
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
        <Display style={{ marginBottom: "var(--space-xl)" }}>
          Obvious AI
        </Display>

        <BodyLarge
          style={{
            color: "var(--color-text-secondary)",
            marginBottom: "var(--space-lg)",
          }}
        >
          Testing the design system setup and components
        </BodyLarge>

        <div style={{ marginBottom: "var(--space-3xl)", display: "flex", gap: "var(--space-md)", flexWrap: "wrap" }}>
          <Link href="/test-videos" style={{ textDecoration: "none" }}>
            <Button variant="primary" size="md">
              Test Video Components
            </Button>
          </Link>
          <Link href="/test-videos" style={{ textDecoration: "none" }}>
            <Button variant="secondary" size="md">
              Go to Video Test Page →
            </Button>
          </Link>
        </div>

        <div
          style={{
            display: "grid",
            gap: "var(--space-xl)",
            marginTop: "var(--space-3xl)",
          }}
        >
          {/* Button Components */}
          <section>
            <Heading2 style={{ marginBottom: "var(--space-lg)" }}>
              Buttons
            </Heading2>
            <Card>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "var(--space-md)",
                  alignItems: "center",
                }}
              >
                <Button variant="primary" size="sm">
                  Primary Small
                </Button>
                <Button variant="primary" size="md">
                  Primary Medium
                </Button>
                <Button variant="primary" size="lg">
                  Primary Large
                </Button>
                <Button variant="secondary" size="sm">
                  Secondary Small
                </Button>
                <Button variant="secondary" size="md">
                  Secondary Medium
                </Button>
                <Button variant="secondary" size="lg">
                  Secondary Large
                </Button>
              </div>
            </Card>
          </section>

          {/* Typography */}
          <section>
            <Heading2 style={{ marginBottom: "var(--space-lg)" }}>
              Typography
            </Heading2>
            <Card>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "var(--space-md)",
                }}
              >
                <Display>Display Text</Display>
                <Heading1>Heading 1</Heading1>
                <Heading2>Heading 2</Heading2>
                <Heading3>Heading 3</Heading3>
                <BodyLarge>Body Large Text</BodyLarge>
                <Body>Body Text</Body>
                <BodySmall>Body Small Text</BodySmall>
                <BodySmall secondary>Body Small (Secondary)</BodySmall>
                <Caption>Caption Text</Caption>
                <Caption muted>Caption Text (Muted)</Caption>
              </div>
            </Card>
          </section>

          {/* Cards */}
          <section>
            <Heading2 style={{ marginBottom: "var(--space-lg)" }}>
              Cards
            </Heading2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                gap: "var(--space-lg)",
              }}
            >
              <Card>
                <Heading3 style={{ marginBottom: "var(--space-sm)" }}>
                  Standard Card
                </Heading3>
                <BodySmall secondary>
                  This is a standard card with default styling.
                </BodySmall>
              </Card>
              <Card hover>
                <Heading3 style={{ marginBottom: "var(--space-sm)" }}>
                  Card with Hover
                </Heading3>
                <BodySmall secondary>
                  Hover over this card to see the lift effect.
                </BodySmall>
              </Card>
            </div>
          </section>

          {/* Color Test */}
          <section>
            <Heading2 style={{ marginBottom: "var(--space-lg)" }}>
              Design System Colors
            </Heading2>
            <Card>
              <div
                style={{
                  display: "flex",
                  gap: "var(--space-md)",
                  flexWrap: "wrap",
                }}
              >
                <div
                  style={{
                    backgroundColor: "var(--color-accent-primary)",
                    padding: "var(--space-md)",
                    borderRadius: "var(--radius-md)",
                    minWidth: "120px",
                    textAlign: "center",
                  }}
                >
                  <BodySmall>Accent Primary</BodySmall>
                </div>
                <div
                  style={{
                    backgroundColor: "var(--color-accent-secondary)",
                    padding: "var(--space-md)",
                    borderRadius: "var(--radius-md)",
                    minWidth: "120px",
                    textAlign: "center",
                  }}
                >
                  <BodySmall>Accent Secondary</BodySmall>
                </div>
                <div
                  style={{
                    backgroundColor: "var(--color-bg-card)",
                    border: "1px solid var(--color-text-secondary)",
                    padding: "var(--space-md)",
                    borderRadius: "var(--radius-md)",
                    minWidth: "120px",
                    textAlign: "center",
                  }}
                >
                  <BodySmall>Card Background</BodySmall>
                </div>
              </div>
            </Card>
          </section>

          {/* Spacing Test */}
          <section>
            <Heading2 style={{ marginBottom: "var(--space-lg)" }}>
              Spacing Scale
            </Heading2>
            <Card>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "var(--space-sm)",
                }}
              >
                {["xs", "sm", "md", "lg", "xl", "2xl", "3xl"].map((size) => (
                  <div
                    key={size}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "var(--space-md)",
                    }}
                  >
                    <BodySmall style={{ minWidth: "60px" }}>{size}:</BodySmall>
                    <div
                      style={{
                        height: `var(--space-${size})`,
                        backgroundColor: "var(--color-accent-primary)",
                        borderRadius: "var(--radius-sm)",
                        minWidth: "100px",
                      }}
                    />
                  </div>
                ))}
              </div>
            </Card>
          </section>
        </div>
      </Container>
    </main>
  );
}
