import React, { createContext, useContext, useState, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { CheckCircle2, Info, AlertTriangle, AlertCircle, X } from "lucide-react";

export type ToastType = "success" | "info" | "warning" | "error";

interface ToastMessage {
  id: string;
  message: string;
  type: ToastType;
}

interface ToastContextType {
  showToast: (message: string, type?: ToastType) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { i18n } = useTranslation();
  const lang = i18n.language === "gu" ? "gu" : "en";
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const showToast = useCallback((message: string, type: ToastType = "info") => {
    const id = "toast-" + Date.now() + "-" + Math.random().toString(36).substr(2, 5);
    setToasts((prev) => [...prev, { id, message, type }]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {/* Toast floating container */}
      <aside
        aria-live="polite"
        aria-label={lang === "gu" ? "સૂચનાઓ" : "Notifications"}
        className="fixed bottom-20 left-4 right-4 sm:left-6 sm:right-auto z-50 flex flex-col gap-2 sm:max-w-sm pointer-events-none"
      >
        {toasts.map((toast) => {
          const icons = {
            success: <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />,
            info: <Info className="w-5 h-5 text-sky-500 shrink-0" />,
            warning: <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />,
            error: <AlertCircle className="w-5 h-5 text-rose-500 shrink-0" />,
          };

          const borderColors = {
            success: "border-emerald-200 bg-white text-gray-900 shadow-lg shadow-emerald-500/10",
            info: "border-sky-200 bg-white text-gray-900 shadow-lg shadow-sky-500/10",
            warning: "border-amber-200 bg-white text-gray-900 shadow-lg shadow-amber-500/10",
            error: "border-rose-200 bg-white text-gray-900 shadow-lg shadow-rose-500/10",
          };

          return (
            <div
              key={toast.id}
              role="status"
              className={`pointer-events-auto flex items-center justify-between gap-3 px-4 py-3 rounded-xl border text-sm font-medium animate-toast-in ${borderColors[toast.type]}`}
            >
              <div className="flex items-center gap-2.5">
                {icons[toast.type]}
                <span className="leading-snug">{toast.message}</span>
              </div>
              <button
                type="button"
                onClick={() => removeToast(toast.id)}
                className="text-slate-600 hover:text-slate-900 p-2 rounded-md transition-colors min-h-[36px] min-w-[36px] flex items-center justify-center shrink-0"
                aria-label={lang === "gu" ? "સૂચના બંધ કરો" : "Close notification"}
              >
                <X size={14} />
              </button>
            </div>
          );
        })}
      </aside>
    </ToastContext.Provider>
  );
};

export const useToast = (): ToastContextType => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
};
