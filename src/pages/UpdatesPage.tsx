import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import {
  Share2,
  Printer,
  ArrowRight,
  Bell,
  Search,
} from "lucide-react";
import { updates } from "../data";
import {
  getGrievanceStatistics,
  subscribeToGrievanceUpdates,
} from "../data/grievanceService";
import { Breadcrumb } from "../components/shared/Breadcrumb";
import { NextStepBanner } from "../components/shared/NextStepBanner";
import { useToast } from "../context/ToastContext";

export const UpdatesPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language as "gu" | "en";
  const { showToast } = useToast();
  const [filterText, setFilterText] = useState("");
  const [stats, setStats] = useState(() => getGrievanceStatistics());

  useEffect(() => {
    const syncStats = () => setStats(getGrievanceStatistics());
    syncStats();
    return subscribeToGrievanceUpdates(syncStats);
  }, []);

  const handlePrint = () => {
    window.print();
  };

  const shareMonthlyDigest = () => {
    const text = encodeURIComponent(
      lang === "gu"
        ? `[વેજાગામ પોર્ટલ સારાંશ]: કુલ ${stats.totalCases} સમસ્યાઓ નોંધાયેલી, ${stats.statusCounts.filed} અરજી થયેલ, ${stats.statusCounts.endorsed} સમર્થિત અને ${stats.resolvedCases} ઉકેલાયેલ. વધુ વિગતો જુઓ: ${window.location.href}`
        : `[Vejagam Portal Summary]: ${stats.totalCases} documented cases, ${stats.statusCounts.filed} filed, ${stats.statusCounts.endorsed} endorsed, ${stats.resolvedCases} resolved. Read more: ${window.location.href}`
    );
    window.open(`https://wa.me/?text=${text}`, "_blank");
    showToast(
      lang === "gu" ? "WhatsApp પર શેરિંગ શરૂ થયું" : "Opening WhatsApp sharing...",
      "info"
    );
  };

  const filteredUpdates = updates.filter((u) => {
    if (!filterText.trim()) return true;
    const q = filterText.toLowerCase();
    const matchText = u.text[lang].toLowerCase().includes(q);
    const matchDate = u.date.includes(q);
    return matchText || matchDate;
  });

  return (
    <div className="min-h-screen bg-[#fafaf8] pb-16">
      {/* ── Header ── */}
      <section className="bg-[#0a1528] text-white py-12 px-4 border-b border-white/10">
        <div className="max-w-[1720px] mx-auto text-center px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[{ label: t("nav.updates") }]}
            className="!text-slate-300 justify-center mb-2"
          />
          <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-3 border border-white/15">
            <Bell className="w-6 h-6 text-amber-300" />
          </div>
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-black mb-2 tracking-tight text-white">
            {t("updatesPage.title")}
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto font-normal leading-relaxed">
            {t("updatesPage.subtitle")}
          </p>
        </div>
      </section>

      <main className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* ── Monthly Digest Card ── */}
        <section className="bento-card bg-gradient-to-r from-amber-50 to-orange-50 rounded-3xl p-6 sm:p-8 border border-amber-200 shadow-2xs">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-900 bg-amber-100 px-3 py-1 rounded-full border border-amber-200">
                {lang === "gu" ? "સત્તાવાર માસિક સંશ્લેષણ" : "Monthly Digest"}
              </span>
              <h2 className="text-xl font-black text-slate-900 mt-2">
                {t("updatesPage.monthlyDigest")}
              </h2>
              <p className="text-xs sm:text-sm text-slate-700 mt-2 leading-relaxed">
                {t("updatesPage.digestText")}
              </p>
            </div>

            <div className="flex flex-wrap sm:flex-col gap-2 shrink-0">
              <button
                type="button"
                onClick={shareMonthlyDigest}
                className="btn-primary text-xs font-bold py-2.5 px-4 inline-flex items-center gap-1.5"
              >
                <Share2 size={14} />
                <span>{t("updatesPage.shareDigest")}</span>
              </button>
              <button
                type="button"
                onClick={handlePrint}
                className="btn-secondary text-xs font-bold py-2.5 px-4 inline-flex items-center gap-1.5"
              >
                <Printer size={14} />
                <span>{t("updatesPage.printDigest")}</span>
              </button>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-amber-200 grid grid-cols-3 gap-2 text-center text-xs">
            <div>
              <span className="text-slate-600 block">{lang === "gu" ? "કુલ નોંધાયેલ" : "Documented"}</span>
              <span className="text-base font-extrabold text-slate-900">
                {stats.totalCases} {lang === "gu" ? "કેસ" : stats.totalCases === 1 ? "Case" : "Cases"}
              </span>
            </div>
            <div>
              <span className="text-slate-600 block">{lang === "gu" ? "અરજી થયેલ" : "Filed"}</span>
              <span className="text-base font-extrabold text-orange-700">
                {stats.statusCounts.filed} {lang === "gu" ? "કેસ" : stats.statusCounts.filed === 1 ? "Case" : "Cases"}
              </span>
            </div>
            <div>
              <span className="text-slate-600 block">{lang === "gu" ? "સમર્થિત / ઉકેલાયેલ" : "Endorsed / Resolved"}</span>
              <span className="text-base font-extrabold text-emerald-700">
                {stats.statusCounts.endorsed} / {stats.resolvedCases}
              </span>
            </div>
          </div>
        </section>

        {/* ── Search / Filter Dispatches ── */}
        <div className="flex items-center gap-3">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" aria-hidden="true" />
            <input
              type="text"
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              aria-label={lang === "gu" ? "અપડેટ્સ શોધો" : "Search updates"}
              placeholder={lang === "gu" ? "અપડેટ્સ શોધો..." : "Search updates..."}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm bg-white"
            />
          </div>
        </div>

        {/* ── Chronological Dispatches ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredUpdates.map((update) => (
            <div
              key={update.id}
              className="bento-card p-5 border border-slate-200 bg-white flex flex-col sm:flex-row sm:items-start justify-between gap-4"
            >
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded">
                    {update.date}
                  </span>
                  {update.relatedProblemId && (
                    <Link
                      to={`/problems/${update.relatedProblemId}`}
                      className="text-[11px] font-bold text-orange-700 hover:underline inline-flex items-center gap-1"
                    >
                      <span>
                        {lang === "gu" ? "કેસ" : "Case"} #{update.relatedProblemId.toUpperCase()}
                      </span>
                      <ArrowRight size={11} />
                    </Link>
                  )}
                </div>
                <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
                  {update.text[lang]}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* ── Relevant Next Step (Phase 4) ─────────────────────── */}
        <NextStepBanner
          title={
            lang === "gu"
              ? "વેજાગામના વિકાસની દૈનિક પ્રગતિ સાથે જોડાયેલા રહો"
              : "Stay connected with Vejagam's civic progress"
          }
          subtitle={
            lang === "gu"
              ? "તાજેતરની સમસ્યાઓ અને પંચાયત ઠરાવો જુઓ, અથવા ગામના લોકોના વાસ્તવિક અનુભવો વાંચો."
              : "Track active problem files across departments, or read stories from the people of Vejagam."
          }
          primaryAction={{
            label: lang === "gu" ? "સમસ્યાઓની સ્થિતિ જુઓ" : "Track Problems",
            to: "/problems",
          }}
          secondaryAction={{
            label: lang === "gu" ? "લોકો અને મૌખિક ઇતિહાસ" : "Stories & People",
            to: "/stories",
          }}
        />
      </main>
    </div>
  );
};
