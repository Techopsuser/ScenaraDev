import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Providers } from "@/components/providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SCANARA — The World's Scenario Intelligence Platform",
  description:
    "SCANARA is the world's premier Scenario Intelligence Platform. Simulate reality, discover possibilities, and transform assumptions into strategic insights. Create, share, analyze, and export real-world technology scenarios.",
  keywords: [
    "SCANARA", "Scenario Intelligence", "Technology Scenarios", "DevOps", "Cloud Architecture",
    "Incident Management", "AI Scenarios", "Knowledge Graph", "Cybersecurity",
    "Site Reliability", "Postmortem", "Innovation", "Feasibility Analysis",
  ],
  authors: [{ name: "SCANARA" }],
  icons: {
    icon: "/scanara-logo.png",
    apple: "/scanara-logo.png",
  },
  openGraph: {
    title: "SCANARA — The World's Scenario Intelligence Platform",
    description: "Simulate reality. Discover possibilities. The global destination for technology scenario intelligence.",
    siteName: "SCANARA",
    type: "website",
    images: ["/scanara-logo.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "SCANARA",
    description: "The world's Scenario Intelligence Platform — predict, analyze, execute.",
    images: ["/scanara-logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <Providers>{children}</Providers>
        <Toaster />
      </body>
    </html>
  );
}
