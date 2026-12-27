import { useCallback, useEffect, useRef, useState } from "react";

interface ClipboardCopyResult {
  ok: boolean;
  error?: string;
}

export function useClipboard() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const copyText = useCallback(async (text: string, key = "default"): Promise<ClipboardCopyResult> => {
    let copied = false;

    if (typeof navigator !== "undefined" && navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        copied = true;
      } catch {
        copied = false;
      }
    }

    if (!copied) {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.setAttribute("readonly", "true");
        textarea.style.position = "fixed";
        textarea.style.left = "-9999px";
        textarea.style.top = "-9999px";
        document.body.appendChild(textarea);
        textarea.select();
        copied = document.execCommand("copy");
        document.body.removeChild(textarea);
      } catch {
        copied = false;
      }
    }

    if (!copied) {
      return {
        ok: false,
        error: "Clipboard access was blocked. Select the code and copy it manually."
      };
    }

    setCopiedKey(key);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setCopiedKey(null);
      timerRef.current = null;
    }, 2000);

    return { ok: true };
  }, []);

  const readText = useCallback(async (): Promise<{ text: string | null; error?: string }> => {
    if (typeof navigator === "undefined" || !navigator.clipboard || typeof navigator.clipboard.readText !== "function") {
      return {
        text: null,
        error: "Clipboard reading is unavailable in this browser. Press Ctrl+V / Cmd+V directly in the input field."
      };
    }

    try {
      const value = await navigator.clipboard.readText();
      if (!value || !value.trim()) {
        return {
          text: null,
          error: "Your clipboard appears to be empty."
        };
      }
      return { text: value.trim() };
    } catch {
      return {
        text: null,
        error: "Clipboard permission was denied. Press Ctrl+V / Cmd+V inside the Secret Key input instead."
      };
    }
  }, []);

  return { copiedKey, copyText, readText };
}
