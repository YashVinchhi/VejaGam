import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { AlertTriangle, Home, Map, Search } from "lucide-react";
import { Breadcrumb } from "../components/shared/Breadcrumb";

export const NotFoundPage: React.FC = () => {
  const { t } = useTranslation();
  const location = useLocation();

  return (
    <div className="min-h-screen bg-[#fafaf8] pb-16">
      {/* ── Header ── */}
      <section className="bg-[#0a1528] text-white py-12 px-4 border-b border-white/10">
        <div className="max-w-[1720px] mx-auto text-center px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[{ label: t("notFound.title") }]}
            className="!text-slate-300 justify-center mb-2"
          />
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-300 bg-white/10 px-3 py-1 rounded-full border border-white/10 mb-3 inline-block">
            {t("notFound.badge")}
          </span>
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
            {t("notFound.title")}
          </h1>
          <p className="text-xs sm:text-base text-slate-300 max-w-2xl mx-auto mt-2 leading-relaxed">
            {t("notFound.subtitle")}
          </p>
        </div>
      </section>

      {/* ── Main Content Card ── */}
      <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bento-card max-w-2xl mx-auto p-6 sm:p-10 bg-white border border-slate-200 text-center space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-amber-50 text-amber-700 border border-amber-200 flex items-center justify-center mx-auto">
            <AlertTriangle size={32} aria-hidden="true" />
          </div>

          <div className="space-y-2">
            <span className="text-4xl sm:text-5xl font-black font-mono text-[#0b2545] block">
              404
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              {t("notFound.title")}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-lg mx-auto">
              {t("notFound.subtitle")}
            </p>
          </div>

          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600 inline-flex flex-wrap items-center justify-center gap-2">
            <span className="font-bold text-slate-700">{t("notFound.requestedPathLabel")}:</span>
            <code className="font-mono font-bold text-orange-800 bg-orange-50 px-2 py-0.5 rounded border border-orange-200 break-all">
              {location.pathname}
            </code>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              to="/"
              className="von-restorff-primary text-xs sm:text-sm font-extrabold py-3 px-6 min-h-[44px] rounded-xl inline-flex items-center gap-2"
            >
              <Home size={16} aria-hidden="true" />
              <span>{t("notFound.homeBtn")}</span>
            </Link>

            <Link
              to="/sitemap"
              className="btn-secondary text-xs sm:text-sm font-bold py-3 px-5 min-h-[44px] rounded-xl inline-flex items-center gap-2"
            >
              <Map size={16} className="text-orange-700" aria-hidden="true" />
              <span>{t("notFound.sitemapBtn")}</span>
            </Link>

            <Link
              to="/problems"
              className="btn-ghost text-xs sm:text-sm font-bold py-3 px-5 min-h-[44px] rounded-xl border border-slate-300 inline-flex items-center gap-2"
            >
              <Search size={15} className="text-slate-700" aria-hidden="true" />
              <span>{t("notFound.problemsBtn")}</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
