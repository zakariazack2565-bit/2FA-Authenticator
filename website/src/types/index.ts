export type HashAlgorithm = "SHA1" | "SHA256" | "SHA512";

export type TotpDigits = 6 | 8;

export interface Account {
  id: string;
  issuer: string;
  label: string;
  secret: string;
  algorithm: HashAlgorithm;
  digits: TotpDigits;
  period: number;
  createdAt: number;
}

export interface CreateAccountInput {
  secret: string;
  label?: string;
  issuer?: string;
  algorithm?: HashAlgorithm;
  digits?: TotpDigits;
  period?: number;
}

export type ToastVariant = "success" | "error" | "info";

export interface ToastItem {
  id: string;
  message: string;
  variant: ToastVariant;
}

export type LegalDocId = "about" | "contact" | "privacy" | "disclaimer" | "terms";

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
