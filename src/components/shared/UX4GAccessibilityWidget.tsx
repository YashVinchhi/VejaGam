import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import {
  Eye,
  Type,
  SunMoon,
  Sparkles,
  RotateCcw,
  X,
  Check,
  ZapOff,
  Link2,
  BookOpen,
} from "lucide-react";
import { useToast } from "../../context/ToastContext";

interface AccessibilityState {
  fontScale: number;
  contrast: "normal" | "dark" | "light";
  grayscale: boolean;
  dyslexia: boolean;
  highlightLinks: boolean;
  reduceMotion: boolean;
}

const DEFAULT_STATE: AccessibilityState = {
  fontScale: 100,
  contrast: "normal",
  grayscale: false,
  dyslexia: false,
  highlightLinks: false,
  reduceMotion: false,
};

export const UX4GAccessibilityWidget: React.FC = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language === "gu" ? "gu" : "en";
  const { showToast } = useToast();

  const [isOpen, setIsOpen] = useState(false);
  const [state, setState] = useState<AccessibilityState>(() => {
    try {
      const saved = localStorage.getItem("vejagam_access_prefs");
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (typeof parsed === "object" && parsed !== null && !Array.isArray(parsed)) {
          return { ...DEFAULT_STATE, ...(parsed as Partial<AccessibilityState>) };
        }
      }
    } catch {}
    return DEFAULT_STATE;
  });

  // Apply settings to DOM root whenever state changes
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isOpen && e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    const root = document.documentElement;

    root.style.setProperty("--ux4g-font-scale", `${state.fontScale}%`);

    root.classList.remove("theme-high-contrast-dark", "theme-high-contrast-light");
    if (state.contrast === "dark") {
      root.classList.add("theme-high-contrast-dark");
    } else if (state.contrast === "light") {
      root.classList.add("theme-high-contrast-light");
    }

    if (state.grayscale) {
      root.classList.add("theme-grayscale");
    } else {
      root.classList.remove("theme-grayscale");
    }

    if (state.dyslexia) {
      root.classList.add("theme-dyslexia");
    } else {
      root.classList.remove("theme-dyslexia");
    }

    if (state.highlightLinks) {
      root.classList.add("theme-highlight-links");
    } else {
      root.classList.remove("theme-highlight-links");
    }

    if (state.reduceMotion) {
      root.classList.add("theme-reduce-motion");
    } else {
      root.classList.remove("theme-reduce-motion");
    }

    try {
      localStorage.setItem("vejagam_access_prefs", JSON.stringify(state));
    } catch {}
  }, [state]);

  const updateSetting = <K extends keyof AccessibilityState>(
    key: K,
    val: AccessibilityState[K],
    label: string
  ) => {
    setState((prev) => ({ ...prev, [key]: val }));
    showToast(
      lang === "gu"
        ? `વિકલ્પ અપડેટ થયો: ${label}`
        : `Display preference: ${label}`,
      "info"
    );
  };

  const handleReset = () => {
    setState(DEFAULT_STATE);
    showToast(
      lang === "gu"
        ? "તમામ ડિસ્પ્લે વિકલ્પો સામાન્ય સ્થિતિમાં લવાયા છે"
        : "Display preferences reset to default",
      "success"
    );
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <div className="fixed bottom-20 right-4 sm:bottom-6 sm:right-6 z-40">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="group flex items-center gap-2.5 bg-gradient-to-r from-slate-900 to-slate-800 text-white hover:from-slate-800 hover:to-slate-700 p-3 sm:px-4 sm:py-3 rounded-full shadow-2xl shadow-slate-950/40 transition-all duration-300 hover:scale-105 active:scale-95 border border-white/20 min-h-[44px] min-w-[44px]"
          aria-label={t("ux4g.accessibilityOptions")}
          title={t("ux4g.accessibilityOptions")}
          aria-expanded={isOpen}
        >
          <div className="relative">
            <Eye className="w-5 h-5 text-amber-400 group-hover:rotate-12 transition-transform" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-emerald-400 rounded-full animate-ping" />
          </div>
          <span className="hidden sm:inline font-bold text-xs tracking-wide text-white">
            {lang === "gu" ? "સુગમ્યતા" : "Display & Access"}
          </span>
        </button>
      </div>

      {/* Floating Modal / Panel */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-end sm:p-6 bg-black/45 backdrop-blur-xs transition-opacity"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl border border-slate-200 overflow-hidden text-slate-800 p-6 space-y-5 animate-toast-spring max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="accessibility-panel-title"
          >
            {/* Header */}
            <div className="flex items-center justify-between pb-3.5 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-slate-900 text-amber-400 rounded-xl">
                  <Eye className="w-5 h-5" />
                </div>
                <div>
                  <h3
                    id="accessibility-panel-title"
                    className="font-extrabold text-base text-slate-900 leading-tight"
                  >
                    {t("ux4g.accessibilityWidgetTitle")}
                  </h3>
                  <p className="text-[11px] text-slate-500 font-medium">
                    {lang === "gu"
                      ? "રાષ્ટ્રીય સુગમ્યતા માપદંડ (WCAG 2.1 AA)"
                      : "National Accessibility Standards (WCAG 2.1 AA)"}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition"
                aria-label={t("common.close")}
              >
                <X size={18} />
              </button>
            </div>

            {/* 1. Text Size Scaling */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                <span className="flex items-center gap-1.5">
                  <Type size={15} className="text-slate-800" />
                  {t("ux4g.textSize")}
                </span>
                <span className="text-[11px] text-slate-600 font-mono font-bold bg-slate-100 px-2 py-0.5 rounded-md">
                  {state.fontScale}%
                </span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {[
                  { scale: 90, label: "A-", name: "90%" },
                  { scale: 100, label: "A", name: "100%" },
                  { scale: 115, label: "A+", name: "115%" },
                  { scale: 125, label: "A++", name: "125%" },
                ].map((item) => (
                  <button
                    key={item.scale}
                    onClick={() => updateSetting("fontScale", item.scale, item.name)}
                    className={`py-2 px-3 rounded-xl text-xs font-bold border transition ${
                      state.fontScale === item.scale
                        ? "bg-slate-900 text-white border-slate-900 shadow-xs"
                        : "bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Contrast & Visual Theme */}
            <div className="space-y-2">
              <div className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <SunMoon size={15} className="text-slate-800" />
                {t("ux4g.contrastMode")}
              </div>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => updateSetting("contrast", "normal", t("ux4g.normalContrast"))}
                  className={`p-2.5 rounded-xl text-xs font-bold border text-center transition ${
                    state.contrast === "normal"
                      ? "bg-slate-900 text-white border-slate-900 shadow-xs font-extrabold"
                      : "bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200"
                  }`}
                >
                  {t("ux4g.normalContrast")}
                </button>
                <button
                  onClick={() => updateSetting("contrast", "dark", t("ux4g.darkContrast"))}
                  className={`p-2.5 rounded-xl text-xs font-bold border text-center transition ${
                    state.contrast === "dark"
                      ? "bg-black text-amber-300 border-amber-300 ring-2 ring-amber-400 font-extrabold"
                      : "bg-slate-900 text-amber-300 border-slate-800 hover:bg-black"
                  }`}
                >
                  {t("ux4g.darkContrast")}
                </button>
                <button
                  onClick={() => updateSetting("contrast", "light", t("ux4g.lightContrast"))}
                  className={`p-2.5 rounded-xl text-xs font-bold border text-center transition ${
                    state.contrast === "light"
                      ? "bg-white text-black border-black ring-2 ring-black font-extrabold"
                      : "bg-slate-100 text-black border-slate-300 hover:bg-white"
                  }`}
                >
                  {t("ux4g.lightContrast")}
                </button>
              </div>
            </div>

            {/* 3. Reading Aids */}
            <div className="space-y-2 pt-2 border-t border-slate-100">
              <span className="text-[11px] uppercase tracking-wider font-extrabold text-slate-600">
                {lang === "gu" ? "વાંચન અને ડિસ્પ્લે વિકલ્પો" : "Reading & Visual Comfort"}
              </span>
              <div className="space-y-2">
                <button
                  onClick={() => updateSetting("grayscale", !state.grayscale, t("ux4g.monochrome"))}
                  className={`w-full flex items-center justify-between p-3 rounded-xl border text-xs font-bold transition ${
                    state.grayscale
                      ? "bg-slate-200 border-slate-400 text-slate-900"
                      : "bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Sparkles size={15} className="text-slate-500" />
                    {t("ux4g.monochrome")}
                  </span>
                  {state.grayscale && <Check size={15} className="text-emerald-600 font-bold" />}
                </button>

                <button
                  onClick={() => updateSetting("dyslexia", !state.dyslexia, t("ux4g.dyslexiaFont"))}
                  className={`w-full flex items-center justify-between p-3 rounded-xl border text-xs font-bold transition ${
                    state.dyslexia
                      ? "bg-sky-50 border-sky-300 text-sky-900 font-extrabold"
                      : "bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <BookOpen size={15} className="text-sky-600" />
                    {t("ux4g.dyslexiaFont")}
                  </span>
                  {state.dyslexia && <Check size={15} className="text-sky-600 font-bold" />}
                </button>

                <button
                  onClick={() =>
                    updateSetting("highlightLinks", !state.highlightLinks, t("ux4g.highlightLinks"))
                  }
                  className={`w-full flex items-center justify-between p-3 rounded-xl border text-xs font-bold transition ${
                    state.highlightLinks
                      ? "bg-amber-50 border-amber-300 text-amber-900 font-extrabold"
                      : "bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Link2 size={15} className="text-amber-600" />
                    {t("ux4g.highlightLinks")}
                  </span>
                  {state.highlightLinks && <Check size={15} className="text-amber-600 font-bold" />}
                </button>

                <button
                  onClick={() =>
                    updateSetting("reduceMotion", !state.reduceMotion, t("ux4g.reduceMotion"))
                  }
                  className={`w-full flex items-center justify-between p-3 rounded-xl border text-xs font-bold transition ${
                    state.reduceMotion
                      ? "bg-rose-50 border-rose-300 text-rose-900 font-extrabold"
                      : "bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <ZapOff size={15} className="text-rose-600" />
                    {t("ux4g.reduceMotion")}
                  </span>
                  {state.reduceMotion && <Check size={15} className="text-rose-600 font-bold" />}
                </button>
              </div>
            </div>

            {/* Footer / Reset */}
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
              <button
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-800 transition py-1.5 px-3 rounded-lg hover:bg-slate-100"
              >
                <RotateCcw size={13} />
                {t("ux4g.resetSettings")}
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="btn-pill btn-navy-glow px-5 py-2 text-xs"
              >
                {t("common.close")}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
