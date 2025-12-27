/**
 * Header Component
 * 
 * Minimal navigation header with sticky positioning.
 * 
 * @component
 * @example
 * <Header />
 */

"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Container } from "@/components/ui";
import { Button } from "@/components/ui/Button";

export interface HeaderProps {
  /**
   * Optional custom className
   */
  className?: string;
}

export const Header = React.memo<HeaderProps>(({ className = "" }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const headerStyles: React.CSSProperties = {
    position: "sticky",
    top: 0,
    zIndex: 100,
    backgroundColor: isScrolled
      ? "rgba(11, 11, 11, 0.95)"
      : "var(--color-bg-primary)",
    backdropFilter: isScrolled ? "blur(10px)" : "none",
    borderBottom: isScrolled
      ? "1px solid rgba(255, 255, 255, 0.1)"
      : "none",
    transition: "var(--transition-standard)",
    paddingTop: "var(--space-md)",
    paddingBottom: "var(--space-md)",
  };

  const navStyles: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "var(--space-lg)",
  };

  const logoStyles: React.CSSProperties = {
    fontSize: "var(--font-size-h2)",
    fontWeight: 700,
    color: "var(--color-text-primary)",
    textDecoration: "none",
    letterSpacing: "-0.02em",
  };

  const navLinksStyles: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    gap: "var(--space-xl)",
    listStyle: "none",
    margin: 0,
    padding: 0,
  };

  const navLinkStyles: React.CSSProperties = {
    color: "var(--color-text-primary)",
    textDecoration: "none",
    fontSize: "var(--font-size-body)",
    fontWeight: 400,
    transition: "var(--transition-standard)",
    position: "relative",
  };

  const navLinkHoverStyles = `
    .nav-link:hover {
      color: var(--color-accent-primary);
    }
    .nav-link::after {
      content: '';
      position: absolute;
      bottom: -4px;
      left: 0;
      width: 0;
      height: 2px;
      background: var(--color-accent-primary);
      transition: width var(--transition-standard);
    }
    .nav-link:hover::after {
      width: 100%;
    }
  `;

  return (
    <>
      <style>{navLinkHoverStyles}</style>
      <header style={headerStyles} className={className}>
        <Container>
          <nav style={navStyles}>
            {/* Logo */}
            <Link href="/" style={logoStyles}>
              OBVIOUS AI
            </Link>

            {/* Navigation Links */}
            <ul style={navLinksStyles}>
              <li>
                <Link href="/work" className="nav-link" style={navLinkStyles}>
                  Work
                </Link>
              </li>
              {/* Services is optional - uncomment if needed */}
              {/* <li>
                <Link href="/services" className="nav-link" style={navLinkStyles}>
                  Services
                </Link>
              </li> */}
              <li>
                <Link href="/contact" className="nav-link" style={navLinkStyles}>
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/contact" style={{ textDecoration: "none" }}>
                  <Button variant="primary" size="sm">
                    Book Call
                  </Button>
                </Link>
              </li>
            </ul>
          </nav>
        </Container>
      </header>
    </>
  );
});

Header.displayName = "Header";

