import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { FAQ_ITEMS } from "../constants/site";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="mx-auto w-full max-w-4xl scroll-mt-20 px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="mb-10 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-navy-900/80 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-crimson-300">
          <HelpCircle className="h-3.5 w-3.5" />
          Common Questions
        </div>
        <h2
          id="faq-heading"
          className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl"
        >
          Frequently Asked Questions
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-slate-400">
          Clear answers on privacy, offline behavior, QR compatibility, and troubleshooting TOTP codes.
        </p>
      </div>

      <div className="space-y-3">
        {FAQ_ITEMS.map((item) => {
          const isOpen = openId === item.id;
          const panelId = `faq-panel-${item.id}`;
          const buttonId = `faq-trigger-${item.id}`;

          return (
            <div
              key={item.id}
              className={`overflow-hidden rounded-2xl border transition-all duration-200 ${
                isOpen
                  ? "border-crimson-500/45 bg-gradient-to-br from-navy-850/95 to-navy-950/95 shadow-[0_12px_36px_-18px_rgba(244,63,94,0.35)]"
                  : "border-slate-800/90 bg-navy-900/60 hover:border-slate-700"
              }`}
            >
              <h3>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(item.id)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors"
                >
                  <span
                    className={`text-sm font-semibold sm:text-[15px] ${
                      isOpen ? "text-white" : "text-slate-200"
                    }`}
                  >
                    {item.question}
                  </span>
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-all duration-200 ${
                      isOpen
                        ? "border-crimson-500/50 bg-crimson-500/20 text-crimson-300"
                        : "border-slate-700/80 bg-navy-850 text-slate-400"
                    }`}
                  >
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </span>
                </button>
              </h3>

              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className="accordion-content"
                data-open={isOpen}
              >
                <div className="accordion-inner">
                  <div className="border-t border-slate-800/75 px-5 pb-5 pt-3.5 text-sm leading-relaxed text-slate-400">
                    {item.answer}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
