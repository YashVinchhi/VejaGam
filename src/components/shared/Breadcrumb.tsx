import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";
import { useTranslation } from "react-i18next";

export interface BreadcrumbItem {
  label: string;
  path?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

/**
 * <Breadcrumb>: Accessible GIGW 3.0 / WCAG 2.1 AA compliant breadcrumb trail.
 */
export const Breadcrumb: React.FC<BreadcrumbProps> = ({
  items,
  className = "",
}) => {
  const { t, i18n } = useTranslation();

  return (
    <nav
      aria-label={i18n.language === "gu" ? "બ્રેડક્રમ્બ નેવિગેશન" : "Breadcrumb"}
      className={`py-3 text-xs text-slate-600 flex items-center flex-wrap gap-1.5 ${className}`}
    >
      <ol className="flex items-center flex-wrap gap-1.5 list-none p-0 m-0">
        <li className="inline-flex items-center">
          <Link
            to="/"
            className="hover:text-orange-700 transition inline-flex items-center gap-1 font-semibold text-slate-700"
            aria-label={t("nav.home")}
          >
            <Home size={13} aria-hidden="true" />
            <span className="hidden sm:inline">{t("nav.home")}</span>
          </Link>
        </li>

        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={index} className="inline-flex items-center gap-1.5">
              <ChevronRight size={12} className="text-slate-400 shrink-0" aria-hidden="true" />
              {isLast || !item.path ? (
                <span
                  className="font-bold text-slate-900 truncate max-w-[220px] sm:max-w-md"
                  aria-current="page"
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  to={item.path}
                  className="hover:text-orange-700 transition font-medium text-slate-700 hover:underline"
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
