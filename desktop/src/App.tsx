import { useEffect, useMemo, useRef, useState } from "react";
import { BrowserMultiFormatReader } from "@zxing/browser";
import { createAccount, generateCode, parseImportText, parseOtpAuthUri } from "./totp";
import type { Account, HashAlgorithm } from "./types";

function remaining(period: number, now: number) {
  return period - (Math.floor(now / 1000) % period);
}
function maskSecret(secret: string) {
  return `${secret.slice(0, 4)}${"•".repeat(Math.max(8, secret.length - 8))}${secret.slice(-4)}`;
}


function CreatorSplash({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const timer = window.setTimeout(onDone, 2600);
    return () => window.clearTimeout(timer);
  }, [onDone]);
  return (
    <div className="creator-splash">
      <div className="splash-mark">2F</div>
      <div className="splash-title">2FA <b>LIVE CODE</b></div>
      <div className="splash-subtitle">Privacy-first authenticator</div>
      <div className="splash-divider" />
      <h2>This tool was made by <span>TheZack :KING:</span></h2>
      <a href="https://zack-portfolio.onrender.com" target="_blank" rel="noreferrer">Website: zack-portfolio.onrender.com</a>
      <a href="https://t.me/thezack_0_PersonalDM" target="_blank" rel="noreferrer">Telegram: @thezack_0_PersonalDM</a>
      <div className="splash-status"><i /> INITIALIZING SECURE SESSION</div>
    </div>
  );
}

