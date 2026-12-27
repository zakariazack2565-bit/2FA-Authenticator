import type { FaqItem, HashAlgorithm, LegalDocId } from "../types";

export const SITE = {
  brandMain: "2FA",
  brandSub: "LIVE CODE",
  fullBrand: "2FA LIVE CODE",
  creatorName: "TheZack",
  creatorLine: "This tool was made by TheZack",
  websiteUrl: "https://zack-portfolio.onrender.com",
  telegramUrl: "https://t.me/thezack_0_PersonalDM",
  telegramHandle: "@thezack_0_PersonalDM",
  copyrightYear: 2026
} as const;

export const ALGORITHMS: readonly HashAlgorithm[] = ["SHA1", "SHA256", "SHA512"] as const;
export const PERIOD_PRESETS: readonly number[] = [15, 20, 30, 45, 60, 90, 120] as const;

export const NAV_LINKS = [
  { id: "authenticator", label: "Authenticator" },
  { id: "how-it-works", label: "How It Works" },
  { id: "features", label: "Features" },
  { id: "privacy", label: "Privacy" },
  { id: "faq", label: "FAQ" }
] as const;

export const COMPATIBILITY_CATEGORIES = [
  {
    name: "GitHub",
    category: "Source Control",
    detail: "Supports standard 6-digit SHA1 30s authenticator app setup keys."
  },
  {
    name: "Discord",
    category: "Communication",
    detail: "Compatible with TOTP setup keys and otpauth:// QR codes."
  },
  {
    name: "Developer Platforms",
    category: "Cloud & DevOps",
    detail: "Works with CI/CD, hosting, registry, and cloud identity consoles."
  },
  {
    name: "Social Media",
    category: "Public Accounts",
    detail: "Standard RFC 6238 tokens for major social networking platforms."
  },
  {
    name: "Gaming Platforms",
    category: "Entertainment",
    detail: "Generates time-based login codes for TOTP-enabled gaming stores."
  },
  {
    name: "Email Services",
    category: "Inbox Security",
    detail: "Protects personal and work mailboxes that allow authenticator apps."
  },
  {
    name: "Financial Platforms",
    category: "Supported Services",
    detail: "Generates codes for supported finance apps using standard TOTP."
  },
  {
    name: "Custom RFC 6238",
    category: "Self-Hosted & Enterprise",
    detail: "Supports SHA1, SHA256, SHA512, 6 or 8 digits, and custom periods."
  }
] as const;

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "safe-to-use",
    question: "Is this tool safe to use?",
    answer:
      "2FA Live Code executes all cryptographic TOTP calculations directly inside your browser using the standard OTPAuth library. No secret keys are sent to a server, logged, or stored in persistent browser storage. As with any security tool, only use it on a trusted, malware-free device and always keep an offline backup of your recovery codes."
  },
  {
    id: "keys-uploaded",
    question: "Are my secret keys uploaded?",
    answer:
      "No. Your Base32 secret keys, QR code contents, and generated tokens remain strictly in your browser's active memory. Our static site has no backend API, no database, and no analytics or tracking scripts receiving your authentication data. The site also enforces a strict Content Security Policy restricting network connections to its own origin."
  },
  {
    id: "use-offline",
    question: "Can I use this tool offline?",
    answer:
      "Yes. Once the website and its bundled assets finish loading in your browser, TOTP generation works completely offline—including live countdowns, switching accounts, and copying codes. Because TOTP relies on the current Unix timestamp, your device clock must remain accurately synchronized with real time."
  },
  {
    id: "code-rejected",
    question: "Why is my authentication code being rejected?",
    answer:
      "The most common cause is device clock drift—even a 30–60 second mismatch produces invalid tokens. Ensure automatic date and time sync is enabled on your device. Also double-check that your Base32 secret has no typos and verify whether the service expects non-default settings such as SHA256, SHA512, 8 digits, or a custom period (for example, 60 seconds instead of 30)."
  },
  {
    id: "google-auth-qr",
    question: "Does it support Google Authenticator-compatible QR codes?",
    answer:
      "Yes. Standard otpauth://totp/ QR codes—including those provided for Google Authenticator, Authy, and other RFC 6238 apps—can be scanned via your device camera or uploaded as an image file. Note that counter-based otpauth://hotp/ codes are intentionally rejected because this tool only generates time-based (TOTP) tokens."
  },
  {
    id: "multiple-accounts",
    question: "Can I use multiple accounts?",
    answer:
      "Yes. You can add multiple authentication accounts during the same session via manual Base32 input, camera QR scan, QR image upload, or text/JSON import. Every account appears in Recent Keys (Session Cache) with its own live ticking code, and you can select, copy, or remove accounts individually or clear them all at once."
  },
  {
    id: "store-keys",
    question: "Does the website store my authentication keys?",
    answer:
      "No. 2FA Live Code never writes secret keys to localStorage, sessionStorage, IndexedDB, cookies, or any remote database. Accounts exist solely inside temporary React application memory while the tab remains open."
  },
  {
    id: "refresh-page",
    question: "What happens when I refresh the page?",
    answer:
      "When you refresh, navigate away, or close the browser tab, all session memory is cleared and every added account disappears immediately. Make sure you store your original setup keys and service recovery codes safely elsewhere."
  }
];

