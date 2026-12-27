import {
  AlertTriangle,
  Check,
  Clock,
  Copy,
  KeyRound,
  ShieldCheck,
  Trash2
} from "lucide-react";
import {
  formatCode,
  getExactRemainingRatio,
  getPeriodHex,
  getRemainingSeconds,
  getTimeStepHex,
  maskSecret,
  safeGenerateCode
} from "../lib/totp";
import type { Account } from "../types";

interface ActiveTokenCardProps {
  account: Account | null;
  accountIndex: number;
  now: number;
  copiedKey: string | null;
  onCopyCode: (code: string, key: string) => void;
  onRemoveAccount: (id: string) => void;
  onFocusInput: () => void;
}

const RING_SIZE = 74;
const STROKE_WIDTH = 5;
const RADIUS = (RING_SIZE - STROKE_WIDTH) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function ActiveTokenCard({
  account,
  accountIndex,
  now,
  copiedKey,
  onCopyCode,
  onRemoveAccount,
  onFocusInput
}: ActiveTokenCardProps) {
  if (!account) {
    return (
      <section
        aria-label="Active Token"
        className="glass-panel-crimson relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-3xl p-6"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-crimson-400/50 to-transparent"
        />

        {/* Top telemetry row */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-slate-500" />
            <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-slate-300">
              Active Token
            </span>
          </div>
          <span className="rounded-full border border-slate-700/80 bg-navy-900/90 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-widest text-slate-400">
            STANDBY
          </span>
        </div>

        {/* Standby telemetry display */}
        <div className="my-8 flex flex-col items-center text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-crimson-500/25 bg-crimson-500/10 text-crimson-400/80">
            <KeyRound className="h-6 w-6" />
          </div>
          <div className="mb-2 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500">
            <span>SYS.BUFFER.00</span>
            <span>·</span>
            <span>0x1E</span>
          </div>
          <p className="tabular-code font-mono text-4xl font-bold tracking-[0.18em] text-slate-700 sm:text-5xl">
            --- ---
          </p>
          <p className="mt-4 max-w-xs text-xs leading-relaxed text-slate-400">
            Add a Base32 setup key or scan a TOTP QR code to compute real-time RFC 6238 verification tokens.
          </p>
          <button
            type="button"
            onClick={onFocusInput}
            className="mt-5 inline-flex items-center gap-2 rounded-xl border border-crimson-500/40 bg-crimson-500/15 px-4 py-2 text-xs font-semibold text-crimson-200 transition-all hover:border-crimson-400 hover:bg-crimson-500/25 hover:text-white"
          >
            Enter Secret Key
          </button>
        </div>

        {/* Bottom status line */}
        <div className="flex items-center justify-between border-t border-slate-800/80 pt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">
          <span>RFC 6238 ENGINE</span>
          <span className="inline-flex items-center gap-1.5 text-emerald-400/80">
            <ShieldCheck className="h-3.5 w-3.5" />
            LOCAL READY
          </span>
        </div>
      </section>
    );
  }

  const { code, error } = safeGenerateCode(account, now);
  const remaining = getRemainingSeconds(account.period, now);
  const ratio = getExactRemainingRatio(account.period, now);
  const dashOffset = CIRCUMFERENCE * (1 - ratio);
  const isCopied = copiedKey === `active:${account.id}`;
  const isExpiring = remaining <= 5;
  const isWarning = !isExpiring && remaining <= Math.max(8, Math.floor(account.period * 0.25));
  const bufferLabel = `SYS.BUFFER.${String(accountIndex + 1).padStart(2, "0")}`;
  const periodHex = getPeriodHex(account.period);
  const stepHex = getTimeStepHex(account.period, now);

  const ringColor = isExpiring ? "#F43F5E" : isWarning ? "#FBBF24" : "#10B981";
  const barGradient = isExpiring
    ? "from-rose-600 to-crimson-400"
    : isWarning
      ? "from-amber-500 to-yellow-300"
      : "from-emerald-600 to-emerald-400";
  const statusClasses = error
    ? "border-crimson-500/50 bg-crimson-500/15 text-crimson-300"
    : isExpiring
      ? "border-crimson-500/50 bg-crimson-500/15 text-crimson-300"
      : isWarning
        ? "border-amber-500/40 bg-amber-500/15 text-amber-300"
        : "border-emerald-500/40 bg-emerald-500/15 text-emerald-300";

  return (
    <section
      aria-label="Active Token"
      className={`glass-panel-crimson relative overflow-hidden rounded-3xl p-5 transition-all duration-300 sm:p-6 ${
        isExpiring ? "shadow-[0_24px_70px_-28px_rgba(0,0,0,0.9),0_0_46px_-18px_rgba(244,63,94,0.45)]" : ""
      }`}
    >
      {/* Subtle top edge glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent ${
          isExpiring ? "via-crimson-400/90" : "via-emerald-400/70"
        } to-transparent`}
      />

      {/* Ambient corner radiance */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full blur-[65px] transition-colors duration-500 ${
          isExpiring ? "bg-crimson-500/25" : isWarning ? "bg-amber-400/15" : "bg-emerald-500/18"
        }`}
      />

      {/* Header row */}
      <div className="relative z-10 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`h-2 w-2 rounded-full ${
                error
                  ? "bg-crimson-500"
                  : isExpiring
                    ? "animate-pulse bg-crimson-400"
                    : isWarning
                      ? "bg-amber-400"
                      : "bg-emerald-400 shadow-[0_0_10px_#10B981]"
              }`}
            />
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-slate-200">
              Active Token
            </span>
            <span
              className={`rounded-full border px-2 py-0.5 font-mono text-[10px] font-bold tracking-[0.14em] ${statusClasses}`}
            >
              {error ? "ERR_SECRET" : isExpiring ? "ROTATING" : "SYNC_OK"}
            </span>
          </div>

          <h3 className="mt-2.5 truncate text-lg font-bold text-white sm:text-xl">
            {account.issuer ? `${account.issuer}` : account.label}
          </h3>
          {account.issuer && (
            <p className="truncate text-xs text-slate-400">{account.label}</p>
          )}
        </div>

        {/* Circular countdown indicator */}
        <div
          className="relative flex shrink-0 items-center justify-center"
          aria-label={`${remaining} seconds remaining`}
          title={`Refreshes in ${remaining} seconds`}
        >
          <svg width={RING_SIZE} height={RING_SIZE} className="-rotate-90">
            <circle
              cx={RING_SIZE / 2}
              cy={RING_SIZE / 2}
              r={RADIUS}
              fill="none"
              stroke="rgba(148, 163, 184, 0.14)"
              strokeWidth={STROKE_WIDTH}
            />
            <circle
              cx={RING_SIZE / 2}
              cy={RING_SIZE / 2}
              r={RADIUS}
              fill="none"
              stroke={ringColor}
              strokeWidth={STROKE_WIDTH}
              strokeLinecap="round"
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={dashOffset}
              style={{ transition: "stroke-dashoffset 140ms linear, stroke 240ms ease" }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center leading-none">
            <span
              className={`tabular-code font-mono text-base font-extrabold ${
                isExpiring ? "text-crimson-300" : isWarning ? "text-amber-300" : "text-white"
              }`}
            >
              {remaining}s
            </span>
            <span className="mt-0.5 font-mono text-[8px] uppercase tracking-wider text-slate-400">
              left
            </span>
          </div>
        </div>
      </div>

      {/* Telemetry Strip */}
      <div className="relative z-10 mt-5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800/80 bg-[#060911]/80 px-3.5 py-2 font-mono text-[10px] tracking-[0.16em] text-slate-400">
        <span className="text-slate-300">{bufferLabel}</span>
        <div className="flex items-center gap-3">
          <span title={`Period in hexadecimal (${account.period}s)`} className="text-emerald-400/90">
            {periodHex}
          </span>
          <span className="hidden text-slate-600 sm:inline">|</span>
          <span className="hidden text-slate-400 sm:inline" title="Current RFC 6238 counter step">
            CTR {stepHex}
          </span>
        </div>
      </div>

      {/* Giant TOTP Readout */}
      <div className="relative z-10 my-6 flex flex-col items-center rounded-2xl border border-slate-800/90 bg-gradient-to-b from-[#070B13] to-[#0A101D] px-4 py-7 text-center shadow-inner">
        {error || !code ? (
          <div className="flex flex-col items-center gap-2 text-center">
            <AlertTriangle className="h-7 w-7 text-crimson-400" />
            <p className="text-sm font-semibold text-rose-200">Unable to generate token</p>
            <p className="max-w-xs text-xs text-slate-400">{error}</p>
          </div>
        ) : (
          <>
            <output
              aria-live="off"
              aria-label={`Current verification code ${code.split("").join(" ")}`}
              className={`tabular-code select-all font-mono font-extrabold leading-none tracking-[0.14em] transition-colors duration-200 ${
                account.digits === 8
                  ? "text-[clamp(1.75rem,5.2vw,2.75rem)]"
                  : "text-[clamp(2.25rem,7vw,3.4rem)]"
              } ${
                isExpiring
                  ? "text-rose-200 drop-shadow-[0_0_18px_rgba(244,63,94,0.45)]"
                  : "text-white drop-shadow-[0_0_18px_rgba(255,255,255,0.1)]"
              }`}
            >
              {formatCode(code)}
            </output>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-slate-400">
              <span className="rounded-md border border-slate-700/80 bg-navy-900 px-2 py-0.5 text-slate-300">
                {account.algorithm}
              </span>
              <span className="rounded-md border border-slate-700/80 bg-navy-900 px-2 py-0.5 text-slate-300">
                {account.digits} Digits
              </span>
              <span className="inline-flex items-center gap-1 rounded-md border border-slate-700/80 bg-navy-900 px-2 py-0.5 text-slate-300">
                <Clock className="h-3 w-3 text-slate-400" />
                {account.period}s
              </span>
            </div>
          </>
        )}

        {/* Horizontal countdown progress bar */}
        <div
          aria-hidden="true"
          className="mt-6 h-1.5 w-full overflow-hidden rounded-full bg-navy-800/90"
        >
          <div
            className={`h-full rounded-full bg-gradient-to-r ${barGradient}`}
            style={{
              width: `${ratio * 100}%`,
              transition: "width 140ms linear"
            }}
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="relative z-10 flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => code && onCopyCode(code, `active:${account.id}`)}
          disabled={!code}
          className={`inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl border px-5 font-mono text-xs font-bold uppercase tracking-[0.18em] transition-all duration-200 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 ${
            isCopied
              ? "border-emerald-400/80 bg-emerald-500/20 text-emerald-200 shadow-[0_0_24px_-4px_rgba(16,185,129,0.65)]"
              : "border-crimson-500/60 bg-crimson-500/18 text-white hover:-translate-y-0.5 hover:border-crimson-400 hover:bg-crimson-500/30 hover:shadow-[0_0_28px_-4px_rgba(244,63,94,0.6)]"
          }`}
        >
          {isCopied ? (
            <>
              <Check className="h-4 w-4 text-emerald-300" strokeWidth={2.8} />
              Copied!
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" />
              Copy Code
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() => onRemoveAccount(account.id)}
          aria-label={`Remove ${account.issuer || account.label}`}
          title="Remove this account from session"
          className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-slate-700/80 bg-navy-900/90 text-slate-400 transition-all hover:border-crimson-500/60 hover:bg-crimson-500/15 hover:text-crimson-300 active:scale-95"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>

      {/* Masked secret line */}
      <div className="relative z-10 mt-4 flex items-center justify-between gap-2 border-t border-slate-800/75 pt-3 font-mono text-[10px] tracking-[0.14em] text-slate-500">
        <span>MASKED KEY</span>
        <span className="truncate text-slate-300">{maskSecret(account.secret)}</span>
      </div>
    </section>
  );
}
