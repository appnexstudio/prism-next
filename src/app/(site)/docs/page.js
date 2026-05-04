import { PlaceholderPage } from "@/components/pages/PlaceholderPage";

export const metadata = {
  title: "Documentation",
  description: "Prism documentation: APIs, integrations, and design-intelligence workflows.",
  alternates: { canonical: "/docs" },
};

export default function DocsPage() {
  return (
    <PlaceholderPage
      title="Documentation Hub"
      description="Technical docs are being migrated to a dedicated docs stack with versioning and search."
    />
  );
}
