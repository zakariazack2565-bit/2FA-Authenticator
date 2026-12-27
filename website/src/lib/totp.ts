import * as OTPAuth from "otpauth";
import type { Account, CreateAccountInput, HashAlgorithm, TotpDigits } from "../types";

const BASE32_BODY = /^[A-Z2-7]+$/;
const VALID_ALGORITHMS = new Set<HashAlgorithm>(["SHA1", "SHA256", "SHA512"]);

export function normalizeSecret(value: string): string {
  return value.replace(/[\s\-_]/g, "").toUpperCase().replace(/=+$/, "");
}

export function getSecretValidationError(rawValue: string): string | null {
  const trimmed = rawValue.trim();
  if (!trimmed) {
    return "Enter a Base32 secret key or paste an otpauth:// URI.";
  }

  if (trimmed.toLowerCase().startsWith("otpauth://")) {
    try {
      parseOtpAuthUri(trimmed);
      return null;
    } catch (err) {
      return err instanceof Error ? err.message : "Invalid otpauth:// URI.";
    }
  }

  const compact = trimmed.replace(/[\s\-_]/g, "").toUpperCase();
  // Ensure padding '=' only appears at the end
  if (/=.+[^=]/.test(compact)) {
    return "Padding characters (=) may only appear at the end of a Base32 key.";
  }

  const normalized = compact.replace(/=+$/, "");
  if (!normalized) {
    return "Enter a valid Base32 secret key.";
  }

  const invalidMatch = normalized.match(/[^A-Z2-7]/);
  if (invalidMatch) {
    return `Invalid Base32 character "${invalidMatch[0]}". Base32 keys only use letters A–Z and digits 2–7.`;
  }

  if (normalized.length < 16) {
    return `Key is too short (${normalized.length} chars). Standard Base32 secrets are at least 16 characters.`;
  }

  // Try actual OTPAuth Base32 decode to catch malformed lengths/bytes
  try {
    OTPAuth.Secret.fromBase32(normalized);
  } catch {
    return "Unable to decode Base32 secret. Verify the key and try again.";
  }

  return null;
}

export function validateSecret(value: string): boolean {
  const normalized = normalizeSecret(value);
  if (normalized.length < 16 || !BASE32_BODY.test(normalized)) return false;
  try {
    OTPAuth.Secret.fromBase32(normalized);
    return true;
  } catch {
    return false;
  }
}

export function sanitizeAlgorithm(value: unknown): HashAlgorithm {
  const normalized = String(value ?? "SHA1").trim().toUpperCase().replace("-", "");
  if (VALID_ALGORITHMS.has(normalized as HashAlgorithm)) {
    return normalized as HashAlgorithm;
  }
  return "SHA1";
}

export function sanitizeDigits(value: unknown): TotpDigits {
  const num = Number(value);
  return num === 8 ? 8 : 6;
}

export function sanitizePeriod(value: unknown): number {
  const num = Number(value);
  if (!Number.isInteger(num) || num < 10 || num > 300) {
    throw new Error("Period must be a whole number between 10 and 300 seconds.");
  }
  return num;
}

