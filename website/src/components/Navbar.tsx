import { useEffect, useState } from "react";
import { Menu, ShieldCheck, X } from "lucide-react";
import { NAV_LINKS, SITE } from "../constants/site";
import { BrandLogo } from "./icons/BrandLogo";

interface NavbarProps {
  accountCount: number;
  onReplaySplash: () => void;
}

export function Navbar({ accountCount, onReplaySplash }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMenuOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        scrolled
          ? "border-b border-slate-800/90 bg-[#080B12]/90 shadow-[0_8px_32px_rgba(0,0,0,0.45)] backdrop-blur-xl"
          : "border-b border-slate-800/50 bg-[#080B12]/70 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#authenticator"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("authenticator");
          }}
          className="group flex shrink-0 items-center gap-3 rounded-lg whitespace-nowrap focus-visible:outline-offset-4"
          aria-label="2FA Live Code home"
        >
          <BrandLogo size="sm" className="transition-transform duration-200 group-hover:scale-105" />
          <div className="flex flex-col leading-none">
            <span className="text-sm font-extrabold tracking-[0.14em] text-white">
              {SITE.brandMain} <span className="text-crimson-400">{SITE.brandSub}</span>
            </span>
            <span className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.18em] text-slate-400">
              by {SITE.creatorName}
            </span>
          </div>
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className="inline-flex shrink-0 items-center whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold tracking-wide text-slate-300 transition-colors duration-150 hover:bg-navy-800/70 hover:text-white active:scale-[0.98]"
            >
              <span>{item.label}</span>
              {item.id === "authenticator" && accountCount > 0 && (
                <span className="ml-1.5 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-crimson-500/20 px-1 font-mono text-[10px] font-bold text-crimson-300">
                  {accountCount}
                </span>
              )}
            </button>
          ))}
        </nav>

        {/* Right status & actions */}
        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          <div
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-emerald-300"
            title="All TOTP calculations run locally in memory"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>
            <ShieldCheck className="h-3.5 w-3.5" />
            Local Only
          </div>
          <button
            type="button"
            onClick={onReplaySplash}
            className="shrink-0 whitespace-nowrap rounded-lg border border-slate-700/80 bg-navy-850/80 px-2.5 py-1.5 text-[11px] font-medium text-slate-300 transition-all hover:border-gold-400/50 hover:text-gold-300"
            title="Show creator badge"
          >
            Credits
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700/80 bg-navy-850/80 text-slate-200 transition-colors hover:border-crimson-500/60 hover:text-white lg:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-slate-800/80 bg-[#0A0E17]/98 px-4 pb-5 pt-3 shadow-2xl lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-sm font-semibold text-slate-200 transition-colors hover:bg-navy-800/80 hover:text-white"
              >
                <span>{item.label}</span>
                {item.id === "authenticator" && accountCount > 0 && (
                  <span className="rounded-full bg-crimson-500/20 px-2 py-0.5 font-mono text-xs text-crimson-300">
                    {accountCount}
                  </span>
                )}
              </button>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-slate-800/80 pt-3">
            <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Local Memory Only
            </span>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onReplaySplash();
              }}
              className="rounded-lg border border-slate-700/80 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:border-gold-400/60 hover:text-gold-300"
            >
              Creator Credits
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
