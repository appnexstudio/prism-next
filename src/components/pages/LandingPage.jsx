import Link from "next/link";
import { ArrowRight, Code, Cpu, Palette } from "lucide-react";

const FEATURES = [
  { icon: Palette, title: "Color Studio", desc: "WCAG-compliant palettes with semantic grounding.", color: "text-violet-400" },
  { icon: Cpu, title: "AI Logic", desc: "Reason through complex user flows and edge cases.", color: "text-emerald-400" },
  { icon: Code, title: "Code Export", desc: "Production-ready Tailwind and React Native tokens.", color: "text-pink-400" },
];

export function LandingPage() {
  return (
    <div className="animate-in fade-in duration-700">
      <section className="relative pt-32 pb-20 px-6 text-center overflow-hidden">
        <div className="max-w-4xl mx-auto relative z-10">
          <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter mb-8 leading-[0.9] text-white">
            Design at the speed <br />
            <span className="bg-gradient-to-r from-violet-400 via-emerald-300 to-pink-400 bg-clip-text text-transparent">
              of intelligence.
            </span>
          </h1>
          <p className="text-xl text-violet-200/60 max-w-2xl mx-auto mb-10 leading-relaxed">
            Prism converts PRDs to specs, identifies accessibility gaps, and builds high-fidelity UI systems.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/chat"
              className="px-8 py-4 bg-white text-black font-bold rounded-xl hover:bg-violet-100 transition-all flex items-center gap-2 group shadow-xl shadow-white/5"
            >
              Start Designing Free <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/pricing"
              className="px-8 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-xl hover:bg-white/10 transition-all"
            >
              View Pricing
            </Link>
          </div>
        </div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[150%] h-[1000px] bg-gradient-to-b from-violet-600/10 via-transparent to-transparent blur-3xl -z-10" />
      </section>

      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FEATURES.map((feature) => (
            <article
              key={feature.title}
              className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-violet-500/30 transition-all"
            >
              <feature.icon className={`w-10 h-10 mb-6 ${feature.color}`} />
              <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
              <p className="text-sm text-violet-300/50 leading-relaxed">{feature.desc}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
