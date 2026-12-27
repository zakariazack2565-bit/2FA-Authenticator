import { type FormEvent, type RefObject, useMemo, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  ClipboardPaste,
  Eye,
  EyeOff,
  FileUp,
  KeyRound,
  Loader2,
  Plus,
  QrCode,
  SlidersHorizontal,
  X
} from "lucide-react";
import { ALGORITHMS, PERIOD_PRESETS } from "../constants/site";
import { getSecretValidationError, normalizeSecret } from "../lib/totp";
import type { CreateAccountInput, HashAlgorithm, TotpDigits } from "../types";

interface SecretInputCardProps {
  secretInputRef: RefObject<HTMLInputElement | null>;
  isImporting: boolean;
  onAddAccount: (input: CreateAccountInput) => boolean;
  onOpenScanner: () => void;
  onTriggerFileUpload: () => void;
  onPasteRead: () => Promise<{ text: string | null; error?: string }>;
  onNotify: (message: string, variant: "success" | "error" | "info") => void;
}

export function SecretInputCard({
  secretInputRef,
  isImporting,
  onAddAccount,
  onOpenScanner,
  onTriggerFileUpload,
  onPasteRead,
  onNotify
}: SecretInputCardProps) {
  const [secret, setSecret] = useState("");
  const [issuer, setIssuer] = useState("");
  const [label, setLabel] = useState("");
  const [algorithm, setAlgorithm] = useState<HashAlgorithm>("SHA1");
  const [digits, setDigits] = useState<TotpDigits>(6);
  const [period, setPeriod] = useState<number>(30);
  const [periodText, setPeriodText] = useState("30");
  const [showSecret, setShowSecret] = useState(true);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [touched, setTouched] = useState(false);
  const [isPasting, setIsPasting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [periodError, setPeriodError] = useState<string | null>(null);

  const isOtpAuthUri = useMemo(
    () => secret.trim().toLowerCase().startsWith("otpauth://"),
    [secret]
  );

  const liveValidationError = useMemo(() => {
    if (!secret.trim()) return null;
    return getSecretValidationError(secret);
  }, [secret]);

  const isSecretValid = Boolean(secret.trim()) && liveValidationError === null;
  const visibleError = submitError || (touched ? liveValidationError : null);

  const normalizedCharCount = useMemo(
    () => (isOtpAuthUri ? 0 : normalizeSecret(secret).length),
    [secret, isOtpAuthUri]
  );

  const handlePasteClick = async () => {
    setIsPasting(true);
    setSubmitError(null);
    try {
      const result = await onPasteRead();
      if (result.error || !result.text) {
        onNotify(result.error || "Unable to read clipboard.", "error");
        return;
      }

      setSecret(result.text);
      setTouched(true);

      const err = getSecretValidationError(result.text);
      if (err) {
        setSubmitError(err);
        onNotify("Clipboard text pasted, but check the secret format.", "info");
      } else if (result.text.toLowerCase().startsWith("otpauth://")) {
        onNotify("otpauth:// URI pasted. Click Generate Token to add it.", "success");
      } else {
        onNotify("Secret key pasted from clipboard.", "success");
      }
    } finally {
      setIsPasting(false);
    }
  };

  const handleClear = () => {
    setSecret("");
    setIssuer("");
    setLabel("");
    setSubmitError(null);
    setPeriodError(null);
    setTouched(false);
    secretInputRef.current?.focus();
  };

  const handlePeriodChange = (value: string) => {
    setPeriodText(value);
    const num = Number(value);
    if (!value.trim() || !Number.isInteger(num) || num < 10 || num > 300) {
      setPeriodError("Enter a whole number between 10 and 300 seconds.");
    } else {
      setPeriodError(null);
      setPeriod(num);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setTouched(true);

    if (!secret.trim()) {
      setSubmitError("Enter a Base32 secret key or paste an otpauth:// URI.");
      secretInputRef.current?.focus();
      return;
    }

    if (liveValidationError) {
      setSubmitError(liveValidationError);
      secretInputRef.current?.focus();
      return;
    }

    if (!isOtpAuthUri && periodError) {
      return;
    }

    const added = onAddAccount({
      secret,
      issuer,
      label,
      algorithm,
      digits,
      period
    });

    if (added) {
      setSecret("");
      setIssuer("");
      setLabel("");
      setSubmitError(null);
      setTouched(false);
    }
  };

  return (
    <section
      aria-labelledby="secret-card-heading"
      className="glass-panel relative overflow-hidden rounded-3xl p-5 sm:p-6"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-crimson-400/55 to-transparent"
      />

      {/* Card Heading */}
      <div className="mb-5 flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-crimson-500/35 bg-crimson-500/15 text-crimson-400">
            <KeyRound className="h-5 w-5" />
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
              Step 01 · Input Secret
            </p>
            <h2 id="secret-card-heading" className="text-base font-bold text-white sm:text-lg">
              Authentication Secret Key
            </h2>
          </div>
        </div>
        {secret && (
          <button
            type="button"
            onClick={handleClear}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-700/80 bg-navy-850 px-2.5 py-1.5 text-[11px] font-semibold text-slate-300 transition-colors hover:border-crimson-400/60 hover:text-crimson-300"
            title="Clear input fields"
          >
            <X className="h-3.5 w-3.5" />
            Clear
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {/* Secret Key Field */}
        <div>
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <label htmlFor="secret-key-input" className="text-xs font-semibold text-slate-200">
              Base32 Key or <code className="font-mono text-[11px] text-slate-400">otpauth://</code> URI
            </label>
            {secret.trim() && (
              <span
                className={`inline-flex items-center gap-1 font-mono text-[10px] font-semibold ${
                  isSecretValid ? "text-emerald-400" : "text-crimson-400"
                }`}
              >
                {isSecretValid ? (
                  <>
                    <CheckCircle2 className="h-3 w-3" />
                    {isOtpAuthUri ? "URI VALID" : `${normalizedCharCount} CHARS · VALID`}
                  </>
                ) : (
                  <>
                    <AlertCircle className="h-3 w-3" />
                    CHECK KEY
                  </>
                )}
              </span>
            )}
          </div>

          <div className="relative">
            <input
              ref={secretInputRef}
              id="secret-key-input"
              type={showSecret ? "text" : "password"}
              value={secret}
              onChange={(e) => {
                setSecret(e.target.value);
                if (submitError) setSubmitError(null);
              }}
              onBlur={() => {
                if (secret.trim()) setTouched(true);
              }}
              placeholder="GAXG 243E MR2X QZ..."
              autoComplete="off"
              autoCapitalize="characters"
              autoCorrect="off"
              spellCheck={false}
              aria-invalid={Boolean(visibleError)}
              aria-describedby={visibleError ? "secret-key-error" : "secret-key-hint"}
              className={`h-12 w-full rounded-xl border bg-[#070B12] pl-3.5 pr-11 font-mono text-sm tracking-wider text-white placeholder:text-slate-600 transition-all ${
                visibleError
                  ? "border-crimson-500/80 shadow-[0_0_0_3px_rgba(244,63,94,0.16)]"
                  : isSecretValid
                    ? "border-emerald-500/60 shadow-[0_0_0_3px_rgba(16,185,129,0.12)]"
                    : "border-slate-700/80 hover:border-slate-600 focus:border-crimson-400 focus:shadow-[0_0_0_3px_rgba(244,63,94,0.15)]"
              }`}
            />
            <button
              type="button"
              onClick={() => setShowSecret((prev) => !prev)}
              aria-label={showSecret ? "Hide secret key" : "Show secret key"}
              title={showSecret ? "Hide secret key" : "Show secret key"}
              className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-navy-800 hover:text-white"
            >
              {showSecret ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>

          {visibleError ? (
            <p
              id="secret-key-error"
              role="alert"
              className="mt-1.5 flex items-start gap-1.5 text-xs text-rose-300"
            >
              <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-crimson-400" />
              <span>{visibleError}</span>
            </p>
          ) : (
            <p id="secret-key-hint" className="mt-1.5 text-[11px] text-slate-500">
              Spaces, hyphens, and lowercase letters are formatted automatically. Never uploaded.
            </p>
          )}
        </div>

        {/* Quick Actions: Paste Key, Scan QR, Upload QR */}
        <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => void handlePasteClick()}
            disabled={isPasting}
            className="inline-flex min-h-[40px] items-center justify-center gap-1 whitespace-nowrap rounded-xl border border-slate-700/80 bg-navy-850/90 px-1.5 text-[11px] font-semibold text-slate-200 transition-all hover:border-crimson-400/60 hover:bg-navy-800 hover:text-white active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 sm:gap-1.5 sm:px-2.5 sm:text-xs"
          >
            {isPasting ? (
              <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin text-crimson-400" />
            ) : (
              <ClipboardPaste className="h-3.5 w-3.5 shrink-0 text-crimson-400" />
            )}
            <span>{isPasting ? "Reading…" : "Paste Key"}</span>
          </button>

          <button
            type="button"
            onClick={onOpenScanner}
            className="inline-flex min-h-[40px] items-center justify-center gap-1 whitespace-nowrap rounded-xl border border-slate-700/80 bg-navy-850/90 px-1.5 text-[11px] font-semibold text-slate-200 transition-all hover:border-emerald-400/60 hover:bg-navy-800 hover:text-white active:scale-[0.98] sm:gap-1.5 sm:px-2.5 sm:text-xs"
          >
            <QrCode className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
            <span>Scan QR</span>
          </button>

          <button
            type="button"
            onClick={onTriggerFileUpload}
            disabled={isImporting}
            className="inline-flex min-h-[40px] items-center justify-center gap-1 whitespace-nowrap rounded-xl border border-slate-700/80 bg-navy-850/90 px-1.5 text-[11px] font-semibold text-slate-200 transition-all hover:border-gold-400/60 hover:bg-navy-800 hover:text-white active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 sm:gap-1.5 sm:px-2.5 sm:text-xs"
            title="Upload QR code image, otpauth text file, or JSON"
          >
            {isImporting ? (
              <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin text-gold-400" />
            ) : (
              <FileUp className="h-3.5 w-3.5 shrink-0 text-gold-400" />
            )}
            <span>{isImporting ? "Decoding…" : "Upload QR"}</span>
          </button>
        </div>

        {/* Optional Metadata (hidden when full otpauth URI is provided) */}
        {!isOtpAuthUri && (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="issuer-input" className="mb-1.5 block text-xs font-semibold text-slate-300">
                Service / Issuer <span className="font-normal text-slate-500">optional</span>
              </label>
              <input
                id="issuer-input"
                type="text"
                value={issuer}
                onChange={(e) => setIssuer(e.target.value)}
                placeholder="e.g. GitHub, Discord"
                autoComplete="off"
                className="h-10 w-full rounded-xl border border-slate-700/80 bg-[#070B12] px-3 text-xs text-white placeholder:text-slate-600 transition-colors hover:border-slate-600 focus:border-crimson-400"
              />
            </div>

            <div>
              <label htmlFor="label-input" className="mb-1.5 block text-xs font-semibold text-slate-300">
                Account Label <span className="font-normal text-slate-500">optional</span>
              </label>
              <input
                id="label-input"
                type="text"
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                placeholder="e.g. name@domain.com"
                autoComplete="off"
                className="h-10 w-full rounded-xl border border-slate-700/80 bg-[#070B12] px-3 text-xs text-white placeholder:text-slate-600 transition-colors hover:border-slate-600 focus:border-crimson-400"
              />
            </div>
          </div>
        )}

        {/* Advanced RFC 6238 TOTP Options */}
        {!isOtpAuthUri && (
          <div className="rounded-2xl border border-slate-800/90 bg-navy-950/60">
            <button
              type="button"
              onClick={() => setShowAdvanced((prev) => !prev)}
              aria-expanded={showAdvanced}
              className="flex w-full items-center justify-between px-3.5 py-2.5 text-xs font-semibold text-slate-300 transition-colors hover:text-white"
            >
              <span className="inline-flex items-center gap-2">
                <SlidersHorizontal className="h-3.5 w-3.5 text-crimson-400" />
                Advanced TOTP Parameters
              </span>
              <span className="font-mono text-[10px] text-slate-400">
                {algorithm} · {digits}D · {period}s
              </span>
            </button>

            <div className="accordion-content" data-open={showAdvanced}>
              <div className="accordion-inner">
                <div className="grid grid-cols-1 gap-3 border-t border-slate-800/80 px-3.5 pb-3.5 pt-3 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="totp-algorithm"
                      className="mb-1 block text-[11px] font-semibold text-slate-400"
                    >
                      Algorithm
                    </label>
                    <select
                      id="totp-algorithm"
                      value={algorithm}
                      onChange={(e) => setAlgorithm(e.target.value as HashAlgorithm)}
                      className="h-9 w-full rounded-lg border border-slate-700/80 bg-[#070B12] px-2.5 font-mono text-xs text-white focus:border-crimson-400"
                    >
                      {ALGORITHMS.map((algo) => (
                        <option key={algo} value={algo}>
                          {algo}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="totp-digits"
                      className="mb-1 block text-[11px] font-semibold text-slate-400"
                    >
                      Digits
                    </label>
                    <select
                      id="totp-digits"
                      value={digits}
                      onChange={(e) => setDigits(Number(e.target.value) as TotpDigits)}
                      className="h-9 w-full rounded-lg border border-slate-700/80 bg-[#070B12] px-2.5 font-mono text-xs text-white focus:border-crimson-400"
                    >
                      <option value={6}>6 digits</option>
                      <option value={8}>8 digits</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="totp-period"
                      className="mb-1 block text-[11px] font-semibold text-slate-400"
                    >
                      Period (sec)
                    </label>
                    <input
                      id="totp-period"
                      type="number"
                      min={10}
                      max={300}
                      step={1}
                      value={periodText}
                      onChange={(e) => handlePeriodChange(e.target.value)}
                      className="h-9 w-full rounded-lg border border-slate-700/80 bg-[#070B12] px-2.5 font-mono text-xs text-white focus:border-crimson-400"
                    />
                  </div>

                  <div className="sm:col-span-3">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="mr-1 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                        Presets:
                      </span>
                      {PERIOD_PRESETS.map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => {
                            setPeriod(preset);
                            setPeriodText(String(preset));
                            setPeriodError(null);
                          }}
                          className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold transition-colors ${
                            period === preset && !periodError
                              ? "border-crimson-400/70 bg-crimson-500/20 text-crimson-200"
                              : "border-slate-700/80 bg-navy-900 text-slate-400 hover:border-slate-500 hover:text-slate-200"
                          }`}
                        >
                          {preset}s
                        </button>
                      ))}
                    </div>
                    {periodError && (
                      <p className="mt-1.5 text-[11px] text-rose-300">{periodError}</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Primary Submit Button */}
        <button
          type="submit"
          disabled={!secret.trim() || isImporting || (!isOtpAuthUri && Boolean(periodError))}
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-crimson-600 via-crimson-500 to-rose-500 px-5 text-sm font-bold tracking-wide text-white shadow-[0_10px_28px_-8px_rgba(244,63,94,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:from-crimson-500 hover:to-rose-400 hover:shadow-[0_14px_34px_-6px_rgba(244,63,94,0.8)] active:translate-y-0 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-45 disabled:shadow-none disabled:hover:translate-y-0"
        >
          <Plus className="h-4 w-4" strokeWidth={2.5} />
          {isOtpAuthUri ? "Import otpauth:// Account" : "Generate Live Token"}
        </button>

        <p className="text-center text-[11px] text-slate-500">
          Accepts Base32 keys, QR images (<span className="font-mono">PNG/JPG/WebP</span>),{" "}
          <span className="font-mono">.txt</span> URI lists, and JSON exports.
        </p>
      </form>
    </section>
  );
}
