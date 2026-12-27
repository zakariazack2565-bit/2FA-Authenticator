# 2FA Live Code — TheZack

A privacy-first, browser-based Two-Factor Authentication (TOTP) generator built with React, TypeScript, Vite, and Tailwind CSS.

Everything runs locally in your browser. Secret keys are held strictly in memory for the current session and are never uploaded, logged, or written to persistent browser storage.

## Attribution

> This tool was made by TheZack

- Website: https://zack-portfolio.onrender.com
- Telegram: https://t.me/thezack_0_PersonalDM

## Features

- **RFC 6238 TOTP Engine** — Supports SHA1, SHA256, SHA512, 6- and 8-digit codes, and configurable periods (10–300 seconds).
- **Multiple Session Accounts** — Add, switch between, copy, and clear multiple authentication accounts during your session.
- **QR Code Support** — Live camera scanning, QR image upload, and `otpauth://` / JSON import.
- **Clipboard Integration** — Explicit click-to-paste secret keys and one-click code copying with visual confirmation.
- **Strict Memory-Only Storage** — No `localStorage`, `sessionStorage`, `IndexedDB`, cookies, or backend database. Refreshing or closing the page clears all session data.
- **Zero External Tracking** — No analytics, third-party trackers, or external font/CDN dependencies.
- **Offline Ready (Post-Load)** — Once loaded, token generation works offline as long as your device clock is accurate.
- **Responsive Design** — Crafted for desktop, laptop, tablet, and mobile viewports.

> Only time-based OTP (`TOTP`) is supported. Counter-based `HOTP` URIs are rejected.

## Privacy Note

No JavaScript application can guarantee forensic zeroization of secrets from operating-system memory, browser internals, crash dumps, or OS clipboard history. Always use trusted devices and securely back up your original recovery codes and secret keys offline.

## Local Development

```bash
cd website
npm install
npm run dev
```

Build for production:

```bash
cd website
npm run build
npm run preview
```

## Render Deployment (Static Site)

This repository deploys directly to Render as a Static Site:

- **Root Directory:** `website`
- **Build Command:** `npm install && npm run build`
- **Publish Directory:** `dist`

The root `render.yaml` Blueprint configures security headers including a strict Content Security Policy (`connect-src 'self'`, `font-src 'self'`, `frame-ancestors 'none'`) and `Permissions-Policy: camera=(self)` for local QR scanning.
