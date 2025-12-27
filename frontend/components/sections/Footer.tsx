/**
 * Footer Component
 * 
 * Footer with CTA section (hard conversion), value proposition, and contact links.
 * 
 * @component
 * @example
 * <Footer />
 */

import React from "react";
import Link from "next/link";
import { Container, Button, Heading2, Body, BodySmall } from "@/components/ui";

export interface FooterProps {
  /**
   * Optional custom className
   */
  className?: string;
}

export const Footer = React.memo<FooterProps>(({ className = "" }) => {
  const footerStyles: React.CSSProperties = {
    backgroundColor: "var(--color-bg-card)",
    paddingTop: "var(--space-5xl)",
    paddingBottom: "var(--space-3xl)",
    borderTop: "1px solid rgba(255, 255, 255, 0.1)",
  };

  const ctaSectionStyles: React.CSSProperties = {
    textAlign: "center",
    marginBottom: "var(--space-5xl)",
    paddingBottom: "var(--space-5xl)",
    borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
  };

  const valuePropStyles: React.CSSProperties = {
    color: "var(--color-text-primary)",
    marginBottom: "var(--space-lg)",
    maxWidth: "600px",
    margin: "0 auto var(--space-lg)",
  };

  const ctaButtonsStyles: React.CSSProperties = {
    display: "flex",
    gap: "var(--space-md)",
    justifyContent: "center",
    flexWrap: "wrap",
  };

  const bottomSectionStyles: React.CSSProperties = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "var(--space-md)",
    textAlign: "center",
  };

  const linkStyles: React.CSSProperties = {
    color: "var(--color-accent-primary)",
    textDecoration: "none",
    transition: "var(--transition-standard)",
  };

  const linkHoverStyles = `
    .footer-link:hover {
      color: var(--color-accent-secondary);
      text-decoration: underline;
    }
  `;

  return (
    <>
      <style>{linkHoverStyles}</style>
      <footer style={footerStyles} className={className}>
        <Container>
          {/* CTA Section (Hard Conversion) */}
          <section style={ctaSectionStyles}>
            <Heading2 style={valuePropStyles}>
              Ready to create AI-powered videos that convert?
            </Heading2>
            <Body
              style={{
                color: "var(--color-text-secondary)",
                marginBottom: "var(--space-2xl)",
                maxWidth: "500px",
                margin: "0 auto var(--space-2xl)",
              }}
            >
              Transform your brand with custom AI video content that drives results.
            </Body>
            <div style={ctaButtonsStyles}>
              <Link href="/contact" style={{ textDecoration: "none" }}>
                <Button variant="primary" size="lg">
                  Book a Call
                </Button>
              </Link>
              <Link href="/contact" style={{ textDecoration: "none" }}>
                <Button variant="secondary" size="lg">
                  Get Started
                </Button>
              </Link>
            </div>
          </section>

          {/* Bottom Section */}
          <section style={bottomSectionStyles}>
            <BodySmall
              style={{
                color: "var(--color-text-secondary)",
              }}
            >
              © {new Date().getFullYear()} Obvious AI. All rights reserved.
            </BodySmall>
            <div
              style={{
                display: "flex",
                gap: "var(--space-lg)",
                flexWrap: "wrap",
                justifyContent: "center",
              }}
            >
              <Link href="/work" className="footer-link" style={linkStyles}>
                Work
              </Link>
              <Link href="/contact" className="footer-link" style={linkStyles}>
                Contact
              </Link>
              <Link href="/privacy" className="footer-link" style={linkStyles}>
                Privacy
              </Link>
              <Link href="/terms" className="footer-link" style={linkStyles}>
                Terms
              </Link>
            </div>
          </section>
        </Container>
      </footer>
    </>
  );
});

Footer.displayName = "Footer";

