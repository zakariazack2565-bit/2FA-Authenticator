import { useEffect, useRef, useState } from "react";
import { BrowserMultiFormatReader } from "@zxing/browser";
import { AlertTriangle, Camera, Loader2, RefreshCw, Upload, X } from "lucide-react";
import { parseOtpAuthUri } from "../lib/totp";
import type { Account } from "../types";

interface QrScannerModalProps {
  open: boolean;
  onClose: () => void;
  onAccountScanned: (account: Account) => void;
  onUploadImageClick: () => void;
}

function getCameraErrorMessage(error: unknown): string {
  if (!window.isSecureContext) {
    return "Camera scanning requires a secure HTTPS connection (or localhost). You can upload a QR image instead.";
  }
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    return "This browser does not support live camera access. Use the Upload QR Image option instead.";
  }

  const errName = error instanceof DOMException ? error.name : error instanceof Error ? error.name : "";
  if (errName === "NotAllowedError" || errName === "PermissionDeniedError") {
    return "Camera permission was denied. Allow camera access in your browser settings, or upload a QR image instead.";
  }
  if (errName === "NotFoundError" || errName === "DevicesNotFoundError") {
    return "No camera device was detected on this system. You can upload a QR code image file instead.";
  }
  if (errName === "NotReadableError" || errName === "TrackStartError") {
    return "Your camera is currently in use by another application. Close it and retry, or upload a QR image.";
  }
  if (errName === "OverconstrainedError") {
    return "The selected camera could not meet the requested video constraints. Try switching cameras.";
  }

  return error instanceof Error
    ? error.message
    : "Unable to start camera scanner. Please upload a QR code image instead.";
}

