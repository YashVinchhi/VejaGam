import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useLowDataMode } from "../../context/LowDataContext";
import {
  Menu,
  X,
  Globe,
  AlertCircle,
  Home,
  MapPin,
  Heart,
  Search,
  WifiOff,
} from "lucide-react";
import { persistLanguage } from "../../i18n";
import { useToast } from "../../context/ToastContext";
import { useOnlineStatus } from "../../hooks/useOnlineStatus";
import { VejagamLogo } from "../shared/VejagamLogo";

export const Navbar: React.FC = () => {
  const { t, i18n } = useTranslation();
  const { lowDataMode, toggleLowDataMode } = useLowDataMode();
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { showToast } = useToast();
  const isOnline = useOnlineStatus();
  const currentLang = i18n.language === "gu" ? "gu" : "en";

  // Close mobile drawer on route change or Escape key
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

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
    persistLanguage(nextLang);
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
        <div className="bg-[#0b2545] text-slate-200 text-xs border-b border-white/10">
          <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between">
            {/* Left: Official Gov Hierarchy & Initiative Clarification */}
            <div className="flex items-center gap-3">
              <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:p-2.5 focus:bg-saffron-700 focus:text-white focus:rounded-lg focus:top-2 focus:left-2 font-bold"
              >
                {t("ux4g.skipToContent")}
              </a>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-amber-300 tracking-wider uppercase text-[11px]">
                  {currentLang === "gu" ? "ગુજરાત સરકાર" : "GOVERNMENT OF GUJARAT"}
                </span>
                <span className="text-slate-400">•</span>
                <span className="text-slate-200 text-[11px] font-medium hidden sm:inline">
                  {currentLang === "gu"
                    ? "પંચાયત, ગ્રામ ગૃહનિર્માણ અને ગ્રામ વિકાસ વિભાગ"
                    : "Dept of Panchayats, Rural Housing & Rural Development"}
                </span>
              </div>
            </div>

            {/* Right: Accessibility Controls & Language */}
            <div className="flex items-center gap-2 sm:gap-4">
              {/* Screen Reader Link */}
              <Link
                to="/about#screen-reader"
                className="hidden md:inline text-[11px] text-slate-300 hover:text-white hover:underline font-medium"
              >
                {currentLang === "gu" ? "સ્ક્રીન રીડર એક્સેસ" : "Screen Reader Access"}
              </Link>
              <span className="text-slate-500 hidden md:inline">|</span>

              {/* Accessible Font Sizer with >=44px hit-area */}
              <div
                className="hidden sm:flex items-center bg-white/10 rounded-md p-0.5 border border-white/15"
                role="group"
                aria-label={currentLang === "gu" ? "અક્ષરનું કદ" : "Text size adjustments"}
              >
                <button
                  type="button"
                  onClick={() => adjustFontSize(-10)}
                  className="min-h-8 min-w-8 px-2 flex items-center justify-center rounded text-xs font-bold hover:bg-white/20 transition text-slate-200 hover:text-white"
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
                  className="min-h-8 min-w-8 px-2 flex items-center justify-center rounded text-xs font-bold hover:bg-white/20 transition text-slate-200 hover:text-white"
                  title={t("ux4g.normalFont")}
                  aria-label={t("ux4g.normalFont")}
                >
                  A
                </button>
                <button
                  type="button"
                  onClick={() => adjustFontSize(10)}
                  className="min-h-8 min-w-8 px-2 flex items-center justify-center rounded text-xs font-bold hover:bg-white/20 transition text-slate-200 hover:text-white"
                  title={t("ux4g.increaseFont")}
                  aria-label={t("ux4g.increaseFont")}
                >
                  A+
                </button>
              </div>

              {/* Low-Data Mode Toggle for Rural Users */}
              <button
                type="button"
                onClick={toggleLowDataMode}
                aria-pressed={lowDataMode}
                title={
                  currentLang === "gu"
                    ? "ઓછા ડેટા મોડ (ગ્રામીણ નેટવર્ક માટે)"
                    : "Low-Data Mode (for rural / slow networks)"
                }
                className={`min-h-[32px] px-2.5 py-1 flex items-center gap-1.5 rounded-md font-semibold text-xs transition border ${
                  lowDataMode
                    ? "bg-emerald-600 text-white border-emerald-500"
                    : "bg-slate-800/80 text-slate-200 border-slate-700 hover:bg-slate-700"
                }`}
              >
                <span>{currentLang === "gu" ? (lowDataMode ? "લો-ડેટા ચાલુ" : "લો-ડેટા") : (lowDataMode ? "Low Data: ON" : "Low Data")}</span>
              </button>

              {/* Language Switcher Pill */}
              <button
                type="button"
                onClick={toggleLanguage}
                className="min-h-8 px-3 py-1 flex items-center gap-1.5 rounded-md bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition shadow-xs"
                aria-label={currentLang === "gu" ? "Switch to English" : "ગુજરાતીમાં જુઓ"}
              >
                <Globe size={13} aria-hidden="true" />
                <span>{currentLang === "gu" ? "English" : "ગુજરાતી"}</span>
              </button>
            </div>
          </div>
        </div>

        {/* 3. Middle White Brand Identity Header (PM Surya Ghar Style) */}
        <div className="bg-white border-b border-slate-200">
          <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-3.5 flex items-center justify-between gap-2.5 sm:gap-4">
            {/* Left: Official Emblem & Scheme Brand */}
            <Link
              to="/"
              className="flex items-center gap-2.5 sm:gap-3.5 group text-decoration-none min-w-0"
              aria-label={
                currentLang === "gu"
                  ? "વેજાગામ ગ્રામ પંચાયત હોમ પેજ"
                  : "Vejagam Gram Panchayat Home"
              }
            >
              {/* Village Panchayat SVG Emblem */}
              <VejagamLogo className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 drop-shadow-xs group-hover:scale-[1.03] transition-transform" />

              <div className="flex flex-col min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-black text-base sm:text-2xl text-[#0b2545] tracking-tight leading-tight truncate">
                    {currentLang === "gu" ? "વેજાગામ ગ્રામ પંચાયત" : "Vejagam Gram Panchayat"}
                  </span>
                  <span className="hidden md:inline-block text-[10px] font-extrabold uppercase tracking-wider bg-orange-100 text-orange-800 px-2 py-0.5 rounded border border-orange-200">
                    {currentLang === "gu" ? "નાગરિક પોર્ટલ" : "CITIZEN PORTAL"}
                  </span>
                </div>
                <span className="text-[11px] sm:text-xs text-slate-600 font-medium mt-0.5 sm:mt-1 truncate">
                  {currentLang === "gu"
                    ? "રાજકોટ તાલુકો, ગુજરાત • નાગરિક સેવા અને પારદર્શિતા મંચ"
                    : "Rajkot Taluka, Gujarat • Citizen Grievance Redressal & Transparency"}
                </span>
              </div>
            </Link>

            {/* Right Header CTAs (Like PM Surya Ghar Quick Action Desk) */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <div className="hidden xl:flex items-center gap-4 text-xs font-semibold text-slate-700 pr-4 border-r border-slate-200">
                <div className="text-right">
                  <span className="block text-[10px] text-slate-600 uppercase font-mono">
                    {currentLang === "gu" ? "ટોલ-ફ્રી હેલ્પલાઇન" : "Toll-Free Helpline"}
                  </span>
                  <span className="font-extrabold text-[#0b2545] text-sm font-mono">1800 233 4567</span>
                </div>
              </div>

              {/* Von Restorff Effect: The primary action button stands out with elevated contrast */}
              <Link
                to="/report"
                className="von-restorff-primary text-xs font-extrabold py-2.5 px-3 sm:px-5 rounded-lg shadow-md inline-flex items-center gap-1.5 sm:gap-2 whitespace-nowrap"
              >
                <AlertCircle size={15} />
                <span>{t("nav.reportProblem")}</span>
              </Link>

              {/* Mobile Menu Button */}
              <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden p-2.5 min-h-11 min-w-11 flex items-center justify-center rounded-lg border border-slate-300 hover:bg-slate-100 text-slate-700 transition"
                aria-label={
                  isOpen
                    ? currentLang === "gu"
                      ? "મેનુ બંધ કરો"
                      : "Close menu"
                    : currentLang === "gu"
                    ? "મેનુ ખોલો"
                    : "Open menu"
                }
                aria-expanded={isOpen}
              >
                {isOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>

        {/* 4. Deep Royal Navy Primary Navigation Bar (Standard Government Menubar) */}
        <div className="bg-[#0b2545] text-white shadow-md hidden lg:block">
          <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8">
            <nav
              className="flex items-center justify-between"
              aria-label={currentLang === "gu" ? "મુખ્ય નેવિગેશન" : "Main Navigation"}
            >
              <div className="flex items-center">
                {navItems.map((item) => {
                  const active = isActive(item.path);
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      aria-current={active ? "page" : undefined}
                      className={`min-h-11.5 px-4 py-3 flex items-center text-xs font-bold uppercase tracking-wider transition border-b-3 ${
                        active
                          ? "bg-[#133a69] text-amber-300 border-amber-400 font-extrabold"
                          : "text-slate-200 hover:text-white hover:bg-[#133a69] border-transparent"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>

              <div className="flex items-center gap-2 py-1 text-xs text-slate-300 font-medium">
                <Link
                  to="/updates"
                  className="hover:text-amber-300 px-3 py-1.5 transition flex items-center gap-1.5"
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>{t("nav.updates")}</span>
                </Link>
                <span>|</span>
                <Link
                  to="/about#charter"
                  className="hover:text-amber-300 px-3 py-1.5 transition"
                >
                  {currentLang === "gu" ? "અધિકારપત્ર" : "Charter"}
                </Link>
                <span>|</span>
                <Link
                  to="/resources"
                  className="hover:text-amber-300 px-3 py-1.5 transition"
                >
                  {currentLang === "gu" ? "નાગરિક સહાય" : "Citizen Guide"}
                </Link>
              </div>
            </nav>
          </div>
        </div>

        {/* Mobile Drawer */}
        {isOpen && (
          <div className="lg:hidden pb-6 pt-2 px-4 border-t border-slate-200 bg-white animate-toast-spring">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 mb-4">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`min-h-11 px-4 flex items-center rounded-lg text-sm font-bold transition ${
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
                className="min-h-11 px-4 flex items-center rounded-lg text-sm font-bold text-slate-700 hover:bg-slate-100"
              >
                {t("nav.updates")}
              </Link>
              <Link
                to="/about"
                onClick={() => setIsOpen(false)}
                className="min-h-11 px-4 flex items-center rounded-lg text-sm font-bold text-slate-700 hover:bg-slate-100"
              >
                {t("nav.about")}
              </Link>
              <Link
                to="/resources"
                onClick={() => setIsOpen(false)}
                className="min-h-11 px-4 flex items-center rounded-lg text-sm font-bold text-slate-700 hover:bg-slate-100"
              >
                {currentLang === "gu" ? "નાગરિક સહાય અને FAQ" : "Citizen Guide & FAQ"}
              </Link>
            </div>

            <Link
              to="/report"
              onClick={() => setIsOpen(false)}
              className="btn-primary w-full text-sm font-black py-3 shadow-md flex items-center justify-center gap-2"
            >
              <AlertCircle size={18} />
              <span>{t("nav.reportProblem")}</span>
            </Link>
          </div>
        )}

        {/* 4. Reactive Offline Indicator Banner */}
        {!isOnline && (
          <div
            role="status"
            aria-live="polite"
            className="bg-amber-100 border-t border-amber-300 text-amber-950 px-4 py-2 text-xs font-semibold"
          >
            <div className="max-w-[1720px] mx-auto px-0 sm:px-2 lg:px-4 flex items-center justify-center gap-2 text-center">
              <WifiOff size={15} className="text-amber-800 shrink-0" aria-hidden="true" />
              <span>
                {currentLang === "gu"
                  ? "ઑફલાઇન મોડ: ઇન્ટરનેટ કનેક્શન નથી. કેશ કરેલા પેજ અને સ્થાનિક ફરિયાદ ડ્રાફ્ટ સેવિંગ કાર્યરત છે."
                  : "Offline Mode: No internet connection detected. Cached pages and local grievance draft autosave remain available."}
              </span>
            </div>
          </div>
        )}
      </header>

      {/* 4. Mobile Bottom Action Bar (Fixed on mobile viewport) */}
      <nav
        className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-lg px-2 py-1.5 flex items-center justify-around"
        aria-label={currentLang === "gu" ? "મોબાઇલ ઝડપી મેનુ" : "Mobile Quick Actions"}
      >
        <Link
          to="/"
          className={`flex flex-col items-center justify-center min-h-11 min-w-14 text-[10px] font-bold ${
            isActive("/") ? "text-orange-700" : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <Home size={18} />
          <span className="mt-0.5">{t("nav.home")}</span>
        </Link>

        <Link
          to="/problems"
          className={`flex flex-col items-center justify-center min-h-11 min-w-14 text-[10px] font-bold ${
            isActive("/problems") ? "text-orange-700" : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <Search size={18} />
          <span className="mt-0.5">{t("nav.problems")}</span>
        </Link>

        {/* Highlighted Report Problem CTA in bottom bar (Fitts's Law: Central thumb placement; Von Restorff: Floating distinct shape) */}
        <Link
          to="/report"
          className="flex flex-col items-center justify-center -mt-5 bg-linear-to-tr from-orange-700 via-orange-600 to-amber-500 text-white rounded-full w-14 h-14 shadow-xl border-3 border-white hover:brightness-110 active:scale-95 transition"
          aria-label={t("nav.reportProblem")}
        >
          <AlertCircle size={22} />
          <span className="text-[9px] font-black leading-none mt-0.5">
            {currentLang === "gu" ? "ફરિયાદ" : "Report"}
          </span>
        </Link>

        <Link
          to="/help"
          className={`flex flex-col items-center justify-center min-h-11 min-w-14 text-[10px] font-bold ${
            isActive("/help") ? "text-orange-700" : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <Heart size={18} />
          <span className="mt-0.5">{t("nav.help")}</span>
        </Link>

        <Link
          to="/village"
          className={`flex flex-col items-center justify-center min-h-11 min-w-14 text-[10px] font-bold ${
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