function generateId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `acct_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

export function createAccount(input: CreateAccountInput): Account {
  const raw = input.secret.trim();
  if (raw.toLowerCase().startsWith("otpauth://")) {
    return parseOtpAuthUri(raw);
  }

  const validationError = getSecretValidationError(raw);
  if (validationError) {
    throw new Error(validationError);
  }

  const secret = normalizeSecret(raw);
  const period = sanitizePeriod(input.period ?? 30);
  const algorithm = sanitizeAlgorithm(input.algorithm ?? "SHA1");
  const digits = sanitizeDigits(input.digits ?? 6);
  const issuer = (input.issuer ?? "").trim().slice(0, 64);
  const label = (input.label ?? "").trim().slice(0, 80) || (issuer ? `${issuer} Account` : "Authenticator Account");

  return {
    id: generateId(),
    issuer,
    label,
    secret,
    algorithm,
    digits,
    period,
    createdAt: Date.now()
  };
}

export function generateCode(account: Account, timestamp = Date.now()): string {
  const totp = new OTPAuth.TOTP({
    issuer: account.issuer || undefined,
    label: account.label,
    algorithm: account.algorithm,
    digits: account.digits,
    period: account.period,
    secret: OTPAuth.Secret.fromBase32(account.secret)
  });
  return totp.generate({ timestamp });
}

export function safeGenerateCode(account: Account, timestamp = Date.now()): {
  code: string | null;
  error: string | null;
} {
  try {
    return { code: generateCode(account, timestamp), error: null };
  } catch (err) {
    return {
      code: null,
      error: err instanceof Error ? err.message : "Failed to compute TOTP code."
    };
  }
}

export function getRemainingSeconds(period: number, timestampMs: number): number {
  const elapsedInPeriod = (timestampMs / 1000) % period;
  const remaining = Math.ceil(period - elapsedInPeriod);
  return remaining <= 0 ? period : Math.min(period, remaining);
}

export function getExactRemainingRatio(period: number, timestampMs: number): number {
  const elapsedInPeriod = (timestampMs / 1000) % period;
  const remaining = period - elapsedInPeriod;
  return Math.max(0, Math.min(1, remaining / period));
}

export function getPeriodHex(period: number): string {
  return `0x${period.toString(16).toUpperCase().padStart(2, "0")}`;
}

export function getTimeStepHex(period: number, timestampMs: number): string {
  const step = Math.floor(timestampMs / 1000 / period);
  return `0x${step.toString(16).toUpperCase()}`;
}

export function formatCode(code: string): string {
  if (code.length === 8) {
    return `${code.slice(0, 4)} ${code.slice(4)}`;
  }
  if (code.length === 6) {
    return `${code.slice(0, 3)} ${code.slice(3)}`;
  }
  return code.match(/.{1,3}/g)?.join(" ") ?? code;
}

export function maskSecret(secret: string): string {
  const clean = normalizeSecret(secret);
  if (clean.length <= 8) {
    return `${clean.slice(0, 2)} •••• ${clean.slice(-2)}`;
  }
  return `${clean.slice(0, 4)} •••• ${clean.slice(-4)}`;
}

export function getAccountInitials(account: Pick<Account, "issuer" | "label">): string {
  const source = (account.issuer || account.label || "2F").trim();
  const words = source.split(/[\s._@:-]+/).filter(Boolean);
  if (words.length >= 2) {
    return `${words[0][0]}${words[1][0]}`.toUpperCase();
  }
  return source.slice(0, 2).toUpperCase();
}

export function parseOtpAuthUri(uri: string): Account {
  const trimmed = uri.trim();
  let parsed: OTPAuth.HOTP | OTPAuth.TOTP;
  try {
    parsed = OTPAuth.URI.parse(trimmed);
  } catch {
    throw new Error("This QR code or link is not a valid otpauth:// URI.");
  }

  if (!(parsed instanceof OTPAuth.TOTP)) {
    throw new Error("Only time-based OTP (TOTP) QR codes are supported. Counter-based HOTP is rejected.");
  }

  const rawAlgo = parsed.algorithm.toUpperCase().replace("-", "");
  if (!VALID_ALGORITHMS.has(rawAlgo as HashAlgorithm)) {
    throw new Error(`Unsupported hash algorithm "${parsed.algorithm}". Use SHA1, SHA256, or SHA512.`);
  }

  if (parsed.digits !== 6 && parsed.digits !== 8) {
    throw new Error(`Unsupported token length (${parsed.digits} digits). Only 6 or 8 digits are supported.`);
  }

  return createAccount({
    secret: parsed.secret.base32,
    label: parsed.label,
    issuer: parsed.issuer,
    algorithm: rawAlgo as HashAlgorithm,
    digits: parsed.digits,
    period: parsed.period
  });
}

export function parseImportText(text: string): Account[] {
  const trimmed = text.trim();
  if (!trimmed) {
    throw new Error("The selected import file is empty.");
  }

  const lines = trimmed
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  if (lines.length > 0 && lines.every((line) => line.toLowerCase().startsWith("otpauth://"))) {
    return lines.map(parseOtpAuthUri);
  }

  let data: unknown;
  try {
    data = JSON.parse(trimmed);
  } catch {
    throw new Error("Unsupported format. Provide otpauth://totp/ URI lines or valid JSON account data.");
  }

  const rows = Array.isArray(data)
    ? data
    : typeof data === "object" && data !== null && "accounts" in data
      ? (data as { accounts: unknown }).accounts
      : null;

  if (!Array.isArray(rows) || rows.length === 0) {
    throw new Error("JSON must contain a non-empty array of accounts (or an object with an accounts array).");
  }

  return rows.map((row, index) => {
    if (typeof row !== "object" || row === null) {
      throw new Error(`Invalid account entry at index ${index + 1}.`);
    }
    const item = row as Record<string, unknown>;
    if (typeof item.secret !== "string" || !item.secret.trim()) {
      throw new Error(`Missing Base32 secret at account #${index + 1}.`);
    }

    const periodVal = item.period !== undefined ? Number(item.period) : 30;
    return createAccount({
      secret: item.secret,
      label: typeof item.label === "string" ? item.label : `Imported Account ${index + 1}`,
      issuer: typeof item.issuer === "string" ? item.issuer : "",
      algorithm: sanitizeAlgorithm(item.algorithm),
      digits: sanitizeDigits(item.digits),
      period: Number.isInteger(periodVal) ? periodVal : 30
    });
  });
}

export function isLikelyQrImage(file: File): boolean {
  return file.type.startsWith("image/") || /\.(png|jpe?g|webp|gif|bmp|svg)$/i.test(file.name);
}

export function formatStorageAudit(): {
  localStorageKeys: number;
  sessionStorageKeys: number;
  cookieCount: number;
} {
  let localStorageKeys = 0;
  let sessionStorageKeys = 0;
  let cookieCount = 0;
  try {
    localStorageKeys = window.localStorage.length;
  } catch {
    localStorageKeys = 0;
  }
  try {
    sessionStorageKeys = window.sessionStorage.length;
  } catch {
    sessionStorageKeys = 0;
  }
  try {
    cookieCount = document.cookie
      .split(";")
      .map((c) => c.trim())
      .filter(Boolean).length;
  } catch {
    cookieCount = 0;
  }
  return { localStorageKeys, sessionStorageKeys, cookieCount };
}
