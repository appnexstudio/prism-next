export const PRICING_TIERS = [
  {
    name: "Starter",
    price: "$0",
    description: "For individual designers exploring AI workflows.",
    features: ["5 Design sessions/mo", "Basic Color Studio", "Community Docs", "Standard Export"],
    cta: "Start Free",
    popular: false,
  },
  {
    name: "Pro",
    price: "$29",
    description: "The complete intelligence suite for professionals.",
    features: [
      "Unlimited Chat sessions",
      "Full UX Persona Builder",
      "A11y Guard Pro",
      "Priority Gemini 2.5 Access",
      "Team Sharing",
    ],
    cta: "Upgrade to Pro",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "Built for massive product teams and agencies.",
    features: [
      "Custom Style Models",
      "SSO & Advanced MFA",
      "Dedicated Design API",
      "SLA Support",
      "On-premise Deployment",
    ],
    cta: "Contact Sales",
    popular: false,
  },
];
