import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Mail, Phone, MapPin } from "lucide-react";

export const Footer: React.FC = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-primary-900 text-primary-100">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <h3 className="text-white font-bold text-lg mb-3">
              <span className="text-primary-300">વે</span>જાગામ
            </h3>
            <p className="text-sm text-primary-300 leading-relaxed">
              {t("footer.builtWith")}
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-3">{t("nav.home")}</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/village" className="hover:text-white transition-colors">
                  {t("nav.village")}
                </Link>
              </li>
              <li>
                <Link to="/problems" className="hover:text-white transition-colors">
                  {t("nav.problems")}
                </Link>
              </li>
              <li>
                <Link to="/help" className="hover:text-white transition-colors">
                  {t("nav.help")}
                </Link>
              </li>
              <li>
                <Link to="/stories" className="hover:text-white transition-colors">
                  {t("nav.stories")}
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  {t("nav.about")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-3">{t("footer.contact")}</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <MapPin size={14} />
                Vejagam, Rajkot Taluka, Gujarat
              </li>
              <li className="flex items-center gap-2">
                <Mail size={14} />
                vejagam@example.com
              </li>
              <li className="flex items-center gap-2">
                <Phone size={14} />
                +91-XXXXX-XXXXX
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-800 mt-8 pt-6 flex flex-col sm:flex-row justify-between items-center text-xs text-primary-400">
          <p>© 2026 Vejagam Village Platform</p>
          <div className="flex gap-4 mt-2 sm:mt-0">
            <Link to="/about#privacy" className="hover:text-white">
              {t("footer.privacy")}
            </Link>
            <span>
              {t("footer.lastUpdated")}: 16 Nov 2026
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
