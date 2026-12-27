import * as OTPAuth from "otpauth";
import type { Account, HashAlgorithm } from "./types";

const BASE32 = /^[A-Z2-7]+=*$/i;

export function normalizeSecret(value: string): string {
  return value.replace(/[\s-]/g, "").toUpperCase().replace(/=+$/, "");
}

export function validateSecret(value: string): boolean {
  const secret = normalizeSecret(value);
  return secret.length >= 16 && BASE32.test(secret);
}

export function createAccount(input: {
  secret: string;
  label?: string;
  issuer?: string;
  algorithm?: HashAlgorithm;
  digits?: 6 | 8;
  period?: number;
}): Account {
  const secret = normalizeSecret(input.secret);
  if (!validateSecret(secret)) {
    throw new Error("Invalid Base32 secret. Check the key and try again.");
  }
  const period = input.period ?? 30;
  if (!Number.isInteger(period) || period < 15 || period > 120) {
    throw new Error("Period must be between 15 and 120 seconds.");
  }
  return {
    id: crypto.randomUUID(),
    issuer: (input.issuer ?? "").trim(),
    label: (input.label ?? "My account").trim() || "My account",
    secret,
    algorithm: input.algorithm ?? "SHA1",
    digits: input.digits ?? 6,
    period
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

export function parseOtpAuthUri(uri: string): Account {
  let parsed: OTPAuth.URI.OTP;
  try {
    parsed = OTPAuth.URI.parse(uri) as OTPAuth.URI.OTP;
  } catch {
    throw new Error("This QR code is not a valid otpauth URI.");
  }
  if (!(parsed instanceof OTPAuth.TOTP)) {
    throw new Error("Only time-based OTP (TOTP) QR codes are supported. HOTP is not supported.");
  }
  return createAccount({
    secret: parsed.secret.base32,
    label: parsed.label,
    issuer: parsed.issuer,
    algorithm: parsed.algorithm as HashAlgorithm,
    digits: parsed.digits as 6 | 8,
    period: parsed.period
  });
}

export function parseImportText(text: string): Account[] {
  const trimmed = text.trim();
  if (!trimmed) throw new Error("The import file is empty.");

  if (trimmed.startsWith("otpauth://")) {
    return trimmed.split(/\r?\n/).filter(Boolean).map(parseOtpAuthUri);
  }

  let data: unknown;
  try { data = JSON.parse(trimmed); }
  catch { throw new Error("Unsupported import format. Use an otpauth:// URI or the supported JSON format."); }

  const rows = Array.isArray(data) ? data :
    (typeof data === "object" && data !== null && "accounts" in data
      ? (data as { accounts: unknown }).accounts : null);

  if (!Array.isArray(rows)) throw new Error("JSON must be an array of accounts or an object with an accounts array.");

  return rows.map((row, index) => {
    if (typeof row !== "object" || row === null) throw new Error(`Invalid account at row ${index + 1}.`);
    const item = row as Record<string, unknown>;
    if (typeof item.secret !== "string") throw new Error(`Missing secret at row ${index + 1}.`);
    return createAccount({
      secret: item.secret,
      label: typeof item.label === "string" ? item.label : `Imported account ${index + 1}`,
      issuer: typeof item.issuer === "string" ? item.issuer : "",
      algorithm: ["SHA1", "SHA256", "SHA512"].includes(String(item.algorithm))
        ? item.algorithm as HashAlgorithm : "SHA1",
      digits: Number(item.digits) === 8 ? 8 : 6,
      period: Number.isInteger(Number(item.period)) ? Number(item.period) : 30
    });
  });
}
