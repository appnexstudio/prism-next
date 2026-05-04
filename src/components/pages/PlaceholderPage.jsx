import Link from "next/link";

export function PlaceholderPage({ title, description }) {
  return (
    <section className="pt-36 pb-24 px-6 max-w-3xl mx-auto text-center">
      <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-6">{title}</h1>
      <p className="text-lg text-violet-300/70 leading-relaxed mb-8">{description}</p>
      <Link href="/" className="inline-flex items-center px-5 py-3 rounded-xl bg-white text-black font-bold hover:bg-violet-100 transition-all">
        Return to home
      </Link>
    </section>
  );
}
