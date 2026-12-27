import { ArrowUp, Cpu, Lock, ShieldCheck, Zap } from "lucide-react";

export function LandingHero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      aria-labelledby="landing-hero-heading"
      className="relative mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="glass-panel relative overflow-hidden rounded-[2rem] border border-slate-800/90 px-6 py-12 sm:px-10 sm:py-16 lg:px-14">
        <div
          aria-hidden="true"
          className="cyber-grid pointer-events-none absolute inset-0 opacity-45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-crimson-500/12 blur-[100px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-emerald-500/10 blur-[90px]"
        />

        <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              No Sign-Ups · No Tracking · Instant Authentication
            </div>

            <h2
              id="landing-hero-heading"
              className="mt-5 text-3xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              Generate 2FA Tokens{" "}
              <span className="bg-gradient-to-r from-crimson-400 via-rose-300 to-gold-300 bg-clip-text text-transparent">
                Instantly
              </span>
            </h2>

            <p className="mt-4 text-lg font-medium text-slate-200 sm:text-xl">
              Your fast, free, and secure alternative to mobile authenticator apps.
            </p>

            <div className="mt-5 max-w-2xl space-y-3 text-sm leading-relaxed text-slate-400 sm:text-[15px]">
              <p>
                Protect your online accounts easily without reaching for your phone. Whether you lost
                your device or simply prefer a desktop workflow, our online two-factor
                authentication tool creates your six-digit login codes in real time.
              </p>
              <p>
                Everything is processed directly inside your browser. Your secret keys are never
                sent to our servers. No sign-ups. No tracking. Just instant authentication.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollTo("authenticator")}
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-gradient-to-r from-crimson-600 to-crimson-500 px-5 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-[0_10px_28px_-8px_rgba(244,63,94,0.65)] transition-all hover:-translate-y-0.5 hover:from-crimson-500 hover:to-rose-400 active:translate-y-0"
              >
                <ArrowUp className="h-4 w-4" />
                Open Authenticator
              </button>
              <button
                type="button"
                onClick={() => scrollTo("privacy")}
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-slate-700/90 bg-navy-850/90 px-5 text-xs font-bold uppercase tracking-[0.14em] text-slate-200 transition-colors hover:border-emerald-400/60 hover:text-emerald-200"
              >
                Inspect Privacy Model
              </button>
            </div>
          </div>

          {/* Technical summary cards */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:col-span-4 lg:grid-cols-1">
            <div className="rounded-2xl border border-slate-800/90 bg-[#080C15]/85 p-4">
              <div className="flex items-center gap-2.5 text-emerald-400">
                <Lock className="h-4 w-4" />
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em]">
                  Client-Side Only
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                HMAC computation happens locally inside JavaScript memory—zero network transmission.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800/90 bg-[#080C15]/85 p-4">
              <div className="flex items-center gap-2.5 text-crimson-400">
                <Zap className="h-4 w-4" />
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em]">
                  Sub-Millisecond Math
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                Tokens update automatically on every RFC 6238 interval boundary with live countdown sync.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800/90 bg-[#080C15]/85 p-4">
              <div className="flex items-center gap-2.5 text-gold-400">
                <Cpu className="h-4 w-4" />
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em]">
                  Open TOTP Standard
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                Supports SHA1, SHA256, SHA512, 6 or 8 digits, custom periods, and otpauth:// QR codes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
