import {
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Globe,
  Laptop,
  Shield,
  Zap
} from "lucide-react";
import { COMPATIBILITY_CATEGORIES } from "../constants/site";

export function FeaturesSection() {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="mx-auto w-full max-w-7xl scroll-mt-20 px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="mb-10 max-w-2xl">
        <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-crimson-400">
          Capabilities &amp; Standards
        </p>
        <h2
          id="features-heading"
          className="mt-2.5 text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl"
        >
          Built as a serious security utility
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
          Focused engineering for instant, private, standards-compliant two-factor authentication in the browser.
        </p>
      </div>

      {/* Core pillars */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <article className="glass-panel rounded-3xl p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-600/80">
          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl border border-crimson-500/35 bg-crimson-500/15 text-crimson-400">
            <Cpu className="h-5 w-5" />
          </div>
          <h3 className="text-lg font-bold text-white">What is 2FA?</h3>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
            2FA Live Code is a browser-based authenticator that generates Time-Based One-Time
            Passwords (TOTP). It provides a convenient alternative to mobile authenticator apps by
            computing compatible verification codes directly inside your browser.
          </p>
        </article>

        <article className="glass-panel rounded-3xl p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/40">
          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl border border-emerald-500/35 bg-emerald-500/15 text-emerald-400">
            <Shield className="h-5 w-5" />
          </div>
          <h3 className="text-lg font-bold text-white">Zero-Knowledge Architecture</h3>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
            Security is paramount. All authentication calculations execute locally in your browser.
            We never upload, log, or track your secret keys—your authentication data stays strictly
            private on your own device.
          </p>
        </article>

        <article className="glass-panel rounded-3xl p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-gold-400/40">
          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl border border-gold-400/35 bg-gold-400/15 text-gold-400">
            <Zap className="h-5 w-5" />
          </div>
          <h3 className="text-lg font-bold text-white">Lightning Fast</h3>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
            Whether you paste a Base32 setup key, scan a live camera QR code, or upload a QR image,
            tokens calculate instantly with accurate countdown tracking and one-click clipboard copy.
          </p>
        </article>
      </div>

      {/* Why choose a browser-based authenticator */}
      <div className="glass-panel mt-6 rounded-3xl p-6 sm:p-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
              <Laptop className="h-4 w-4 text-crimson-400" />
              Practical Flexibility
            </div>
            <h3 className="mt-2.5 text-xl font-bold text-white sm:text-2xl">
              Why Choose a Browser-Based Authenticator?
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              A browser authenticator gives you immediate access to TOTP codes on desktop, laptop,
              or tablet workflows when your phone is out of reach, out of battery, or when you are
              testing multiple development accounts. Everything processes locally with no app store
              installation and no cloud sync required.
            </p>
            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {[
                "Works across desktop, laptop, tablet, and mobile browsers",
                "No account registration, cloud lock-in, or sync servers",
                "Supports multiple accounts inside a temporary session",
                "Fast copy-paste workflow right next to your login tab"
              ].map((benefit) => (
                <div key={benefit} className="flex items-start gap-2 text-xs text-slate-300">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Important backup disclaimer */}
          <div className="rounded-2xl border border-amber-500/35 bg-amber-500/8 p-5 lg:col-span-5">
            <div className="flex items-center gap-2 text-amber-300">
              <AlertTriangle className="h-5 w-5 shrink-0" />
              <h4 className="text-sm font-bold">Important Backup Notice</h4>
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-amber-100/85">
              This tool does <strong>not</strong> store your secret keys and must not be treated as
              a replacement for safely backing up your original setup keys or recovery codes. Always
              store backup secrets in an offline vault, encrypted password manager, or printed
              recovery sheet.
            </p>
          </div>
        </div>
      </div>

      {/* Universal Compatibility */}
      <div className="mt-10">
        <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-400">
              <Globe className="h-3.5 w-3.5" />
              RFC 6238 Compatible
            </div>
            <h3 className="mt-2 text-xl font-bold text-white sm:text-2xl">
              Universal Compatibility
            </h3>
            <p className="mt-1.5 max-w-2xl text-sm text-slate-400">
              Works with any platform that implements the open RFC 6238 Time-Based One-Time Password
              standard—no official affiliation or endorsement is implied.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {COMPATIBILITY_CATEGORIES.map((item) => (
            <div
              key={item.name}
              className="rounded-2xl border border-slate-800/90 bg-navy-900/65 p-4 transition-colors hover:border-slate-600/80 hover:bg-navy-850/80"
            >
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-crimson-400">
                {item.category}
              </span>
              <h4 className="mt-1.5 text-sm font-bold text-white">{item.name}</h4>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
