import { useEffect, useState } from "react";
import {
  CheckCircle2,
  Database,
  EyeOff,
  HardDrive,
  Lock,
  RefreshCw,
  ServerOff,
  ShieldCheck,
  Wifi,
  WifiOff
} from "lucide-react";
import { formatStorageAudit } from "../lib/totp";

const GUARANTEES = [
  {
    icon: Lock,
    title: "Processed Locally",
    text: "All Base32 decoding, QR reading, and HMAC calculations execute inside your browser."
  },
  {
    icon: ServerOff,
    title: "No Server Uploads",
    text: "There is no backend API collecting secret keys, account labels, or generated tokens."
  },
  {
    icon: EyeOff,
    title: "No Registration or Tracking",
    text: "No sign-up walls, no analytics scripts, no third-party fonts, and no tracking pixels."
  },
  {
    icon: Database,
    title: "No Database",
    text: "The application deploys purely as a static site with zero persistent server-side data."
  },
  {
    icon: HardDrive,
    title: "No Browser Storage",
    text: "Secrets are never written to localStorage, sessionStorage, IndexedDB, or cookies."
  },
  {
    icon: RefreshCw,
    title: "Ephemeral by Design",
    text: "Refreshing or closing the tab clears all session accounts from application memory."
  }
] as const;

export function PrivacySection() {
  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator !== "undefined" ? navigator.onLine : true
  );
  const [audit, setAudit] = useState(() => formatStorageAudit());

  useEffect(() => {
    const updateStatus = () => setIsOnline(navigator.onLine);
    window.addEventListener("online", updateStatus);
    window.addEventListener("offline", updateStatus);
    const id = window.setInterval(() => setAudit(formatStorageAudit()), 3000);
    return () => {
      window.removeEventListener("online", updateStatus);
      window.removeEventListener("offline", updateStatus);
      window.clearInterval(id);
    };
  }, []);

  const allZero =
    audit.localStorageKeys === 0 &&
    audit.sessionStorageKeys === 0 &&
    audit.cookieCount === 0;

  return (
    <section
      id="privacy"
      aria-labelledby="privacy-heading"
      className="mx-auto w-full max-w-7xl scroll-mt-20 px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="glass-panel relative overflow-hidden rounded-[2rem] border border-emerald-500/20 p-6 sm:p-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 top-0 h-64 w-64 rounded-full bg-emerald-500/10 blur-[90px]"
        />

        <div className="relative z-10 mb-8 max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-300">
            <ShieldCheck className="h-3.5 w-3.5" />
            Privacy &amp; Security Architecture
          </div>
          <h2
            id="privacy-heading"
            className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl"
          >
            Engineered to forget your secrets
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            We designed 2FA Live Code so you do not have to trust a server with your keys. Enforced
            by strict Content Security Policy headers (<code className="rounded bg-navy-800 px-1.5 py-0.5 font-mono text-xs text-emerald-300">connect-src &apos;self&apos;</code>) and pure in-memory React state.
          </p>
        </div>

        {/* 6 Core Guarantees */}
        <div className="relative z-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {GUARANTEES.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="rounded-2xl border border-slate-800/90 bg-[#080C15]/85 p-5"
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/12 text-emerald-400">
                  <Icon className="h-4 w-4" />
                </div>
                <h3 className="text-sm font-bold text-white">{item.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{item.text}</p>
              </article>
            );
          })}
        </div>

        {/* Offline Verification + Live Storage Self-Check */}
        <div className="relative z-10 mt-6 grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="rounded-2xl border border-slate-800/90 bg-[#070B13]/90 p-5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="flex items-center gap-2 text-sm font-bold text-white">
                {isOnline ? (
                  <Wifi className="h-4 w-4 text-emerald-400" />
                ) : (
                  <WifiOff className="h-4 w-4 text-gold-400" />
                )}
                Offline Verification Ready
              </h3>
              <span
                className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] ${
                  isOnline
                    ? "border-emerald-500/40 bg-emerald-500/12 text-emerald-300"
                    : "border-gold-400/45 bg-gold-400/15 text-gold-300"
                }`}
              >
                {isOnline ? "Browser Online" : "Offline Mode Active"}
              </span>
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-slate-400 sm:text-[13px]">
              After the website and its bundled assets have loaded, TOTP generation continues to
              work without an internet connection—provided your device clock is accurate. You can
              verify this anytime by disconnecting your network and testing a secret key locally.
            </p>
            <p className="mt-3 text-[11px] leading-relaxed text-slate-500">
              Note: We do not claim third-party security certifications or completed external audits.
              No JavaScript app can guarantee forensic erasure from OS memory, garbage collection,
              or clipboard history—always use a trusted device.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800/90 bg-[#070B13]/90 p-5 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-white">Live Storage Inspection</h3>
              <button
                type="button"
                onClick={() => setAudit(formatStorageAudit())}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-700/80 bg-navy-850 px-2 py-1 font-mono text-[10px] text-slate-300 transition-colors hover:border-emerald-400/60 hover:text-emerald-300"
              >
                <RefreshCw className="h-3 w-3" />
                Recheck
              </button>
            </div>
            <div className="mt-3 space-y-2 font-mono text-xs">
              <div className="flex items-center justify-between rounded-lg border border-slate-800/80 bg-navy-900/70 px-3 py-2">
                <span className="text-slate-400">localStorage keys</span>
                <span className={audit.localStorageKeys === 0 ? "text-emerald-400" : "text-amber-300"}>
                  {audit.localStorageKeys}
                </span>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-slate-800/80 bg-navy-900/70 px-3 py-2">
                <span className="text-slate-400">sessionStorage keys</span>
                <span className={audit.sessionStorageKeys === 0 ? "text-emerald-400" : "text-amber-300"}>
                  {audit.sessionStorageKeys}
                </span>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-slate-800/80 bg-navy-900/70 px-3 py-2">
                <span className="text-slate-400">document.cookie entries</span>
                <span className={audit.cookieCount === 0 ? "text-emerald-400" : "text-amber-300"}>
                  {audit.cookieCount}
                </span>
              </div>
            </div>
            <p className="mt-2.5 flex items-center gap-1.5 text-[11px] text-emerald-300/90">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
              {allZero
                ? "Verified zero persistent storage entries written by this page."
                : "External/browser storage entries detected on this origin."}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
