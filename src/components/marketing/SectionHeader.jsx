export function SectionHeader({ badge, title, subtitle, centered = true }) {
  return (
    <div className={`mb-16 ${centered ? "text-center" : "text-left"}`}>
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-[10px] font-mono tracking-widest uppercase mb-4">
        {badge}
      </div>
      <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6 tracking-tight">{title}</h2>
      <p className="text-violet-300/60 text-lg max-w-2xl mx-auto leading-relaxed">{subtitle}</p>
    </div>
  );
}
