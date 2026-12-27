import type { RefObject } from "react";
import { Lock, ShieldCheck } from "lucide-react";
import { ActiveTokenCard } from "../components/ActiveTokenCard";
import { RecentKeysCard } from "../components/RecentKeysCard";
import { SecretInputCard } from "../components/SecretInputCard";
import type { Account, CreateAccountInput } from "../types";

interface AuthenticatorDashboardProps {
  accounts: Account[];
  selectedAccount: Account | null;
  selectedIndex: number;
  now: number;
  copiedKey: string | null;
  isImporting: boolean;
  secretInputRef: RefObject<HTMLInputElement | null>;
  onAddAccount: (input: CreateAccountInput) => boolean;
  onSelectAccount: (id: string) => void;
  onCopyCode: (code: string, key: string) => void;
  onRemoveAccount: (id: string) => void;
  onClearAll: () => void;
  onOpenScanner: () => void;
  onTriggerFileUpload: () => void;
  onPasteRead: () => Promise<{ text: string | null; error?: string }>;
  onNotify: (message: string, variant: "success" | "error" | "info") => void;
}

export function AuthenticatorDashboard({
  accounts,
  selectedAccount,
  selectedIndex,
  now,
  copiedKey,
  isImporting,
  secretInputRef,
  onAddAccount,
  onSelectAccount,
  onCopyCode,
  onRemoveAccount,
  onClearAll,
  onOpenScanner,
  onTriggerFileUpload,
  onPasteRead,
  onNotify
}: AuthenticatorDashboardProps) {
  return (
    <section
      id="authenticator"
      className="relative mx-auto w-full max-w-7xl scroll-mt-20 px-4 pb-16 pt-8 sm:px-6 sm:pt-10 lg:px-8"
    >
      {/* Compact dashboard header */}
      <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-crimson-500/30 bg-crimson-500/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-crimson-300">
            <span className="h-1.5 w-1.5 rounded-full bg-crimson-400 shadow-[0_0_8px_#F43F5E]" />
            Live TOTP Console · RFC 6238
          </div>
          <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-[2.1rem]">
            Browser Authenticator Dashboard
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-slate-400">
            Generate real-time 2FA verification codes straight from your browser memory. Zero uploads, zero accounts, zero persistent storage.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-slate-400">
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-navy-900/80 px-2.5 py-1.5">
            <Lock className="h-3 w-3 text-emerald-400" />
            RAM Session Only
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-navy-900/80 px-2.5 py-1.5">
            <ShieldCheck className="h-3 w-3 text-crimson-400" />
            SHA1 / 256 / 512
          </span>
        </div>
      </div>

      {/* Main 2-column grid */}
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SecretInputCard
            secretInputRef={secretInputRef}
            isImporting={isImporting}
            onAddAccount={onAddAccount}
            onOpenScanner={onOpenScanner}
            onTriggerFileUpload={onTriggerFileUpload}
            onPasteRead={onPasteRead}
            onNotify={onNotify}
          />
        </div>

        <div className="flex flex-col gap-5 lg:col-span-7">
          <ActiveTokenCard
            account={selectedAccount}
            accountIndex={selectedIndex}
            now={now}
            copiedKey={copiedKey}
            onCopyCode={onCopyCode}
            onRemoveAccount={onRemoveAccount}
            onFocusInput={() => secretInputRef.current?.focus()}
          />

          <RecentKeysCard
            accounts={accounts}
            selectedId={selectedAccount?.id ?? null}
            now={now}
            copiedKey={copiedKey}
            onSelectAccount={onSelectAccount}
            onCopyCode={onCopyCode}
            onRemoveAccount={onRemoveAccount}
            onClearAll={onClearAll}
          />
        </div>
      </div>
    </section>
  );
}
