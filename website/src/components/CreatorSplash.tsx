import { useCallback, useEffect, useState } from "react";
import { Globe, Lock, ShieldCheck, X } from "lucide-react";
import { SITE } from "../constants/site";
import { BrandLogo } from "./icons/BrandLogo";
import { KingCrownIcon } from "./icons/KingCrownIcon";
import { TelegramIcon } from "./icons/SocialIcons";

interface CreatorSplashProps {
  onDismiss: () => void;
}

const AUTO_DISMISS_MS = 4500;

export function CreatorSplash({ onDismiss }: CreatorSplashProps) {
  const [exiting, setExiting] = useState(false);

  const handleDismiss = useCallback(() => {
    setExiting((already) => {
      if (already) return true;
      window.setTimeout(onDismiss, 250);
      return true;
    });
  }, [onDismiss]);

  useEffect(() => {
    const autoTimer = window.setTimeout(handleDismiss, AUTO_DISMISS_MS);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        handleDismiss();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(autoTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [handleDismiss]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="2FA Live Code creator introduction"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#060910] px-5 py-8 text-center ${
        exiting ? "animate-splash-exit pointer-events-none" : "animate-splash-enter"
      }`}
    >
      {/* Layered cyber background */}
      <div aria-hidden="true" className="cyber-grid pointer-events-none absolute inset-0 opacity-60" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_62%_50%_at_50%_40%,rgba(244,63,94,0.16),rgba(13,19,32,0.7)_52%,#060910_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-400/10 blur-[100px]"
      />

      {/* ALWAYS-VISIBLE GLOWING DISMISS BUTTON (Top-Right Corner) */}
      <button
        type="button"
        onClick={handleDismiss}
        aria-label="Dismiss creator screen"
        className="group fixed right-4 top-4 z-[60] inline-flex min-h-[44px] items-center gap-2 rounded-full border border-crimson-400/90 bg-crimson-600/25 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-[0_0_24px_rgba(244,63,94,0.55),inset_0_1px_0_rgba(255,255,255,0.22)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-crimson-300 hover:bg-crimson-500/45 hover:shadow-[0_0_34px_rgba(244,63,94,0.85)] active:translate-y-0 active:scale-95 sm:right-6 sm:top-6 sm:px-5"
      >
        <span>Dismiss</span>
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-crimson-500/40 transition-transform duration-200 group-hover:rotate-90 group-hover:bg-crimson-400/60">
          <X className="h-3.5 w-3.5 text-white" strokeWidth={2.6} />
        </span>
      </button>

      {/* Main splash card */}
      <div className="glass-panel-crimson relative z-10 flex w-full max-w-md flex-col items-center overflow-hidden rounded-3xl px-7 py-10 sm:px-10 sm:py-12">
        {/* Top sheen line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-crimson-400/80 to-transparent"
        />

        {/* Brand Emblem */}
        <BrandLogo size="lg" />

        {/* Main Branding */}
        <h1 className="mt-5 font-sans text-2xl font-extrabold tracking-[0.16em] text-white sm:text-3xl">
          {SITE.brandMain}{" "}
          <span className="bg-gradient-to-r from-crimson-400 to-rose-200 bg-clip-text text-transparent">
            {SITE.brandSub}
          </span>
        </h1>
        <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-emerald-400">
          <ShieldCheck className="h-3.5 w-3.5" />
          Zero-Knowledge Browser Authenticator
        </p>

        {/* Subtle glowing divider */}
        <div
          aria-hidden="true"
          className="my-7 h-px w-full bg-gradient-to-r from-transparent via-slate-600/70 to-transparent"
        />

        {/* Royal King Crown Icon */}
        <KingCrownIcon className="h-16 w-20 sm:h-18 sm:w-24" animated />

        {/* Creator Attribution */}
        <div className="mt-4 space-y-1">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-400">
            Crafted &amp; Engineered
          </p>
          <p className="text-lg font-semibold text-slate-100 sm:text-xl">
            This tool was made by{" "}
            <span className="bg-gradient-to-r from-gold-300 via-gold-400 to-crimson-400 bg-clip-text font-extrabold tracking-wide text-transparent">
              {SITE.creatorName}
            </span>
          </p>
        </div>

        {/* Social Icon Buttons (Website + Telegram) */}
        <div className="mt-7 flex items-center justify-center gap-4">
          <a
            href={SITE.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit TheZack's Portfolio Website"
            title="Visit TheZack's Website"
            className="group relative flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-700/80 bg-navy-850/90 text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-crimson-400/80 hover:bg-crimson-500/15 hover:text-white hover:shadow-[0_0_24px_-2px_rgba(244,63,94,0.65)] active:translate-y-0 active:scale-95"
          >
            <Globe className="h-5 w-5 transition-transform duration-200 group-hover:scale-110" />
            <span className="sr-only">TheZack Website</span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-slate-700/80 bg-navy-950/95 px-2 py-0.5 text-[10px] font-medium text-slate-300 opacity-0 transition-opacity duration-150 group-hover:opacity-100"
            >
              Website
            </span>
          </a>

          <a
            href={SITE.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contact TheZack on Telegram"
            title="Message TheZack on Telegram"
            className="group relative flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-700/80 bg-navy-850/90 text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-400/80 hover:bg-sky-500/15 hover:text-sky-300 hover:shadow-[0_0_24px_-2px_rgba(56,189,248,0.6)] active:translate-y-0 active:scale-95"
          >
            <TelegramIcon className="h-5 w-5 transition-transform duration-200 group-hover:scale-110" />
            <span className="sr-only">TheZack Telegram</span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-slate-700/80 bg-navy-950/95 px-2 py-0.5 text-[10px] font-medium text-slate-300 opacity-0 transition-opacity duration-150 group-hover:opacity-100"
            >
              Telegram
            </span>
          </a>
        </div>

        {/* Status line */}
        <div className="mt-10 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-emerald-400">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <Lock className="h-3 w-3 opacity-80" />
          <span>Local Memory Session Ready</span>
        </div>

        {/* Auto-dismiss progress track */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[3px] overflow-hidden bg-navy-800/80"
        >
          <div
            className="h-full w-full origin-left bg-gradient-to-r from-emerald-500 via-gold-400 to-crimson-500"
            style={{
              animation: `progress-shrink ${AUTO_DISMISS_MS}ms linear forwards`
            }}
          />
        </div>
      </div>
    </div>
  );
}
