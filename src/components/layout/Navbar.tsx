import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  Menu,
  X,
  Globe,
  AlertCircle,
  ShieldCheck,
  TrendingUp,
  Sparkles,
  ChevronDown,
  Phone,
} from "lucide-react";
import { useToast } from "../../context/ToastContext";

export const Navbar: React.FC = () => {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { showToast } = useToast();
  const currentLang = i18n.language === "gu" ? "gu" : "en";

  // GIGW 3.0 / WCAG 2.1 AA: Keep document language and title in sync with current locale
  useEffect(() => {
    document.documentElement.lang = currentLang;
    document.documentElement.dir = "ltr";
    document.title =
      currentLang === "gu"
        ? "વેજાગામ ગ્રામ પંચાયત | સત્તાવાર નાગરિક ડિજિટલ પોર્ટલ - ગુજરાત સરકાર"
        : "Vejagam Gram Panchayat | Official Citizen Digital Portal - Govt of Gujarat";
  }, [currentLang]);

  const toggleLanguage = () => {
    const nextLang = currentLang === "gu" ? "en" : "gu";
    i18n.changeLanguage(nextLang);
    showToast(
      nextLang === "gu"
        ? "ભાષા બદલાઈ: ગુજરાતી"
        : "Language switched to English",
      "info"
    );
  };

  const adjustFontSize = (delta: number) => {
    const root = document.documentElement;
    const current = parseInt(getComputedStyle(root).getPropertyValue("--ux4g-font-scale")) || 100;
    const next = Math.min(130, Math.max(85, current + delta));
    root.style.setProperty("--ux4g-font-scale", `${next}%`);
    showToast(
      currentLang === "gu"
        ? `અક્ષર કદ: ${next}%`
        : `Font scale: ${next}%`,
      "info"
    );
  };

  const navItems = [
    { path: "/", label: t("nav.home") },
    { path: "/village", label: t("nav.village") },
    { path: "/problems", label: t("nav.problems") },
    { path: "/help", label: t("nav.help") },
    { path: "/impact", label: t("nav.impact") },
    { path: "/stories", label: t("nav.stories") },
    { path: "/updates", label: t("nav.updates") },
    { path: "/about", label: t("nav.about") },
  ];

  const isActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md shadow-xs border-b border-slate-200/80">
      {/* 1. Indian Tricolor Luminous Ribbon */}
      <div className="tricolor-glow-ribbon" />

      {/* 2. Top Administrative & Utility Bar */}
      <div className="bg-[#070f1e] text-slate-300 text-xs border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 py-1.5 flex items-center justify-between">
          {/* Left: Gov affiliation */}
          <div className="flex items-center gap-3">
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:p-2 focus:bg-saffron-600 focus:text-white focus:rounded focus:top-2 focus:left-2 font-bold"
            >
              {t("ux4g.skipToContent")}
            </a>
            <div className="flex items-center gap-2">
              <span className="font-bold text-white tracking-wide">
                {t("ux4g.govName")}
              </span>
              <span className="text-slate-500 hidden sm:inline">•</span>
              <span className="text-slate-400 hidden md:inline text-[11px]">
                {t("ux4g.govDept")}
              </span>
              <span className="hidden lg:inline-flex items-center gap-1.5 text-[10px] font-bold text-emerald-400 bg-emerald-950/70 border border-emerald-800/50 px-2 py-0.5 rounded-full ml-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                {currentLang === "gu" ? "સત્તાવાર નાગરિક પોર્ટલ" : "Official Citizen Portal"}
              </span>
            </div>
          </div>

          {/* Right: Accessibility Controls & Language */}
          <div className="flex items-center gap-3">
            {/* Quick Font Sizer */}
            <div
              className="hidden sm:flex items-center gap-0.5 bg-white/10 rounded-lg p-0.5 border border-white/10"
              aria-label="Text size"
            >
              <button
                onClick={() => adjustFontSize(-10)}
                className="px-2 py-0.5 rounded text-[11px] font-extrabold hover:bg-white/20 transition text-slate-300 hover:text-white"
                title={t("ux4g.decreaseFont")}
              >
                A-
              </button>
              <button
                onClick={() => {
                  document.documentElement.style.setProperty("--ux4g-font-scale", "100%");
                  showToast(currentLang === "gu" ? "સામાન્ય કદ (100%)" : "Default size (100%)", "info");
                }}
                className="px-2 py-0.5 rounded text-[11px] font-extrabold hover:bg-white/20 transition text-slate-300 hover:text-white"
                title={t("ux4g.normalFont")}
              >
                A
              </button>
              <button
                onClick={() => adjustFontSize(10)}
                className="px-2 py-0.5 rounded text-[11px] font-extrabold hover:bg-white/20 transition text-slate-300 hover:text-white"
                title={t("ux4g.increaseFont")}
              >
                A+
              </button>
            </div>

            {/* Language Pill */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-bold text-xs transition shadow-xs hover:scale-105 active:scale-95"
              aria-label="Toggle language"
            >
              <Globe size={13} />
              <span>{t("nav.language")}</span>
            </button>
          </div>
        </div>
      </div>

      {/* 3. Main Brand Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo & Emblem */}
          <Link
            to="/"
            className="flex items-center gap-3.5 group text-decoration-none"
            aria-label="Vejagam Village Platform Home"
          >
            {/* Luminous Emblem Seal */}
            <div className="relative flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-[#0c1a35] to-[#070f1e] text-amber-400 border border-amber-400/40 shadow-md group-hover:scale-105 transition-all duration-300">
              <span className="font-black text-2xl font-serif">વે</span>
              <div className="absolute -bottom-1 -right-1 bg-emerald-600 text-white p-0.5 rounded-full ring-2 ring-white">
                <ShieldCheck size={12} />
              </div>
            </div>

            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="font-black text-lg sm:text-xl text-slate-900 tracking-tight leading-tight group-hover:text-blue-900 transition">
                  {currentLang === "gu" ? "વેજાગામ ગ્રામ પંચાયત" : "Vejagam Gram Panchayat"}
                </span>
              </div>
              <span className="text-[11px] text-slate-500 font-semibold tracking-wide">
                {currentLang === "gu"
                  ? "રાજકોટ તાલુકો, ગુજરાત • નાગરિક સહભાગિતા પોર્ટલ"
                  : "Rajkot Taluka, Gujarat • Citizen Governance Portal"}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-1" aria-label="Main Navigation">
            {navItems.map((item) => {
              const active = isActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold tracking-wide transition-all duration-200 relative ${
                    active
                      ? "text-blue-950 bg-blue-50/80 font-extrabold shadow-2xs"
                      : "text-slate-600 hover:text-slate-950 hover:bg-slate-100/70"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-gradient-to-r from-blue-700 to-orange-500 rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Action Button */}
          <div className="flex items-center gap-3">
            <Link
              to="/report"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 btn-pill btn-saffron-glow text-xs font-extrabold shadow-md"
            >
              <AlertCircle size={15} />
              <span>{t("nav.reportProblem")}</span>
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="xl:hidden p-2.5 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 transition"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isOpen && (
          <div className="xl:hidden pb-6 pt-3 border-t border-slate-200 animate-toast-spring">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 mb-4">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`px-4 py-3 rounded-xl text-sm font-bold transition ${
                    isActive(item.path)
                      ? "bg-slate-900 text-white"
                      : "text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <Link
              to="/report"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 w-full px-4 py-3.5 btn-pill btn-saffron-glow text-sm font-black shadow-lg"
            >
              <AlertCircle size={18} />
              <span>{t("nav.reportProblem")}</span>
            </Link>
          </div>
        )}
      </div>
    </header>
  );
};
