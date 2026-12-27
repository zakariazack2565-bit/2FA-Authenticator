import { Check, Copy, Layers, Trash2 } from "lucide-react";
import {
  formatCode,
  getAccountInitials,
  getRemainingSeconds,
  maskSecret,
  safeGenerateCode
} from "../lib/totp";
import type { Account } from "../types";

interface RecentKeysCardProps {
  accounts: Account[];
  selectedId: string | null;
  now: number;
  copiedKey: string | null;
  onSelectAccount: (id: string) => void;
  onCopyCode: (code: string, key: string) => void;
  onRemoveAccount: (id: string) => void;
  onClearAll: () => void;
}

export function RecentKeysCard({
  accounts,
  selectedId,
  now,
  copiedKey,
  onSelectAccount,
  onCopyCode,
  onRemoveAccount,
  onClearAll
}: RecentKeysCardProps) {
  return (
    <section
      aria-labelledby="recent-keys-heading"
      className="glass-panel rounded-3xl p-5 sm:p-6"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700/80 bg-navy-850 text-emerald-400">
            <Layers className="h-4 w-4" />
          </div>
          <div>
            <h2
              id="recent-keys-heading"
              className="flex items-center gap-2 text-sm font-bold text-white sm:text-base"
            >
              <span>Recent Keys</span>
              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-slate-400">
                (Session Cache)
              </span>
              {accounts.length > 0 && (
                <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full border border-emerald-500/35 bg-emerald-500/15 px-1.5 font-mono text-[10px] font-bold text-emerald-300">
                  {accounts.length}
                </span>
              )}
            </h2>
            <p className="text-[11px] text-slate-500">
              In-memory only · Cleared automatically on refresh or tab close
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClearAll}
          disabled={accounts.length === 0}
          className="inline-flex items-center gap-1.5 rounded-lg border border-crimson-500/40 bg-crimson-500/10 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-crimson-300 transition-all hover:border-crimson-400 hover:bg-crimson-500/20 hover:text-white active:scale-95 disabled:cursor-not-allowed disabled:border-slate-800 disabled:bg-navy-900/60 disabled:text-slate-600"
        >
          <Trash2 className="h-3 w-3" />
          Clear
        </button>
      </div>

      {accounts.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-700/80 bg-[#070B12]/60 px-4 py-9 text-center">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700/70 bg-navy-850 text-slate-500">
            <Layers className="h-5 w-5" />
          </div>
          <p className="text-xs font-semibold text-slate-300">Session cache is empty</p>
          <p className="mt-1 max-w-xs text-[11px] text-slate-500">
            Added keys appear here with live ticking codes so you can switch between multiple accounts quickly.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-2.5">
          {accounts.map((account) => {
            const isSelected = account.id === selectedId;
            const { code, error } = safeGenerateCode(account, now);
            const left = getRemainingSeconds(account.period, now);
            const isExpiring = left <= 5;
            const copyId = `row:${account.id}`;
            const isCopied = copiedKey === copyId;

            return (
              <div
                key={account.id}
                role="button"
                tabIndex={0}
                onClick={() => onSelectAccount(account.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelectAccount(account.id);
                  }
                }}
                aria-pressed={isSelected}
                className={`group flex cursor-pointer items-center justify-between gap-3 rounded-2xl border px-3.5 py-3 transition-all duration-150 ${
                  isSelected
                    ? "border-crimson-500/60 bg-gradient-to-r from-crimson-500/12 to-navy-850/90 shadow-[0_0_24px_-12px_rgba(244,63,94,0.65)]"
                    : "border-slate-800/90 bg-[#090E18]/90 hover:border-slate-600/80 hover:bg-navy-850/90"
                }`}
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div
                    className={`hidden h-9 w-9 shrink-0 items-center justify-center rounded-xl border font-mono text-xs font-extrabold sm:flex ${
                      isSelected
                        ? "border-crimson-400/60 bg-crimson-500/20 text-crimson-200"
                        : "border-slate-700/80 bg-navy-800 text-slate-300 group-hover:border-slate-600"
                    }`}
                  >
                    {getAccountInitials(account)}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="truncate font-mono text-xs font-bold tracking-wider text-slate-100">
                        {maskSecret(account.secret)}
                      </span>
                      {isSelected && (
                        <span className="hidden rounded bg-crimson-500/20 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-crimson-300 sm:inline">
                          Active
                        </span>
                      )}
                    </div>
                    <p className="truncate text-[11px] text-slate-400">
                      {account.issuer ? `${account.issuer} · ${account.label}` : account.label}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <div className="text-right">
                    <div
                      className={`tabular-code font-mono text-sm font-extrabold tracking-wider sm:text-base ${
                        error
                          ? "text-crimson-400"
                          : isExpiring
                            ? "text-rose-300"
                            : "text-emerald-300"
                      }`}
                    >
                      {code ? formatCode(code) : "ERR"}
                    </div>
                    <div className="font-mono text-[9px] text-slate-500">
                      {left}s · {account.algorithm}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (code) onCopyCode(code, copyId);
                    }}
                    disabled={!code}
                    aria-label={`Copy code for ${account.issuer || account.label}`}
                    title={isCopied ? "Copied!" : "Copy code"}
                    className={`flex h-8 w-8 items-center justify-center rounded-lg border transition-all ${
                      isCopied
                        ? "border-emerald-400/70 bg-emerald-500/20 text-emerald-300"
                        : "border-slate-700/80 bg-navy-900 text-slate-400 hover:border-emerald-400/60 hover:text-emerald-300"
                    }`}
                  >
                    {isCopied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  </button>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemoveAccount(account.id);
                    }}
                    aria-label={`Remove ${account.issuer || account.label}`}
                    title="Remove account"
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-transparent text-slate-500 transition-colors hover:border-crimson-500/40 hover:bg-crimson-500/15 hover:text-crimson-300"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
