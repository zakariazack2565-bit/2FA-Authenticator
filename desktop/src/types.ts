export type HashAlgorithm = "SHA1" | "SHA256" | "SHA512";

export interface Account {
  id: string;
  issuer: string;
  label: string;
  secret: string;
  algorithm: HashAlgorithm;
  digits: 6 | 8;
  period: number;
}
