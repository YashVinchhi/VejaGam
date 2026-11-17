import React, { useState, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { AlertCircle, TrendingUp, Heart, X, Check, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

/**
 * <WelcomeModal>: A dismissible, keyboard-accessible 3-step welcome
 * guidance stored in localStorage.
 */
export const WelcomeModal: React.FC = () => {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    try {
      const dismissed = localStorage.getItem("vejagam_welcome_dismissed");
      if (!dismissed) {
        // Small delay so page renders smoothly
        const timer = setTimeout(() => setIsOpen(true), 600);
        return () => clearTimeout(timer);
      }
    } catch {}
  }, []);

  useEffect(() => {
    if (isOpen) {
      closeButtonRef.current?.focus();
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          handleDismiss();
        }
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => window.removeEventListener("keydown", handleKeyDown);
    }
  }, [isOpen]);

  const handleDismiss = () => {
    try {
      localStorage.setItem("vejagam_welcome_dismissed", "true");
    } catch {}
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-modal-title"
    >
      <div
        ref={modalRef}
        className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden text-slate-800 p-6 sm:p-8 animate-toast-spring"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-saffron-700 bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
              {t("micro.welcomeSubtitle")}
            </span>
            <h2
              id="welcome-modal-title"
              className="text-xl sm:text-2xl font-black text-slate-900 mt-2"
            >
              {t("micro.welcomeTitle")}
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            onClick={handleDismiss}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
            aria-label={t("common.close")}
          >
            <X size={20} />
          </button>
        </div>

        {/* 3 Steps */}
        <div className="space-y-3.5 my-6">
          <div className="flex items-start gap-3.5 p-3 rounded-2xl bg-orange-50/60 border border-orange-200/80">
            <div className="p-2.5 rounded-xl bg-orange-600 text-white shrink-0">
              <AlertCircle size={20} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                {t("micro.welcomeStep1Title")}
              </h3>
              <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                {t("micro.welcomeStep1Desc")}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 p-3 rounded-2xl bg-sky-50/60 border border-sky-200/80">
            <div className="p-2.5 rounded-xl bg-sky-700 text-white shrink-0">
              <TrendingUp size={20} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                {t("micro.welcomeStep2Title")}
              </h3>
              <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                {t("micro.welcomeStep2Desc")}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 p-3 rounded-2xl bg-emerald-50/60 border border-emerald-200/80">
            <div className="p-2.5 rounded-xl bg-emerald-700 text-white shrink-0">
              <Heart size={20} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                {t("micro.welcomeStep3Title")}
              </h3>
              <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                {t("micro.welcomeStep3Desc")}
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            onClick={handleDismiss}
            className="btn-primary w-full sm:flex-1 text-xs py-3"
          >
            <Check size={16} />
            <span>{t("micro.welcomeDismiss")}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
