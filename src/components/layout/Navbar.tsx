import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  Menu,
  X,
  Globe,
  AlertCircle,
  Home,
  MapPin,
  Heart,
  TrendingUp,
  BookOpen,
  Search,
} from "lucide-react";
import { useToast } from "../../context/ToastContext";

export const Navbar: React.FC = () => {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { showToast } = useToast();
  const currentLang = i18n.language === "gu" ? "gu" : "en";

  // Keep document language and title in sync with current locale
  useEffect(() => {
    document.documentElement.lang = currentLang;
    document.documentElement.dir = "ltr";
    document.title =
      currentLang === "gu"
        ? "વેજાગામ ગ્રામ પંચાયત | નાગરિક સહભાગિતા અને પારદર્શિતા પોર્ટલ"
        : "Vejagam Gram Panchayat | Citizen Governance & Transparency Portal";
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

  // Exactly 6 top-level navigation items
  const navItems = [
    { path: "/", label: t("nav.home") },
    { path: "/problems", label: t("nav.problems") },
    { path: "/village", label: t("nav.village") },
    { path: "/help", label: t("nav.help") },
    { path: "/stories", label: t("nav.stories") },
    { path: "/impact", label: t("nav.impact") },
  ];

  const isActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md shadow-xs border-b border-slate-200">
        {/* 1. Indian Tricolor Ribbon */}
        <div className="tricolor-glow-ribbon" />

        {/* 2. Top Administrative & Utility Bar */}
        <div className="bg-[#0a1528] text-slate-300 text-xs border-b border-white/10">
          <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between">
            {/* Left: Gov affiliation & initiative clarification */}
            <div className="flex items-center gap-3">
              <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:p-2.5 focus:bg-saffron-700 focus:text-white focus:rounded-lg focus:top-2 focus:left-2 font-bold"
              >
                {t("ux4g.skipToContent")}
              </a>
              <div className="flex items-center gap-2">
                <span className="font-bold text-white tracking-wide">
                  {currentLang === "gu" ? "વેજાગામ" : "Vejagam"}
                </span>
                <span className="text-slate-500 hidden sm:inline">•</span>
                <span className="text-slate-300 text-[11px] font-medium hidden sm:inline">
                  {currentLang === "gu"
                    ? "વેજાગામ ગ્રામ પંચાયતના સહયોગમાં સામુદાયિક પહેલ"
                    : "Community initiative in support of Vejagam Gram Panchayat"}
                </span>
              </div>
            </div>

            {/* Right: Accessibility Controls & Language */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Accessible Font Sizer with >=44px hit-area */}
              <div
                className="hidden sm:flex items-center bg-white/10 rounded-lg p-0.5 border border-white/15"
                role="group"
                aria-label="Text size adjustments"
              >
                <button
                  type="button"
                  onClick={() => adjustFontSize(-10)}
                  className="min-h-[36px] min-w-[36px] px-2 flex items-center justify-center rounded text-xs font-bold hover:bg-white/20 transition text-slate-200 hover:text-white"
                  title={t("ux4g.decreaseFont")}
                  aria-label={t("ux4g.decreaseFont")}
                >
                  A-
                </button>
                <button
                  type="button"
                  onClick={() => {
                    document.documentElement.style.setProperty("--ux4g-font-scale", "100%");
                    showToast(currentLang === "gu" ? "સામાન્ય કદ (100%)" : "Default size (100%)", "info");
                  }}
                  className="min-h-[36px] min-w-[36px] px-2 flex items-center justify-center rounded text-xs font-bold hover:bg-white/20 transition text-slate-200 hover:text-white"
                  title={t("ux4g.normalFont")}
                  aria-label={t("ux4g.normalFont")}
                >
                  A
                </button>
                <button
                  type="button"
                  onClick={() => adjustFontSize(10)}
                  className="min-h-[36px] min-w-[36px] px-2 flex items-center justify-center rounded text-xs font-bold hover:bg-white/20 transition text-slate-200 hover:text-white"
                  title={t("ux4g.increaseFont")}
                  aria-label={t("ux4g.increaseFont")}
                >
                  A+
                </button>
              </div>

              {/* Language Switcher Pill */}
              <button
                type="button"
                onClick={toggleLanguage}
                className="min-h-[36px] px-3.5 py-1 flex items-center gap-1.5 rounded-full bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-bold text-xs transition shadow-xs"
                aria-label={currentLang === "gu" ? "Switch to English" : "ગુજરાતીમાં જુઓ"}
              >
                <Globe size={14} aria-hidden="true" />
                <span>{currentLang === "gu" ? "English" : "ગુજરાતી"}</span>
              </button>
            </div>
          </div>
        </div>

        {/* 3. Main Brand Navigation Bar */}
        <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Brand Logo & Neutral Village Mark */}
            <Link
              to="/"
              className="flex items-center gap-3 group text-decoration-none"
              aria-label="Vejagam Village Platform Home"
            >
              {/* Neutral Village Community Mark */}
              <div className="flex items-center justify-center w-11 h-11 rounded-2xl bg-[#0a1528] text-amber-400 border border-amber-400/30 shadow-sm group-hover:scale-105 transition-transform">
                <span className="font-black text-xl font-serif">વે</span>
              </div>

              <div className="flex flex-col">
                <span className="font-black text-lg sm:text-xl text-slate-900 tracking-tight leading-tight group-hover:text-orange-700 transition">
                  {currentLang === "gu" ? "વેજાગામ ગ્રામ પંચાયત" : "Vejagam Gram Panchayat"}
                </span>
                <span className="text-[11px] text-slate-600 font-semibold">
                  {currentLang === "gu"
                    ? "રાજકોટ તાલુકો, ગુજરાત • નાગરિક પોર્ટલ"
                    : "Rajkot Taluka, Gujarat • Citizen Portal"}
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links (Max 6) */}
            <nav className="hidden lg:flex items-center gap-1" aria-label="Main Navigation">
              {navItems.map((item) => {
                const active = isActive(item.path);
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`min-h-[44px] px-3.5 flex items-center rounded-xl text-xs font-bold tracking-wide transition relative ${
                      active
                        ? "text-orange-800 bg-orange-50 font-extrabold"
                        : "text-slate-700 hover:text-slate-950 hover:bg-slate-100"
                    }`}
                  >
                    {item.label}
                    {active && (
                      <span className="absolute bottom-1 left-3 right-3 h-0.5 bg-orange-600 rounded-full" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Action Buttons */}
            <div className="flex items-center gap-3">
              <Link
                to="/report"
                className="hidden sm:inline-flex items-center gap-2 btn-primary text-xs font-bold py-2.5 px-5"
              >
                <AlertCircle size={15} />
                <span>{t("nav.reportProblem")}</span>
              </Link>

              {/* Mobile Menu Button */}
              <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden p-2.5 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-slate-300 hover:bg-slate-100 text-slate-700 transition"
                aria-label={isOpen ? "Close menu" : "Open menu"}
                aria-expanded={isOpen}
              >
                {isOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>

          {/* Mobile Drawer */}
          {isOpen && (
            <div className="lg:hidden pb-6 pt-2 border-t border-slate-200 animate-toast-spring">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 mb-4">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={`min-h-[44px] px-4 flex items-center rounded-xl text-sm font-bold transition ${
                      isActive(item.path)
                        ? "bg-orange-50 text-orange-900 border border-orange-200"
                        : "text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  to="/updates"
                  onClick={() => setIsOpen(false)}
                  className="min-h-[44px] px-4 flex items-center rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-100"
                >
                  {t("nav.updates")}
                </Link>
                <Link
                  to="/about"
                  onClick={() => setIsOpen(false)}
                  className="min-h-[44px] px-4 flex items-center rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-100"
                >
                  {t("nav.about")}
                </Link>
              </div>

              <Link
                to="/report"
                onClick={() => setIsOpen(false)}
                className="btn-primary w-full text-sm font-black py-3.5 shadow-md flex items-center justify-center gap-2"
              >
                <AlertCircle size={18} />
                <span>{t("nav.reportProblem")}</span>
              </Link>
            </div>
          )}
        </div>
      </header>

      {/* 4. Mobile Bottom Action Bar (Fixed on mobile viewport) */}
      <nav
        className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-lg px-2 py-1.5 flex items-center justify-around"
        aria-label="Mobile Quick Actions"
      >
        <Link
          to="/"
          className={`flex flex-col items-center justify-center min-h-[44px] min-w-[56px] text-[10px] font-bold ${
            isActive("/") ? "text-orange-700" : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <Home size={18} />
          <span className="mt-0.5">{t("nav.home")}</span>
        </Link>

        <Link
          to="/problems"
          className={`flex flex-col items-center justify-center min-h-[44px] min-w-[56px] text-[10px] font-bold ${
            isActive("/problems") ? "text-orange-700" : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <Search size={18} />
          <span className="mt-0.5">{t("nav.problems")}</span>
        </Link>

        {/* Highlighted Report Problem CTA in bottom bar */}
        <Link
          to="/report"
          className="flex flex-col items-center justify-center -mt-4 bg-orange-600 text-white rounded-full w-14 h-14 shadow-lg border-2 border-white hover:bg-orange-700 active:scale-95 transition"
          aria-label={t("nav.reportProblem")}
        >
          <AlertCircle size={22} />
          <span className="text-[9px] font-extrabold leading-none mt-0.5">
            {currentLang === "gu" ? "ફરિયાદ" : "Report"}
          </span>
        </Link>

        <Link
          to="/help"
          className={`flex flex-col items-center justify-center min-h-[44px] min-w-[56px] text-[10px] font-bold ${
            isActive("/help") ? "text-orange-700" : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <Heart size={18} />
          <span className="mt-0.5">{t("nav.help")}</span>
        </Link>

        <Link
          to="/village"
          className={`flex flex-col items-center justify-center min-h-[44px] min-w-[56px] text-[10px] font-bold ${
            isActive("/village") ? "text-orange-700" : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <MapPin size={18} />
          <span className="mt-0.5">{t("nav.village")}</span>
        </Link>
      </nav>
    </>
  );
};
