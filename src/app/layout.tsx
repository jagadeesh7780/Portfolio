import type { Metadata } from "next";
import { Syne, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { PROFILE } from "@/data/profile";

const syne = Syne({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://jagadeesh-portfolio.vercel.app"
  ),
  title: `${PROFILE.name} — ${PROFILE.designation}`,
  description: `${PROFILE.tagline} ${PROFILE.education}. Explore Venture AI, BIS AI, VintageDreams, and ask my AI assistant.`,
  keywords: [
    "Koduru Jagadeesh Babu",
    "Full Stack AI Developer",
    "Agentic AI",
    "RAG",
    "LangGraph",
    "FastAPI",
    "Next.js",
    "PyTorch",
    "Portfolio",
  ],
  authors: [{ name: PROFILE.name, url: PROFILE.github }],
  openGraph: {
    type: "website",
    title: `${PROFILE.name} — ${PROFILE.designation}`,
    description: PROFILE.tagline,
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: `${PROFILE.name} — ${PROFILE.designation}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — ${PROFILE.designation}`,
    description: PROFILE.tagline,
    images: ["/og-image.svg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full bg-[#050811] text-slate-100 antialiased selection:bg-cyan-400/25 selection:text-white">
        {children}
      </body>
    </html>
  );
}
