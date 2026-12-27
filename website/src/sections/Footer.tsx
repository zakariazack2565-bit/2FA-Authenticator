import { Globe } from "lucide-react";
import { BrandLogo } from "../components/icons/BrandLogo";
import { TelegramIcon } from "../components/icons/SocialIcons";
import { SITE } from "../constants/site";
import type { LegalDocId } from "../types";

interface FooterProps {
  onOpenLegal: (docId: LegalDocId) => void;
}

const FOOTER_LINKS: { id: LegalDocId; label: string }[] = [
  { id: "about", label: "About Us" },
  { id: "contact", label: "Contact Us" },
  { id: "privacy", label: "Privacy Policy" },
  { id: "disclaimer", label: "Disclaimer" },
  { id: "terms", label: "Terms & Conditions" }
];

export function Footer({ onOpenLegal }: FooterProps) {
  return (
    <footer className="mt-12 border-t border-slate-800/80 bg-[#060910]/95">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          {/* Brand & Creator */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <BrandLogo size="sm" />
              <span className="text-sm font-extrabold tracking-[0.16em] text-white">
                {SITE.brandMain} <span className="text-crimson-400">{SITE.brandSub}</span>
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Made with care by{" "}
              <span className="font-semibold text-slate-200">{SITE.creatorName}</span>.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={SITE.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit TheZack's Portfolio Website"
                title="TheZack Website"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-700/80 bg-navy-850 text-slate-300 transition-all hover:-translate-y-0.5 hover:border-crimson-400/70 hover:bg-crimson-500/15 hover:text-white hover:shadow-[0_0_18px_-4px_rgba(244,63,94,0.6)]"
              >
                <Globe className="h-4 w-4" />
              </a>
              <a
                href={SITE.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contact TheZack on Telegram"
                title="TheZack Telegram"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-700/80 bg-navy-850 text-slate-300 transition-all hover:-translate-y-0.5 hover:border-sky-400/70 hover:bg-sky-500/15 hover:text-sky-300 hover:shadow-[0_0_18px_-4px_rgba(56,189,248,0.6)]"
              >
                <TelegramIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Functional Legal Links */}
          <nav
            aria-label="Footer links"
            className="flex flex-wrap items-center gap-x-5 gap-y-2.5"
          >
            {FOOTER_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => onOpenLegal(link.id)}
                className="text-xs font-medium text-slate-400 transition-colors hover:text-white"
              >
                {link.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-slate-800/75 pt-6 text-[11px] text-slate-500 sm:flex-row sm:items-center">
          <p>© {SITE.copyrightYear} 2FA Live Code. All rights reserved.</p>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500">
            Client-Side RFC 6238 · Memory-Only Session
          </p>
        </div>
      </div>
    </footer>
  );
}