export interface LegalDocument {
  id: LegalDocId;
  title: string;
  subtitle: string;
  sections: { heading: string; paragraphs: string[] }[];
}

export const LEGAL_DOCUMENTS: Record<LegalDocId, LegalDocument> = {
  about: {
    id: "about",
    title: "About 2FA Live Code",
    subtitle: "Built for speed, clarity, and privacy-first browser authentication.",
    sections: [
      {
        heading: "What We Built",
        paragraphs: [
          "2FA Live Code is a free, browser-based Two-Factor Authentication (TOTP) generator created by TheZack. It turns standard Base32 setup keys and otpauth://totp/ QR codes into live verification codes directly in your browser.",
          "The interface is designed as a focused security utility—no sign-ups, no bloat, no trackers, and no persistent storage of your authentication secrets."
        ]
      },
      {
        heading: "Open Standards",
        paragraphs: [
          "Tokens are computed using RFC 6238 (Time-Based One-Time Password) with support for HMAC-SHA1, HMAC-SHA256, and HMAC-SHA512, 6- or 8-digit outputs, and configurable time periods.",
          "2FA Live Code is an independent project and is not affiliated with, endorsed by, or sponsored by any third-party service mentioned in compatibility examples."
        ]
      }
    ]
  },
  contact: {
    id: "contact",
    title: "Contact",
    subtitle: "Reach the creator directly through verified channels.",
    sections: [
      {
        heading: "Developer Contact",
        paragraphs: [
          "For bug reports, feedback, feature suggestions, or security inquiries regarding 2FA Live Code, reach out to TheZack directly using the official links below.",
          "Never send your real 2FA secret keys, recovery codes, or passwords in any support message."
        ]
      },
      {
        heading: "Official Channels",
        paragraphs: [
          `Website: ${SITE.websiteUrl}`,
          `Telegram: ${SITE.telegramHandle} (${SITE.telegramUrl})`
        ]
      }
    ]
  },
  privacy: {
    id: "privacy",
    title: "Privacy Policy",
    subtitle: "Zero-storage, client-side architecture by design.",
    sections: [
      {
        heading: "Local Processing Only",
        paragraphs: [
          "All secret key parsing, QR code decoding, and TOTP generation run locally in your browser. Secret keys are never transmitted to any server operated by 2FA Live Code."
        ]
      },
      {
        heading: "No Persistent Storage or Tracking",
        paragraphs: [
          "This website does not use databases, user accounts, analytics scripts, advertising pixels, cookies, localStorage, sessionStorage, or IndexedDB for authentication secrets.",
          "Session accounts remain strictly in volatile JavaScript memory and are cleared when the page is refreshed, navigated away from, or closed."
        ]
      },
      {
        heading: "Camera & Clipboard Access",
        paragraphs: [
          "Camera access is requested only when you open the QR scanner and is processed locally in your browser to decode TOTP QR codes. No video frames are recorded or uploaded.",
          "Clipboard reads happen only when you explicitly click Paste Key. Copying a code places it on your operating system clipboard, which may retain history depending on your OS settings."
        ]
      },
      {
        heading: "Hosting Considerations",
        paragraphs: [
          "Like any static website, your hosting provider (Render) processes standard HTTP requests needed to deliver HTML, CSS, and JavaScript assets. Your secret keys are never included in those requests."
        ]
      }
    ]
  },
  disclaimer: {
    id: "disclaimer",
    title: "Disclaimer",
    subtitle: "Important guidance on backups and device security.",
    sections: [
      {
        heading: "Not a Backup Replacement",
        paragraphs: [
          "2FA Live Code does not store your keys and cannot recover lost secrets after a page refresh. Always store your original setup keys and service recovery codes securely offline or in a trusted password manager."
        ]
      },
      {
        heading: "Device & Runtime Reality",
        paragraphs: [
          "No JavaScript application can guarantee forensic zeroization of secrets from operating-system memory, browser garbage collection, crash dumps, or clipboard history. Avoid entering sensitive secrets on shared, public, or compromised devices."
        ]
      },
      {
        heading: "No Official Endorsements",
        paragraphs: [
          "References to platforms such as GitHub, Discord, or Google Authenticator describe compatibility with the open RFC 6238 TOTP standard only and do not imply official partnerships or endorsements."
        ]
      }
    ]
  },
  terms: {
    id: "terms",
    title: "Terms & Conditions",
    subtitle: "Clear, straightforward terms for using 2FA Live Code.",
    sections: [
      {
        heading: "Use of the Tool",
        paragraphs: [
          "2FA Live Code is provided free of charge for lawful personal and professional authentication workflows. You are responsible for maintaining accurate system time, securing your devices, and backing up your account recovery materials."
        ]
      },
      {
        heading: "No Warranty",
        paragraphs: [
          "The software is provided \"as is\" without warranties of any kind, express or implied. While care has been taken to follow RFC 6238 accurately and uphold strong privacy practices, no independent third-party security audit or certification is claimed."
        ]
      },
      {
        heading: "Limitation of Liability",
        paragraphs: [
          "To the fullest extent permitted by law, the creator (TheZack) shall not be liable for account lockouts, lost secret keys, misconfigured device clocks, or damages arising from the use or inability to use this tool."
        ]
      }
    ]
  }
};
