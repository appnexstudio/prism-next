import { LandingPage } from "@/components/pages/LandingPage";

const PAGE_DESCRIPTION =
  "Prism converts PRDs to specs, identifies accessibility gaps, and builds high-fidelity UI systems with senior-level design reasoning.";

export const metadata = {
  title: "Design Intelligence for Product Teams",
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Prism — Design Intelligence for Product Teams",
    description:
      "Start free. Color studio, UX logic, WCAG-aware guidance, and code-ready outputs powered by Gemini.",
    url: "/",
  },
  twitter: {
    title: "Prism — Design Intelligence for Product Teams",
    description: "Expert UI/UX guidance, palettes, specs, and production-ready Tailwind-ready outputs.",
  },
};

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Prism",
    applicationCategory: "DesignApplication",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    description: PAGE_DESCRIPTION,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <LandingPage />
    </>
  );
}
