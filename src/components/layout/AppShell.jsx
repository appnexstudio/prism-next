"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe, Menu, Sparkles, Workflow, X } from "lucide-react";
import { PrismLogo } from "@/components/brand/PrismLogo";

const NAV_ITEMS = [
  { label: "Features", href: "/" },
  { label: "Pricing", href: "/pricing" },
  { label: "Docs", href: "/docs" },
  { label: "About", href: "/about" },
];

const FOOTER_GROUPS = {
  Product: ["Color Studio", "A11y Checker", "Type Pairings", "Export"],
  Company: ["About", "Blog", "Careers", "Status"],
  Legal: ["Privacy", "Terms", "Security", "Cookie Policy"],
};

const MOBILE_LINKS = [
  { href: "/pricing", label: "Pricing" },
  { href: "/docs", label: "Docs" },
  { href: "/about", label: "About" },
  { href: "/login", label: "Login" },
];

function navClass(active) {
  return `text-sm font-medium transition-colors ${active ? "text-white" : "text-violet-400/60 hover:text-white"}`;
}

export function AppShell({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const hideFooter = pathname === "/chat";

  const ctaText = useMemo(() => (pathname === "/chat" ? "Dashboard" : "Start free"), [pathname]);
  const closeMenu = () => setMenuOpen(false);

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0F] text-[#C9C0E0] font-sans selection:bg-violet-500/30">
      <nav className="fixed top-0 left-0 right-0 z-[100] border-b border-white/5 bg-[#0A0A0F]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-10">
            <Link
              href="/"
              onClick={closeMenu}
              className="flex items-center gap-3 group transition-transform hover:scale-105 active:scale-95"
            >
              <PrismLogo />
              <span className="text-xl font-bold tracking-tight text-white">Prism</span>
            </Link>
            <div className="hidden md:flex items-center gap-8">
              {NAV_ITEMS.map((item) => (
                <Link key={item.label} href={item.href} className={navClass(isActive(item.href))}>
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Link href="/login" className="hidden sm:block text-sm font-bold text-violet-400 hover:text-white px-4 transition-colors">
              Log In
            </Link>
            <Link
              href="/chat"
              className="px-5 py-2.5 bg-white text-black text-sm font-bold rounded-xl hover:bg-violet-100 transition-all shadow-xl shadow-white/5"
            >
              {ctaText}
            </Link>
            <button
              type="button"
              className="md:hidden text-white"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label="Toggle mobile menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </nav>

      {menuOpen && (
        <div className="fixed inset-0 z-[90] bg-[#0A0A0F] pt-24 px-6 md:hidden animate-in slide-in-from-top duration-300">
          <div className="space-y-6">
            {MOBILE_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="block w-full text-left text-2xl font-bold text-white py-4 border-b border-white/5 uppercase tracking-tighter"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/chat"
              onClick={closeMenu}
              className="block text-center w-full py-4 bg-violet-600 text-white font-bold rounded-2xl text-lg mt-8"
            >
              Open Studio
            </Link>
          </div>
        </div>
      )}

      <main className="min-h-screen">{children}</main>

      {!hideFooter && (
        <footer className="py-20 px-6 border-t border-white/5">
          <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <PrismLogo size={24} />
                <span className="font-bold text-white">Prism</span>
              </div>
              <p className="text-xs text-violet-400/40 leading-relaxed mb-6">
                Built for teams that care about precision. Design intelligence for the next generation of software.
              </p>
              <div className="flex items-center gap-4">
                <Sparkles className="w-4 h-4 text-violet-500/40 hover:text-white cursor-pointer" aria-hidden />
                <Workflow className="w-4 h-4 text-violet-500/40 hover:text-white cursor-pointer" aria-hidden />
                <Globe className="w-4 h-4 text-violet-500/40 hover:text-white cursor-pointer" aria-hidden />
              </div>
            </div>
            {Object.entries(FOOTER_GROUPS).map(([group, links]) => (
              <div key={group}>
                <h4 className="text-[10px] font-mono font-bold text-violet-500 uppercase tracking-widest mb-6">{group}</h4>
                <div className="space-y-3">
                  {links.map((item) => (
                    <div key={item} className="text-sm text-violet-400/40 hover:text-white cursor-pointer">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </footer>
      )}
    </div>
  );
}
