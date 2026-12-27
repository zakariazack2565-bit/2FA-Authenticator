import {
  ArrowRight,
  Clock,
  CopyCheck,
  KeyRound,
  QrCode,
  ShieldCheck
} from "lucide-react";

const USAGE_STEPS = [
  {
    step: "01",
    title: "Obtain your Secret Key",
    icon: QrCode,
    accent: "text-crimson-400 border-crimson-500/35 bg-crimson-500/15",
    description:
      "When enabling two-factor authentication on a supported service, choose the authenticator app option to reveal your Base32 setup key or otpauth:// QR code."
  },
  {
    step: "02",
    title: "Input Your Key",
    icon: KeyRound,
    accent: "text-gold-400 border-gold-400/35 bg-gold-400/15",
    description:
      "Paste your Base32 secret key directly, click Paste Key, scan the QR code with your camera, or upload a saved QR image file."
  },
  {
    step: "03",
    title: "Retrieve Your TOTP",
    icon: CopyCheck,
    accent: "text-emerald-400 border-emerald-500/35 bg-emerald-500/15",
    description:
      "Your browser calculates the live verification code instantly. Click Copy Code and enter it on the service requesting 2FA verification before the timer resets."
  }
] as const;

const CONCEPTS = [
  {
    title: "What Two-Factor Authentication Means",
    body: "2FA adds a second verification factor alongside your password. Even if an attacker obtains your password through a breach or phishing, they still cannot sign in without the time-sensitive token."
  },
  {
    title: "How Shared Secret Keys Work",
    body: "During setup, the service shares a random Base32-encoded secret key with your authenticator. Both sides store that same secret—your browser uses it temporarily in memory to derive matching codes without communicating with the service."
  },
  {
    title: "How Time-Based OTP Generation Works",
    body: "Using RFC 6238, your browser divides the current Unix timestamp by the period (usually 30 seconds), runs HMAC (SHA1, SHA256, or SHA512) with the shared secret, and truncates the digest into a 6- or 8-digit number."
  },
  {
    title: "Why Codes Expire & Clock Accuracy Matters",
    body: "Short expiration windows limit the usefulness of intercepted codes. Because both sides independently calculate the token from the current time, even a small device clock drift can cause mismatches—keep automatic time sync enabled."
  }
] as const;

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="mx-auto w-full max-w-7xl scroll-mt-20 px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="mb-10 max-w-2xl">
        <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-400">
          Step-by-Step Guide
        </p>
        <h2
          id="how-it-works-heading"
          className="mt-2.5 text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl"
        >
          How 2FA Live Code Works
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
          Three straightforward steps to generate standards-compliant verification codes locally—plus a clear overview of the cryptography behind RFC 6238.
        </p>
      </div>

      {/* 3-Step Cards */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {USAGE_STEPS.map((item) => {
          const Icon = item.icon;
          return (
            <article
              key={item.step}
              className="glass-panel relative flex flex-col rounded-3xl p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-600/80"
            >
              <div className="mb-5 flex items-center justify-between">
                <div className={`flex h-11 w-11 items-center justify-center rounded-2xl border ${item.accent}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <span className="font-mono text-2xl font-extrabold text-slate-700">
                  {item.step}
                </span>
              </div>
              <h3 className="text-base font-bold text-white sm:text-lg">
                Step {Number(item.step)} — {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-400">{item.description}</p>
            </article>
          );
        })}
      </div>

      {/* Visual RFC 6238 Pipeline */}
      <div className="mt-6 rounded-3xl border border-slate-800/90 bg-[#070B13]/90 p-5 sm:p-6">
        <p className="mb-4 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
          RFC 6238 Local Computation Pipeline
        </p>
        <div className="flex flex-col items-stretch justify-between gap-3 md:flex-row md:items-center">
          <div className="flex-1 rounded-2xl border border-slate-800 bg-navy-900/80 p-3.5 text-center">
            <KeyRound className="mx-auto mb-1.5 h-4 w-4 text-crimson-400" />
            <p className="font-mono text-[11px] font-bold text-white">Base32 Secret</p>
            <p className="mt-0.5 text-[10px] text-slate-500">Shared setup key</p>
          </div>

          <ArrowRight className="mx-auto h-4 w-4 shrink-0 rotate-90 text-slate-600 md:rotate-0" />

          <div className="flex-1 rounded-2xl border border-slate-800 bg-navy-900/80 p-3.5 text-center">
            <Clock className="mx-auto mb-1.5 h-4 w-4 text-gold-400" />
            <p className="font-mono text-[11px] font-bold text-white">Unix Time ÷ Period</p>
            <p className="mt-0.5 text-[10px] text-slate-500">e.g. 30-second step</p>
          </div>

          <ArrowRight className="mx-auto h-4 w-4 shrink-0 rotate-90 text-slate-600 md:rotate-0" />

          <div className="flex-1 rounded-2xl border border-slate-800 bg-navy-900/80 p-3.5 text-center">
            <ShieldCheck className="mx-auto mb-1.5 h-4 w-4 text-sky-400" />
            <p className="font-mono text-[11px] font-bold text-white">HMAC Hash</p>
            <p className="mt-0.5 text-[10px] text-slate-500">SHA1 / SHA256 / SHA512</p>
          </div>

          <ArrowRight className="mx-auto h-4 w-4 shrink-0 rotate-90 text-slate-600 md:rotate-0" />

          <div className="flex-1 rounded-2xl border border-emerald-500/35 bg-emerald-500/10 p-3.5 text-center">
            <CopyCheck className="mx-auto mb-1.5 h-4 w-4 text-emerald-400" />
            <p className="font-mono text-[11px] font-bold text-emerald-200">Dynamic Truncation</p>
            <p className="mt-0.5 text-[10px] text-emerald-300/80">6- or 8-digit TOTP</p>
          </div>
        </div>
      </div>

      {/* Educational explainer grid */}
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        {CONCEPTS.map((item) => (
          <article
            key={item.title}
            className="rounded-2xl border border-slate-800/85 bg-navy-900/55 p-5"
          >
            <h3 className="text-sm font-bold text-white sm:text-base">{item.title}</h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-400 sm:text-[13px]">{item.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
