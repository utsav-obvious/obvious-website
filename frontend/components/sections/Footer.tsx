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
import Image from "next/image";
import { Container, Button, Heading2, Body, BodySmall } from "@/components/ui";

export interface FooterProps {
  /**
   * Optional custom className
   */
  className?: string;
}

export const Footer = React.memo<FooterProps>(({ className = "" }) => {
  const footerStyles: React.CSSProperties = {
    position: "relative",
    background: "var(--gradient-atmospheric-cool)",
    paddingTop: "var(--z-space-3xl)",
    paddingBottom: "var(--z-space-2xl)",
    borderTop: "1px solid rgba(228, 87, 46, 0.2)",
    boxShadow: "var(--shadow-soft), 0 -4px 40px rgba(228, 87, 46, 0.05)",
    overflow: "hidden",
  };

  const footerGlowStyles: React.CSSProperties = {
    position: "absolute",
    bottom: "0",
    left: "50%",
    transform: "translateX(-50%)",
    width: "100%",
    height: "100%",
    background: "var(--gradient-radial-glow)",
    opacity: 0.3,
    pointerEvents: "none",
    filter: "blur(60px)",
    zIndex: 0,
  };

  const contentWrapperStyles: React.CSSProperties = {
    position: "relative",
    zIndex: 1,
  };

  const ctaSectionStyles: React.CSSProperties = {
    textAlign: "center",
    marginBottom: "var(--z-space-3xl)",
    paddingBottom: "var(--z-space-3xl)",
    borderBottom: "1px solid rgba(228, 87, 46, 0.15)",
    background: "var(--gradient-section-subtle)",
    borderRadius: "var(--radius-lg)",
    padding: "var(--space-3xl) var(--space-lg)",
    border: "1px solid rgba(228, 87, 46, 0.1)",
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
    .footer-logo:hover {
      opacity: 1;
      transform: scale(1.05);
    }
  `;

  return (
    <>
      <style>{linkHoverStyles}</style>
      <footer style={footerStyles} className={className}>
        <div style={footerGlowStyles} aria-hidden="true" />
        <Container style={contentWrapperStyles}>
          {/* CTA Section (Hard Conversion) */}
          <section style={ctaSectionStyles}>
            <Heading2 style={valuePropStyles}>
              Ready to create AI-powered videos that convert?
            </Heading2>
            <Body
              style={{
                color: "var(--color-text-secondary)",
                marginBottom: "var(--z-space-xl)",
                maxWidth: "500px",
                margin: "0 auto var(--z-space-xl)",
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
            </div>
            <BodySmall
              style={{
                color: "var(--color-text-muted)",
                marginTop: "var(--space-md)",
                fontSize: "var(--font-size-caption)",
              }}
            >
              Free consultation • No commitment required
            </BodySmall>
          </section>

          {/* Bottom Section */}
          <section style={bottomSectionStyles}>
            <Link href="/" style={{ textDecoration: "none", marginBottom: "var(--space-md)" }}>
              <Image
                src="/logos/indiviual-logo-text.png"
                alt="Obvious AI"
                width={120}
                height={32}
                style={{
                  height: "32px",
                  width: "auto",
                  objectFit: "contain",
                  opacity: 0.8,
                  transition: "var(--transition-standard)",
                }}
                className="footer-logo"
              />
            </Link>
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

