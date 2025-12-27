import type { Metadata } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "./globals.css";
import { Header } from "@/components/sections";
import { Footer } from "@/components/sections";

/**
 * Inter font - self-hosted via @fontsource/inter
 * No Google Fonts, fonts are bundled with the application
 */

export const metadata: Metadata = {
  title: "Obvious AI",
  description: "AI-powered video creation for brands",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
