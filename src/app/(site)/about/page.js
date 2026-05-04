import { PlaceholderPage } from "@/components/pages/PlaceholderPage";

export const metadata = {
  title: "About",
  description: "Learn about Prism, the platform for scalable UI intelligence and accessibility-aware workflows.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <PlaceholderPage
      title="About Prism"
      description="We are building a design intelligence platform for teams shipping production-grade interfaces at scale."
    />
  );
}
