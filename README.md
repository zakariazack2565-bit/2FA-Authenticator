# 2FA Live Code — TheZack

Two separate applications with independent source folders:

- `website/` — React/Vite website, deployed as a Render Static Site from GitHub.
- `desktop/` — Electron Windows desktop application, packaged as standalone `.exe` files.

## Attribution

Both apps show this startup message:

> This tool was made by TheZack :KING:

Website: https://zack-portfolio.onrender.com  
Telegram: https://t.me/thezack_0_PersonalDM

## Website: GitHub → Render

1. Push this repository to GitHub.
2. In Render, create a **Static Site** and connect the repository.
3. Set Root Directory to `website`.
4. Build Command: `npm install && npm run build`
5. Publish Directory: `dist`

The root `render.yaml` also contains this static-site configuration if using Render Blueprint.

## Desktop: standalone Windows EXE

The person using the desktop app does not install Node.js, npm, Python, or Electron separately. Electron Builder packages the Chromium/Node runtime with the app.

The repository includes a GitHub Actions workflow at `.github/workflows/windows-desktop.yml`:
- Push a tag such as `v1.0.0` to build Windows `.exe` files.
- Or run the workflow manually from GitHub Actions.
- Download the generated artifact, or download `.exe` assets from the GitHub Release for a version tag.

The build machine/CI does need Node.js and npm to compile and package the app. **End users do not.**

Desktop outputs:
- `2FA Live Code Setup ... .exe` — installer.
- `2FA-Live-Code-Portable-1.0.0.exe` — portable app; double-click to run without a separate runtime installation.

## Local development (maintainers only)

Website:
```bash
cd website
npm install
npm run dev
```

Desktop:
```bash
cd desktop
npm install
npm run desktop:dev
npm run desktop:dist
```

## Privacy

- TOTP generation happens locally using OTPAuth.
- No backend, account service, database, analytics, or secret sync.
- No localStorage, sessionStorage, IndexedDB, or cookies for account secrets.
- Secrets are held in application memory and cleared from app state on close/refresh.
- Camera QR scanning is performed locally.
- Imported JSON / otpauth data is parsed locally.
- Desktop blocks remote requests and loads its packaged local UI.

No JavaScript application can promise forensic zeroization of secrets from OS-managed memory, crash dumps, clipboard history, or garbage-collected memory. Users should use trusted devices. Clipboard contents are controlled by the operating system and may remain in clipboard history.

## Supported features

Multiple TOTP accounts, manual Base32 secret entry, QR camera scan, QR image import, JSON import, copy code, countdown, SHA1/SHA256/SHA512, 6/8 digits, configurable period, remove account, clear all accounts.

Only TOTP is supported. HOTP QR codes are rejected.
