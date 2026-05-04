import { DM_Sans, Space_Mono } from "next/font/google";
import "./globals.css";
import { SpeedInsights } from "@vercel/speed-insights/next";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Prism | Senior UI/UX Design Intelligence",
    template: "%s | Prism",
  },
  description:
    "Prism converts PRDs to specs, finds accessibility gaps, and ships high-fidelity UI systems with AI-guided design intelligence for product teams.",
  applicationName: "Prism",
  keywords: ["UI UX", "design system", "accessibility", "AI design", "Prism", "product design"],
  authors: [{ name: "Prism" }],
  creator: "Prism",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Prism",
    title: "Prism | Senior UI/UX Design Intelligence",
    description:
      "Design at the speed of intelligence. AI-guided UI/UX workflows, palettes, specs, and production-ready outputs.",
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: "Prism | Senior UI/UX Design Intelligence",
    description:
      "Design at the speed of intelligence. AI-guided UI/UX workflows for professional product teams.",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${dmSans.variable} ${spaceMono.variable} min-h-full antialiased`}
      >
        {children}

        {/* 👇 هنا بالظبط */}
        <SpeedInsights />
      </body>
    </html>
  );
}
