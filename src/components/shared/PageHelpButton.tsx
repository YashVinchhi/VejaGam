import React, { useState, useRef, useEffect } from "react";
import { HelpCircle, X, Info } from "lucide-react";
import { useTranslation } from "react-i18next";

interface PageHelpButtonProps {
  title: string;
  description: string;
  points?: string[];
  label?: string;
}

/**
 * <PageHelpButton>: An accessible '?' help button opening a short explainer modal/dialog.
 */
export const PageHelpButton: React.FC<PageHelpButtonProps> = ({
  title,
  description,
  points = [],
  label,
}) => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (isOpen) {
      closeBtnRef.current?.focus();
      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") setIsOpen(false);
      };
      window.addEventListener("keydown", onKeyDown);
      return () => window.removeEventListener("keydown", onKeyDown);
    }
  }, [isOpen]);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300 transition"
        aria-label={label || `${t("micro.explainerTitle")}: ${title}`}
        title={label || `${t("micro.explainerTitle")}: ${title}`}
      >
        <HelpCircle size={15} className="text-saffron-700 shrink-0" aria-hidden="true" />
        <span>{label || "?"}</span>
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="page-help-title"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="w-full max-w-md bg-white rounded-3xl p-6 sm:p-7 shadow-2xl border border-slate-200 animate-toast-spring"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-100 mb-4">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-orange-50 text-orange-700">
                  <Info size={18} />
                </div>
                <h3 id="page-help-title" className="text-base font-extrabold text-slate-900">
                  {title}
                </h3>
              </div>
              <button
                ref={closeBtnRef}
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-600 hover:text-slate-800 transition"
                aria-label={t("common.close")}
              >
                <X size={18} />
              </button>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
              {description}
            </p>

            {points.length > 0 && (
              <ul className="space-y-2 mb-6">
                {points.map((pt, i) => (
                  <li key={i} className="text-xs text-slate-700 flex items-start gap-2 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                    <span className="font-bold text-orange-600">•</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            )}

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="btn-secondary w-full text-xs py-2.5"
            >
              {t("common.close")}
            </button>
          </div>
        </div>
      )}
    </>
  );
};