export default function App() {
  const [splashVisible, setSplashVisible] = useState(true);
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [now, setNow] = useState(Date.now());
  const [secret, setSecret] = useState("");
  const [label, setLabel] = useState("");
  const [issuer, setIssuer] = useState("");
  const [algorithm, setAlgorithm] = useState<HashAlgorithm>("SHA1");
  const [digits, setDigits] = useState<6 | 8>(6);
  const [period, setPeriod] = useState(30);
  const [showSecret, setShowSecret] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [scannerOpen, setScannerOpen] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const readerRef = useRef<BrowserMultiFormatReader | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 200);
    const clear = () => setAccounts([]);
    window.addEventListener("pagehide", clear);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("pagehide", clear);
      readerRef.current?.reset();
      setAccounts([]);
    };
  }, []);

  useEffect(() => {
    if (!scannerOpen || !videoRef.current) return;
    const reader = new BrowserMultiFormatReader();
    readerRef.current = reader;
    let active = true;
    reader.decodeFromVideoDevice(undefined, videoRef.current, (result) => {
      if (!active || !result) return;
      try {
        const account = parseOtpAuthUri(result.getText());
        setAccounts(old => [...old, account]);
        setSelected(account.id);
        setScannerOpen(false);
        setError("");
        setNotice("QR code scanned. Account added to this session.");
      } catch (e) {
        setError(e instanceof Error ? e.message : "Unable to read this QR code.");
      }
    }).catch(e => {
      setError(e instanceof Error ? e.message : "Camera could not be started.");
      setScannerOpen(false);
    });
    return () => {
      active = false;
      reader.reset();
      readerRef.current = null;
    };
  }, [scannerOpen]);

  const addAccount = () => {
    try {
      const account = createAccount({ secret, label, issuer, algorithm, digits, period });
      setAccounts(old => [...old, account]);
      setSelected(account.id);
      setSecret("");
      setLabel("");
      setIssuer("");
      setError("");
      setNotice("Account added to memory. It will not be saved after closing the app.");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not add account.");
    }
  };

  const importFile = async (file?: File) => {
    if (!file) return;
    try {
      const text = await file.text();
      const imported = parseImportText(text);
      setAccounts(old => [...old, ...imported]);
      if (imported[0]) setSelected(imported[0].id);
      setNotice(`${imported.length} account(s) imported into memory only.`);
      setError("");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Import failed.");
    } finally {
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  const finishSplash = () => setSplashVisible(false);

  const selectedAccount = useMemo(
    () => accounts.find(account => account.id === selected) ?? accounts[0],
    [accounts, selected]
  );

  const copyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setNotice("Code copied.");
      setError("");
    } catch {
      setError("Clipboard access was blocked. Select and copy the code manually.");
    }
  };

  const removeAccount = (id: string) => {
    setAccounts(old => old.filter(account => account.id !== id));
    if (selected === id) setSelected(accounts.find(a => a.id !== id)?.id ?? null);
    setNotice("Account removed from memory.");
  };

  const clearAll = () => {
    setAccounts([]);
    setSelected(null);
    setNotice("All accounts cleared from memory.");
  };

  const onQrImage = async (file?: File) => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    try {
      const reader = new BrowserMultiFormatReader();
      const result = await reader.decodeFromImageUrl(url);
      const account = parseOtpAuthUri(result.getText());
      setAccounts(old => [...old, account]);
      setSelected(account.id);
      setNotice("QR image scanned and account added to memory.");
      setError("");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not decode QR image.");
    } finally {
      URL.revokeObjectURL(url);
    }
  };

  return (
    splashVisible ? <CreatorSplash onDone={finishSplash} /> : <main className="shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="2FA Live Code home">
          <span className="brand-mark">2F</span>
          <span>2FA <b>LIVE CODE</b></span>
        </a>
        <div className="top-actions">
          <span className="privacy-pill"><i /> LOCAL ONLY</span>
          <button className="button button-quiet" onClick={() => setShowPrivacy(v => !v)}>
            {showPrivacy ? "Close privacy" : "Privacy details"}
          </button>
        </div>
      </header>

      <section className="hero">
        <div className="eyebrow"><span className="pulse" /> PRIVATE AUTHENTICATOR</div>
        <h1>Your codes.<br /><em>Your device.</em></h1>
        <p>Generate time-based one-time passwords without sending your secrets anywhere.</p>
      </section>

      {showPrivacy && (
        <section className="notice-panel">
          <strong>Privacy by design</strong>
          <p>Accounts are held in application memory only. This app does not write secrets to a database, localStorage, cookies, or a server. Imported files are read in memory and are not retained by the app. Closing or refreshing the app clears the session.</p>
          <p className="muted">Avoid using this tool on a shared or compromised device. Clearing app memory cannot guarantee secure erasure from browser, operating-system, or memory-management internals.</p>
        </section>
      )}

      <div className="workspace">
        <section className="panel add-panel">
          <div className="panel-heading">
            <div><span className="section-kicker">GET STARTED</span><h2>Add an account</h2></div>
            <span className="step">01 / 02</span>
          </div>
          <label className="field-label" htmlFor="secret">Authenticator secret</label>
          <div className="secret-input">
            <input id="secret" value={secret} onChange={e => setSecret(e.target.value)} type={showSecret ? "text" : "password"} placeholder="Enter Base32 secret key" autoComplete="off" spellCheck={false} />
            <button className="reveal" onClick={() => setShowSecret(v => !v)} type="button">{showSecret ? "Hide" : "Show"}</button>
          </div>
          <div className="two-fields">
            <div><label className="field-label" htmlFor="issuer">Issuer <small>optional</small></label><input id="issuer" value={issuer} onChange={e => setIssuer(e.target.value)} placeholder="e.g. Example" autoComplete="off" /></div>
            <div><label className="field-label" htmlFor="label">Account label <small>optional</small></label><input id="label" value={label} onChange={e => setLabel(e.target.value)} placeholder="e.g. personal@email.com" autoComplete="off" /></div>
          </div>
          <button className="advanced-toggle" onClick={() => setShowAdvanced(v => !v)} type="button">⚙ Advanced TOTP settings</button>
          {showAdvanced && <div className="advanced-grid">
            <div><label className="field-label">Algorithm</label><select value={algorithm} onChange={e => setAlgorithm(e.target.value as HashAlgorithm)}><option>SHA1</option><option>SHA256</option><option>SHA512</option></select></div>
            <div><label className="field-label">Digits</label><select value={digits} onChange={e => setDigits(Number(e.target.value) as 6 | 8)}><option value={6}>6 digits</option><option value={8}>8 digits</option></select></div>
            <div><label className="field-label">Period</label><select value={period} onChange={e => setPeriod(Number(e.target.value))}><option value={15}>15 seconds</option><option value={30}>30 seconds</option><option value={45}>45 seconds</option><option value={60}>60 seconds</option><option value={90}>90 seconds</option><option value={120}>120 seconds</option></select></div>
          </div>}
          <button className="button button-primary full" onClick={addAccount} disabled={!secret.trim()}>＋ Generate account</button>
          <div className="or-divider"><span>OR ADD WITH QR</span></div>
          <div className="button-row">
            <button className="button button-secondary" onClick={() => { setError(""); setScannerOpen(true); }}>▦ Scan QR code</button>
            <button className="button button-secondary" onClick={() => fileRef.current?.click()}>↑ Import file</button>
            <input ref={fileRef} type="file" accept=".json,.txt,application/json,text/plain,image/*" hidden onChange={e => {
              const f = e.target.files?.[0];
              if (f?.type.startsWith("image/")) void onQrImage(f);
              else void importFile(f);
            }} />
          </div>
          <p className="microcopy">Supports Base32 secrets, TOTP QR codes and JSON imports.</p>
        </section>

        <section className="panel codes-panel">
          <div className="panel-heading">
            <div><span className="section-kicker">LIVE AUTHENTICATION</span><h2>Your accounts <span className="count">{accounts.length}</span></h2></div>
            {accounts.length > 0 && <button className="text-button danger" onClick={clearAll}>Clear all</button>}
          </div>
          {accounts.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">◈</div>
              <h3>No accounts yet</h3>
              <p>Add a secret or scan an authenticator QR code to see your live codes here.</p>
            </div>
          ) : (
            <div className="account-list">
              {accounts.map(account => {
                const left = remaining(account.period, now);
                const code = generateCode(account, now);
                const progress = (left / account.period) * 100;
                return (
                  <article className={`account-card ${selectedAccount?.id === account.id ? "active" : ""}`} key={account.id} onClick={() => setSelected(account.id)}>
                    <div className="account-top">
                      <div className="account-avatar">{(account.issuer || account.label).slice(0, 1).toUpperCase()}</div>
                      <div className="account-meta"><strong>{account.label}</strong><span>{account.issuer || "Personal account"} · {account.algorithm}</span></div>
                      <button className="icon-button remove" title="Remove account" onClick={e => { e.stopPropagation(); removeAccount(account.id); }}>×</button>
                    </div>
                    <div className="code-line">
                      <div className="code">{code.match(/.{1,3}/g)?.join(" ")}</div>
                      <button className="copy-button" onClick={e => { e.stopPropagation(); void copyCode(code); }}>Copy ↗</button>
                    </div>
                    <div className="timer-row"><span>{left}s remaining</span><span>{account.digits} digits · {account.period}s</span></div>
                    <div className="progress-track"><div className="progress-fill" style={{ width: `${progress}%` }} /></div>
                    <div className="account-secret">SECRET&nbsp; <span>{maskSecret(account.secret)}</span></div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>

      {(error || notice) && <div className={`toast ${error ? "toast-error" : ""}`} role="status">
        <span>{error || notice}</span><button onClick={() => { setError(""); setNotice(""); }}>×</button>
      </div>}

      {scannerOpen && <div className="modal-backdrop" role="presentation" onClick={() => setScannerOpen(false)}>
        <div className="scanner-modal" role="dialog" aria-modal="true" aria-labelledby="scanner-title" onClick={e => e.stopPropagation()}>
          <div className="modal-head"><div><span className="section-kicker">CAMERA ACCESS</span><h2 id="scanner-title">Scan authenticator QR</h2></div><button className="icon-button" onClick={() => setScannerOpen(false)}>×</button></div>
          <video ref={videoRef} className="scanner-video" muted playsInline />
          <p className="microcopy">Point your camera at an authenticator setup QR code. Camera access is used locally for scanning.</p>
          <button className="button button-secondary full" onClick={() => setScannerOpen(false)}>Cancel scan</button>
        </div>
      </div>}

      <footer><span>2FA LIVE CODE</span><span>Built for privacy. Runs locally.</span></footer>
    </main>
  );
}
