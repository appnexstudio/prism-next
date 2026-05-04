import { PricingPage } from "@/components/pages/PricingPage";

export const metadata = {
  title: "Pricing",
  description: "Transparent Prism pricing for individuals, teams, and enterprise design organizations.",
  alternates: { canonical: "/pricing" },
  openGraph: {
    title: "Pricing | Prism",
    description: "Start free or scale with Pro and Enterprise tiers for UX intelligence workflows.",
    url: "/pricing",
  },
};

export default function PricingRoute() {
  return <PricingPage />;
}
