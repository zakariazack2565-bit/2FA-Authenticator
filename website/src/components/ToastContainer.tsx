import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";
import type { ToastItem } from "../types";

interface ToastContainerProps {
  toasts: ToastItem[];
  onDismiss: (id: string) => void;
}

export function ToastContainer({ toasts, onDismiss }: ToastContainerProps) {
  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      aria-atomic="false"
      className="pointer-events-none fixed bottom-4 right-4 z-50 flex w-[calc(100%-2rem)] max-w-sm flex-col gap-2.5 sm:bottom-6 sm:right-6"
    >
      {toasts.map((toast) => {
        const styles =
          toast.variant === "success"
            ? "border-emerald-500/45 bg-[#091815]/95 text-emerald-200 shadow-[0_12px_36px_rgba(0,0,0,0.65),0_0_24px_-8px_rgba(16,185,129,0.5)]"
            : toast.variant === "error"
              ? "border-crimson-500/55 bg-[#1B0D14]/95 text-rose-200 shadow-[0_12px_36px_rgba(0,0,0,0.65),0_0_24px_-8px_rgba(244,63,94,0.55)]"
              : "border-slate-600/50 bg-[#0E1626]/95 text-slate-100 shadow-[0_12px_36px_rgba(0,0,0,0.65)]";

        const Icon =
          toast.variant === "success"
            ? CheckCircle2
            : toast.variant === "error"
              ? AlertCircle
              : Info;

        return (
          <div
            key={toast.id}
            role={toast.variant === "error" ? "alert" : "status"}
            className={`animate-toast-in pointer-events-auto flex items-start gap-3 rounded-2xl border px-4 py-3 text-xs leading-relaxed backdrop-blur-xl sm:text-[13px] ${styles}`}
          >
            <Icon className="mt-0.5 h-4 w-4 shrink-0" />
            <span className="flex-1 font-medium">{toast.message}</span>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              aria-label="Dismiss notification"
              className="rounded-lg p-0.5 opacity-70 transition-opacity hover:opacity-100"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