export function QrScannerModal({
  open,
  onClose,
  onAccountScanned,
  onUploadImageClick
}: QrScannerModalProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [status, setStatus] = useState<"starting" | "scanning" | "error">("starting");
  const [errorMessage, setErrorMessage] = useState("");
  const [decodeHint, setDecodeHint] = useState("");
  const [devices, setDevices] = useState<MediaDeviceInfo[]>([]);
  const [selectedDeviceId, setSelectedDeviceId] = useState<string | undefined>(undefined);
  const [retryToken, setRetryToken] = useState(0);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    let controls: { stop: () => void } | null = null;
    const videoEl = videoRef.current;

    const startScanner = async () => {
      setStatus("starting");
      setErrorMessage("");
      setDecodeHint("");

      if (!window.isSecureContext) {
        setStatus("error");
        setErrorMessage(getCameraErrorMessage(null));
        return;
      }

      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setStatus("error");
        setErrorMessage(getCameraErrorMessage(null));
        return;
      }

      if (!videoEl) return;

      const reader = new BrowserMultiFormatReader();
      try {
        const videoDevices = await BrowserMultiFormatReader.listVideoInputDevices().catch(() => []);
        if (!cancelled) {
          setDevices(videoDevices);
        }

        const scannerControls = await reader.decodeFromVideoDevice(
          selectedDeviceId,
          videoEl,
          (result) => {
            if (cancelled || !result) return;
            const rawText = result.getText();
            try {
              const account = parseOtpAuthUri(rawText);
              cancelled = true;
              scannerControls.stop();
              onAccountScanned(account);
            } catch (err) {
              setDecodeHint(
                err instanceof Error
                  ? err.message
                  : "QR detected, but it is not a supported otpauth://totp/ code."
              );
            }
          }
        );

        controls = scannerControls;
        if (cancelled) {
          controls.stop();
          return;
        }
        setStatus("scanning");
      } catch (err) {
        if (!cancelled) {
          setStatus("error");
          setErrorMessage(getCameraErrorMessage(err));
        }
      }
    };

    void startScanner();

    return () => {
      cancelled = true;
      controls?.stop();
    };
  }, [open, selectedDeviceId, retryToken, onAccountScanned]);

  if (!open) return null;

  return (
    <div
      role="presentation"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="qr-scanner-title"
        onClick={(e) => e.stopPropagation()}
        className="glass-panel-crimson relative w-full max-w-lg overflow-hidden rounded-3xl p-5 sm:p-6"
      >
        {/* Header */}
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-crimson-400">
              Local Camera Access
            </p>
            <h2 id="qr-scanner-title" className="mt-1 text-lg font-bold text-white">
              Scan Authenticator QR Code
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close QR scanner"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-700/80 bg-navy-850/90 text-slate-300 transition-colors hover:border-crimson-400/70 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Camera switcher when multiple cameras exist */}
        {devices.length > 1 && (
          <div className="mb-3">
            <label htmlFor="camera-select" className="mb-1 block text-xs font-medium text-slate-400">
              Camera Device
            </label>
            <select
              id="camera-select"
              value={selectedDeviceId ?? ""}
              onChange={(e) => setSelectedDeviceId(e.target.value || undefined)}
              className="h-9 w-full rounded-xl border border-slate-700/80 bg-navy-950 px-3 text-xs text-slate-100 focus:border-crimson-400"
            >
              <option value="">Default camera</option>
              {devices.map((device, index) => (
                <option key={device.deviceId || index} value={device.deviceId}>
                  {device.label || `Camera ${index + 1}`}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Video viewport */}
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-slate-700/80 bg-[#05070C]">
          <video
            ref={videoRef}
            muted
            playsInline
            className={`h-full w-full object-cover ${status === "error" ? "opacity-20" : "opacity-100"}`}
          />

          {/* Starting overlay */}
          {status === "starting" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#060910]/85 px-6 text-center">
              <Loader2 className="h-7 w-7 animate-spin text-crimson-400" />
              <p className="text-sm font-medium text-slate-200">Requesting camera access…</p>
              <p className="text-xs text-slate-400">Frames are decoded locally inside your browser.</p>
            </div>
          )}

          {/* Live reticle overlay */}
          {status === "scanning" && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="relative h-52 w-52 max-w-[70%] sm:h-56 sm:w-56">
                <span className="absolute left-0 top-0 h-7 w-7 rounded-tl-xl border-l-[3px] border-t-[3px] border-emerald-400" />
                <span className="absolute right-0 top-0 h-7 w-7 rounded-tr-xl border-r-[3px] border-t-[3px] border-emerald-400" />
                <span className="absolute bottom-0 left-0 h-7 w-7 rounded-bl-xl border-b-[3px] border-l-[3px] border-emerald-400" />
                <span className="absolute bottom-0 right-0 h-7 w-7 rounded-br-xl border-b-[3px] border-r-[3px] border-emerald-400" />
                <span className="animate-scan-line absolute inset-x-3 h-0.5 bg-gradient-to-r from-transparent via-crimson-400 to-transparent shadow-[0_0_14px_rgba(244,63,94,0.9)]" />
              </div>
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-emerald-500/40 bg-navy-950/85 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-emerald-300 backdrop-blur-md">
                <Camera className="mr-1.5 inline h-3 w-3" />
                Align otpauth:// QR
              </div>
            </div>
          )}

          {/* Error state overlay */}
          {status === "error" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#090D16]/95 px-6 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-crimson-500/40 bg-crimson-500/15 text-crimson-400">
                <AlertTriangle className="h-6 w-6" />
              </div>
              <h3 className="text-sm font-bold text-white">Camera Unavailable</h3>
              <p className="max-w-sm text-xs leading-relaxed text-slate-300">{errorMessage}</p>
              <button
                type="button"
                onClick={() => setRetryToken((prev) => prev + 1)}
                className="mt-1 inline-flex items-center gap-1.5 rounded-xl border border-slate-600 bg-navy-800 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-crimson-400"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Retry Camera
              </button>
            </div>
          )}
        </div>

        {/* Non-TOTP or invalid QR warning */}
        {decodeHint && (
          <div
            role="alert"
            className="mt-3 flex items-start gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-xs text-amber-200"
          >
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{decodeHint}</span>
          </div>
        )}

        <p className="mt-3 text-xs leading-relaxed text-slate-400">
          Video frames are processed solely in your browser and never leave your device. Only{" "}
          <code className="rounded bg-navy-800 px-1 py-0.5 font-mono text-[11px] text-slate-200">
            otpauth://totp/
          </code>{" "}
          codes are accepted.
        </p>

        {/* Actions */}
        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => {
              onClose();
              onUploadImageClick();
            }}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-slate-600/80 bg-navy-800/90 px-4 text-xs font-semibold text-slate-100 transition-all hover:border-emerald-400/70 hover:bg-emerald-500/10 hover:text-emerald-200"
          >
            <Upload className="h-4 w-4" />
            Upload QR Image
          </button>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 items-center justify-center rounded-xl border border-slate-700/80 bg-navy-900 px-4 text-xs font-semibold text-slate-300 transition-colors hover:border-slate-500 hover:text-white"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
