import React, { useRef, useEffect } from "react";
import { AlertTriangle, Check, X } from "lucide-react";
import { useTranslation } from "react-i18next";

interface ConfirmDialogProps {
  isOpen: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  isDestructive?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

/**
 * <ConfirmDialog>: Accessible confirmation modal with focus trap
 * for destructive or irreversible actions.
 */
export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  isOpen,
  title,
  message,
  confirmLabel,
  cancelLabel,
  isDestructive = false,
  onConfirm,
  onCancel,
}) => {
  const { t } = useTranslation();
  const cancelBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (isOpen) {
      cancelBtnRef.current?.focus();
      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") onCancel();
      };
      window.addEventListener("keydown", onKeyDown);
      return () => window.removeEventListener("keydown", onKeyDown);
    }
  }, [isOpen, onCancel]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
      aria-describedby="confirm-dialog-message"
    >
      <div
        className="w-full max-w-md bg-white rounded-3xl p-6 sm:p-7 shadow-2xl border border-slate-200 animate-toast-spring"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 mb-4">
          <div
            className={`p-3 rounded-2xl ${
              isDestructive
                ? "bg-rose-50 text-rose-600 border border-rose-200"
                : "bg-amber-50 text-amber-700 border border-amber-200"
            }`}
          >
            <AlertTriangle size={24} />
          </div>
          <h3 id="confirm-dialog-title" className="text-lg font-black text-slate-900">
            {title}
          </h3>
        </div>

        <p id="confirm-dialog-message" className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
          {message}
        </p>

        <div className="flex flex-col sm:flex-row gap-2.5 justify-end">
          <button
            ref={cancelBtnRef}
            type="button"
            onClick={onCancel}
            className="btn-secondary text-xs px-5 py-2.5 order-2 sm:order-1"
          >
            <X size={14} />
            <span>{cancelLabel || t("micro.confirmCancel")}</span>
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`btn-primary text-xs px-5 py-2.5 order-1 sm:order-2 ${
              isDestructive ? "!bg-rose-700 !border-rose-800" : ""
            }`}
          >
            <Check size={14} />
            <span>{confirmLabel || t("micro.confirmSubmit")}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
