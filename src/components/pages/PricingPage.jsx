import Link from "next/link";
import { Check } from "lucide-react";
import { SectionHeader } from "@/components/marketing/SectionHeader";
import { PRICING_TIERS } from "@/lib/constants/pricing";

export function PricingPage() {
  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <SectionHeader
        badge="Pricing"
        title="Scale with Intelligence"
        subtitle="Transparent pricing for teams of every size. Start for free, upgrade as you grow."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {PRICING_TIERS.map((tier) => (
          <article
            key={tier.name}
            className={`relative p-8 rounded-[2rem] border transition-all flex flex-col ${
              tier.popular ? "bg-violet-600/10 border-violet-500 shadow-2xl shadow-violet-500/10" : "bg-white/5 border-white/10"
            }`}
          >
            {tier.popular && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-violet-500 text-white text-[10px] font-bold uppercase tracking-widest rounded-full">
                Most Popular
              </div>
            )}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-white mb-2">{tier.name}</h3>
              <p className="text-sm text-violet-400/60">{tier.description}</p>
            </div>
            <div className="mb-8">
              <span className="text-5xl font-extrabold text-white">{tier.price}</span>
              {tier.price !== "Custom" && <span className="text-violet-400 ml-2">/mo</span>}
            </div>
            <div className="flex-1 space-y-4 mb-10">
              {tier.features.map((feature) => (
                <div key={feature} className="flex items-start gap-3 text-sm text-violet-200/70">
                  <Check className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" /> {feature}
                </div>
              ))}
            </div>
            <Link
              href="/login"
              className={`text-center w-full py-4 rounded-2xl font-bold transition-all ${
                tier.popular ? "bg-violet-500 hover:bg-violet-400 text-white" : "bg-white/10 hover:bg-white/20 text-white"
              }`}
            >
              {tier.cta}
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
