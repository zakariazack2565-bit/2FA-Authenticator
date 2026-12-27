import { useEffect } from "react";
import { ExternalLink, X } from "lucide-react";
import { LEGAL_DOCUMENTS, SITE } from "../constants/site";
import type { LegalDocId } from "../types";

interface LegalModalProps {
  docId: LegalDocId | null;
  onClose: () => void;
}

export function LegalModal({ docId, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!docId) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [docId, onClose]);

  if (!docId) return null;

  const doc = LEGAL_DOCUMENTS[docId];

  return (
    <div
      role="presentation"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="legal-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="glass-panel flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-slate-700/80"
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-800/80 px-6 py-5">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-crimson-400">
              {SITE.fullBrand}
            </p>
            <h2 id="legal-modal-title" className="mt-1 text-xl font-bold text-white">
              {doc.title}
            </h2>
            <p className="mt-1 text-xs text-slate-400">{doc.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${doc.title}`}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-700/80 bg-navy-850 text-slate-300 transition-colors hover:border-crimson-400/70 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5 text-sm leading-relaxed text-slate-300">
          {doc.sections.map((section) => (
            <section key={section.heading}>
              <h3 className="mb-2 text-sm font-bold text-white">{section.heading}</h3>
              <div className="space-y-2.5 text-[13px] leading-relaxed text-slate-300">
                {section.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}

          {docId === "contact" && (
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={SITE.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-crimson-500/40 bg-crimson-500/15 px-4 py-2 text-xs font-semibold text-white transition-all hover:border-crimson-400 hover:bg-crimson-500/25"
              >
                Open Website
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={SITE.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-sky-500/40 bg-sky-500/15 px-4 py-2 text-xs font-semibold text-sky-200 transition-all hover:border-sky-400 hover:bg-sky-500/25"
              >
                Open Telegram
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          )}
        </div>

        <div className="flex items-center justify-end border-t border-slate-800/80 bg-navy-950/60 px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-700 bg-navy-800 px-5 py-2 text-xs font-semibold text-white transition-colors hover:border-crimson-400/70"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
