import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Menu, X, Globe, AlertCircle } from "lucide-react";

export const Navbar: React.FC = () => {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === "gu" ? "en" : "gu");
  };

  const navItems = [
    { path: "/", label: t("nav.home") },
    { path: "/village", label: t("nav.village") },
    { path: "/problems", label: t("nav.problems") },
    { path: "/help", label: t("nav.help") },
    { path: "/stories", label: t("nav.stories") },
    { path: "/about", label: t("nav.about") },
  ];

  const isActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  return (
    <nav className="bg-primary-800 text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 font-bold text-xl">
            <span className="text-primary-200">વે</span>
            <span className="hidden sm:inline text-sm font-normal opacity-80">
              Vejagam
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive(item.path)
                    ? "bg-primary-900 text-white"
                    : "text-primary-100 hover:bg-primary-700"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-2">
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-primary-700 hover:bg-primary-600 text-sm transition-colors"
              aria-label="Toggle language"
            >
              <Globe size={16} />
              <span>{t("nav.language")}</span>
            </button>

            <Link
              to="/report"
              className="hidden sm:flex items-center gap-1 px-3 py-1.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium transition-colors"
            >
              <AlertCircle size={16} />
              {t("nav.reportProblem")}
            </Link>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-primary-700"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile nav */}
        {isOpen && (
          <div className="lg:hidden pb-4 border-t border-primary-700">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  isActive(item.path)
                    ? "bg-primary-900 text-white"
                    : "text-primary-100 hover:bg-primary-700"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/report"
              onClick={() => setIsOpen(false)}
              className="block mt-2 mx-4 text-center px-4 py-3 rounded-lg bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium transition-colors"
            >
              <span className="flex items-center justify-center gap-2">
                <AlertCircle size={16} />
                {t("nav.reportProblem")}
              </span>
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};
