/**
 * Header Component
 * 
 * Enhanced navigation header with sticky positioning, mobile menu,
 * active link states, and smooth animations.
 * 
 * @component
 * @example
 * <Header />
 */

"use client";

import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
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
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  const headerStyles: React.CSSProperties = {
    position: "relative", // Changed from sticky - header scrolls with page
    zIndex: 1000,
    background: isScrolled
      ? "var(--gradient-glass-card)"
      : "rgba(11, 11, 11, 0.95)", // More opaque for Safari (95% instead of 85%)
    borderBottom: isScrolled
      ? "1px solid rgba(228, 87, 46, 0.2)"
      : "1px solid rgba(228, 87, 46, 0.1)",
    transition: "all var(--transition-standard)",
    paddingTop: "var(--space-sm)", // Reduced from --space-md (8px instead of 16px)
    paddingBottom: "var(--space-sm)", // Reduced from --space-md (8px instead of 16px)
    boxShadow: isScrolled 
      ? "var(--shadow-soft), 0 4px 20px rgba(228, 87, 46, 0.08)" 
      : "0 2px 8px rgba(0, 0, 0, 0.2)",
  };

  const navStyles: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    gap: "var(--space-md)", // Reduced from --space-lg (16px instead of 24px)
  };

  const logoStyles: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    gap: "var(--space-sm)", // Reduced gap (8px instead of 16px)
    textDecoration: "none",
    transition: "var(--transition-standard)",
    position: "relative",
    height: "40px", // Reduced from 48px
    marginRight: "auto", // Push navigation links to the right
  };

  const logoTextStyles: React.CSSProperties = {
    fontSize: "1.25rem", // 20px - Reduced for narrower header
    fontWeight: 700,
    color: "var(--color-text-primary)",
    letterSpacing: "-0.02em",
  };

  const isActive = (path: string) => pathname === path;

  const navLinksStyles: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    gap: "var(--space-lg)", // Reduced from --space-xl (24px instead of 32px)
    listStyle: "none",
    margin: 0,
    padding: 0,
  };

  const getNavLinkStyles = (path: string): React.CSSProperties => ({
    color: isActive(path)
      ? "var(--color-accent-primary)"
      : "var(--color-text-primary)",
    textDecoration: "none",
    fontSize: "var(--font-size-body)",
    fontWeight: isActive(path) ? 600 : 400,
    transition: "var(--transition-standard)",
    position: "relative",
    padding: "var(--space-xs) 0",
  });

  const navLinkHoverStyles = `
    .nav-link {
      display: inline-block;
    }
    .nav-link:hover {
      color: var(--color-accent-primary);
    }
    .nav-link::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      width: 0;
      height: 2px;
      background: var(--color-accent-primary);
      transition: width var(--transition-standard);
    }
    .nav-link:hover::after,
    .nav-link.active::after {
      width: 100%;
    }
    .nav-link.active {
      color: var(--color-accent-primary);
      font-weight: 600;
    }
    .logo-link:hover {
      color: var(--color-accent-primary);
      transform: scale(1.02);
    }
  `;

  // Mobile menu button styles
  const mobileMenuButtonStyles: React.CSSProperties = {
    display: "none",
    background: "transparent",
    border: "none",
    color: "var(--color-text-primary)",
    cursor: "pointer",
    padding: "var(--space-sm)",
    width: "32px",
    height: "32px",
    position: "relative",
    transition: "var(--transition-standard)",
    zIndex: 1001,
    marginLeft: "auto", // Keep mobile button on the right
  };

  // Mobile menu overlay styles
  const mobileMenuOverlayStyles: React.CSSProperties = {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "var(--gradient-atmospheric-warm)",
    backdropFilter: "blur(20px) saturate(180%)",
    zIndex: 999,
    opacity: isMobileMenuOpen ? 1 : 0,
    visibility: isMobileMenuOpen ? "visible" : "hidden",
    transition: "opacity 0.3s ease, visibility 0.3s ease",
    boxShadow: "inset 0 0 100px rgba(228, 87, 46, 0.1)",
  };

  // Mobile menu content styles
  const mobileMenuContentStyles: React.CSSProperties = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    height: "100%",
    gap: "var(--space-3xl)",
    padding: "var(--space-5xl) var(--space-lg)",
    transform: isMobileMenuOpen ? "translateY(0)" : "translateY(-20px)",
    transition: "transform 0.3s ease",
  };

  const mobileNavLinkStyles: React.CSSProperties = {
    fontSize: "var(--font-size-h2)",
    fontWeight: 600,
    color: "var(--color-text-primary)",
    textDecoration: "none",
    transition: "var(--transition-standard)",
    position: "relative",
    padding: "var(--space-sm) 0",
  };

  return (
    <>
      <style>{navLinkHoverStyles}</style>
      <header style={headerStyles} className={`site-header ${className} ${isScrolled ? 'scrolled' : ''}`}>
        <Container>
          <nav style={navStyles}>
            {/* Logo */}
            <Link href="/" className="logo-link" style={logoStyles}>
              <Image
                src="/logos/indiviual-logo.png"
                alt="Obvious AI"
                width={36}
                height={36}
                style={{
                  width: "36px",
                  height: "36px",
                  objectFit: "contain",
                }}
                priority
              />
              <span style={logoTextStyles}>OBVIOUS AI</span>
            </Link>

            {/* Desktop Navigation Links */}
            <ul style={navLinksStyles} className="desktop-nav">
              <li>
                <Link
                  href="/work"
                  className={`nav-link ${isActive("/work") ? "active" : ""}`}
                  style={getNavLinkStyles("/work")}
                >
                  Work
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className={`nav-link ${isActive("/contact") ? "active" : ""}`}
                  style={getNavLinkStyles("/contact")}
                >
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

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              style={mobileMenuButtonStyles}
              className={`mobile-menu-button ${isMobileMenuOpen ? "open" : ""}`}
              aria-label="Toggle menu"
              aria-expanded={isMobileMenuOpen}
            >
              <span className="hamburger-line"></span>
              <span className="hamburger-line"></span>
              <span className="hamburger-line"></span>
            </button>
          </nav>
        </Container>

        {/* Mobile Menu Overlay */}
        <div style={mobileMenuOverlayStyles} className="mobile-menu-overlay">
          <div style={mobileMenuContentStyles}>
            <Link
              href="/"
              style={{
                ...mobileNavLinkStyles,
                color: isActive("/") ? "var(--color-accent-primary)" : undefined,
              }}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/work"
              style={{
                ...mobileNavLinkStyles,
                color: isActive("/work") ? "var(--color-accent-primary)" : undefined,
              }}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Work
            </Link>
            <Link
              href="/contact"
              style={{
                ...mobileNavLinkStyles,
                color: isActive("/contact") ? "var(--color-accent-primary)" : undefined,
              }}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Contact
            </Link>
            <Link
              href="/contact"
              style={{ textDecoration: "none", marginTop: "var(--space-lg)" }}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <Button variant="primary" size="lg">
                Book Call
              </Button>
            </Link>
          </div>
        </div>
      </header>
      <style>{`
        @media (max-width: 768px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-menu-button {
            display: flex !important;
            flex-direction: column;
            justify-content: space-around;
            align-items: center;
          }
        }
        @media (min-width: 769px) {
          .mobile-menu-overlay {
            display: none !important;
          }
        }
        .hamburger-line {
          width: 24px;
          height: 2px;
          background: var(--color-text-primary);
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          transform-origin: center;
        }
        .mobile-menu-button:hover .hamburger-line {
          background: var(--color-accent-primary);
        }
        .mobile-menu-button.open .hamburger-line:nth-child(1) {
          transform: rotate(45deg) translate(6px, 6px);
        }
        .mobile-menu-button.open .hamburger-line:nth-child(2) {
          opacity: 0;
          transform: translateX(-10px);
        }
        .mobile-menu-button.open .hamburger-line:nth-child(3) {
          transform: rotate(-45deg) translate(6px, -6px);
        }
        .mobile-menu-overlay a {
          display: inline-block;
        }
        .mobile-menu-overlay a:hover {
          color: var(--color-accent-primary) !important;
          transform: translateX(8px);
        }
        .mobile-menu-overlay a::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 0;
          height: 2px;
          background: var(--color-accent-primary);
          transition: width 0.3s ease;
        }
        .mobile-menu-overlay a:hover::after {
          width: 100%;
        }
      `}</style>
    </>
  );
});

Header.displayName = "Header";

