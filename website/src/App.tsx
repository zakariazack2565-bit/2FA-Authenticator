import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { BrowserMultiFormatReader } from "@zxing/browser";
import { CreatorSplash } from "./components/CreatorSplash";
import { LegalModal } from "./components/LegalModal";
import { Navbar } from "./components/Navbar";
import { QrScannerModal } from "./components/QrScannerModal";
import { ToastContainer } from "./components/ToastContainer";
import { useClipboard } from "./hooks/useClipboard";
import { useClock } from "./hooks/useClock";
import { useToast } from "./hooks/useToast";
import {
  createAccount,
  isLikelyQrImage,
  parseImportText,
  parseOtpAuthUri
} from "./lib/totp";
import { AuthenticatorDashboard } from "./sections/AuthenticatorDashboard";
import { FaqSection } from "./sections/FaqSection";
import { FeaturesSection } from "./sections/FeaturesSection";
import { Footer } from "./sections/Footer";
import { HowItWorksSection } from "./sections/HowItWorksSection";
import { LandingHero } from "./sections/LandingHero";
import { PrivacySection } from "./sections/PrivacySection";
import type { Account, CreateAccountInput, LegalDocId } from "./types";

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  // STRICTLY in-memory React state: never persisted to localStorage, sessionStorage, IndexedDB, or cookies.
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [scannerOpen, setScannerOpen] = useState(false);
  const [isImporting, setIsImporting] = useState(false);
  const [legalDoc, setLegalDoc] = useState<LegalDocId | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const secretInputRef = useRef<HTMLInputElement>(null);

  const now = useClock(150);
  const { copiedKey, copyText, readText } = useClipboard();
  const { toasts, push: pushToast, dismiss: dismissToast } = useToast();

  // Clear in-memory account state when leaving or unloading the page
  useEffect(() => {
    const clearMemory = () => {
      setAccounts([]);
      setSelectedId(null);
    };
    window.addEventListener("pagehide", clearMemory);
    return () => {
      window.removeEventListener("pagehide", clearMemory);
      clearMemory();
    };
  }, []);

  const selectedIndex = useMemo(() => {
    if (accounts.length === 0) return -1;
    const idx = accounts.findIndex((a) => a.id === selectedId);
    return idx >= 0 ? idx : 0;
  }, [accounts, selectedId]);

  const selectedAccount = selectedIndex >= 0 ? accounts[selectedIndex] : null;

  const handleAddAccount = useCallback(
    (input: CreateAccountInput): boolean => {
      try {
        const account = createAccount(input);
        setAccounts((prev) => [account, ...prev]);
        setSelectedId(account.id);
        pushToast(
          `Added ${account.issuer || account.label} to session memory.`,
          "success"
        );
        return true;
      } catch (err) {
        pushToast(
          err instanceof Error ? err.message : "Could not add account.",
          "error"
        );
        return false;
      }
    },
    [pushToast]
  );

  const handleAccountScanned = useCallback(
    (account: Account) => {
      setAccounts((prev) => [account, ...prev]);
      setSelectedId(account.id);
      setScannerOpen(false);
      pushToast(
        `QR scanned. Added ${account.issuer || account.label} to session memory.`,
        "success"
      );
    },
    [pushToast]
  );

  const handleRemoveAccount = useCallback(
    (id: string) => {
      setAccounts((prev) => {
        const next = prev.filter((item) => item.id !== id);
        if (selectedId === id) {
          setSelectedId(next[0]?.id ?? null);
        }
        return next;
      });
      pushToast("Account removed from session memory.", "info");
    },
    [selectedId, pushToast]
  );

  const handleClearAll = useCallback(() => {
    setAccounts([]);
    setSelectedId(null);
    pushToast("All session keys cleared from memory.", "info");
  }, [pushToast]);

  const handleCopyCode = useCallback(
    async (code: string, key: string) => {
      const result = await copyText(code, key);
      if (result.ok) {
        pushToast("Verification code copied to clipboard.", "success", 2500);
      } else {
        pushToast(result.error || "Unable to copy code.", "error");
      }
    },
    [copyText, pushToast]
  );

  const handleFileChange = async (file?: File) => {
    if (!file) return;
    setIsImporting(true);
    try {
      if (isLikelyQrImage(file)) {
        const objectUrl = URL.createObjectURL(file);
        try {
          const reader = new BrowserMultiFormatReader();
          const result = await reader.decodeFromImageUrl(objectUrl);
          const account = parseOtpAuthUri(result.getText());
          setAccounts((prev) => [account, ...prev]);
          setSelectedId(account.id);
          pushToast(
            `QR image decoded. Added ${account.issuer || account.label}.`,
            "success"
          );
        } catch (err) {
          pushToast(
            err instanceof Error && err.message.includes("otpauth")
              ? err.message
              : "No readable otpauth:// TOTP QR code was found in that image.",
            "error"
          );
        } finally {
          URL.revokeObjectURL(objectUrl);
        }
      } else {
        const text = await file.text();
        const imported = parseImportText(text);
        setAccounts((prev) => [...imported, ...prev]);
        if (imported[0]) {
          setSelectedId(imported[0].id);
        }
        pushToast(
          `Imported ${imported.length} account${imported.length === 1 ? "" : "s"} into session memory.`,
          "success"
        );
      }
    } catch (err) {
      pushToast(
        err instanceof Error ? err.message : "Failed to import file.",
        "error"
      );
    } finally {
      setIsImporting(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const triggerFileUpload = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#080B12] text-[#EDF1F8]">
      {/* Hidden file input for QR images, otpauth .txt, and JSON imports */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*,.json,.txt,application/json,text/plain"
        hidden
        onChange={(e) => {
          void handleFileChange(e.target.files?.[0]);
        }}
      />

      {/* Creator splash screen */}
      {showSplash && <CreatorSplash onDismiss={() => setShowSplash(false)} />}

      {/* Main Website Shell */}
      <Navbar
        accountCount={accounts.length}
        onReplaySplash={() => setShowSplash(true)}
      />

      <main>
        <AuthenticatorDashboard
          accounts={accounts}
          selectedAccount={selectedAccount}
          selectedIndex={selectedIndex}
          now={now}
          copiedKey={copiedKey}
          isImporting={isImporting}
          secretInputRef={secretInputRef}
          onAddAccount={handleAddAccount}
          onSelectAccount={setSelectedId}
          onCopyCode={(code, key) => void handleCopyCode(code, key)}
          onRemoveAccount={handleRemoveAccount}
          onClearAll={handleClearAll}
          onOpenScanner={() => setScannerOpen(true)}
          onTriggerFileUpload={triggerFileUpload}
          onPasteRead={readText}
          onNotify={pushToast}
        />

        <div
          aria-hidden="true"
          className="mx-auto h-px max-w-7xl bg-gradient-to-r from-transparent via-slate-800 to-transparent"
        />

        <LandingHero />
        <FeaturesSection />
        <HowItWorksSection />
        <PrivacySection />
        <FaqSection />
      </main>

      <Footer onOpenLegal={setLegalDoc} />

      {/* Modals & Notifications */}
      <QrScannerModal
        open={scannerOpen}
        onClose={() => setScannerOpen(false)}
        onAccountScanned={handleAccountScanned}
        onUploadImageClick={triggerFileUpload}
      />

      <LegalModal docId={legalDoc} onClose={() => setLegalDoc(null)} />

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
