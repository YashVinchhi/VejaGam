import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import {
  Calendar,
  Share2,
  Printer,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Bell,
  Download,
} from "lucide-react";
import { updates } from "../data";
import { useToast } from "../context/ToastContext";

export const UpdatesPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language as "gu" | "en";
  const { showToast } = useToast();

  const handlePrint = () => {
    window.print();
  };

  const shareMonthlyDigest = () => {
    const text = encodeURIComponent(
      lang === "gu"
        ? `[વેજાગામ માસિક ડાયજેસ્ટ - નવેમ્બર ૨૦૨૬]: ૮ સમસ્યાઓ દસ્તાવેજીકૃત, GSRTC બસ માટે ૧૮૦ ઘરોનું આવેદન, ૪ પ્રોજેક્ટ્સ ગ્રામસભામાં મંજૂર. વધુ વિગતો જુઓ: ${window.location.href}`
        : `[Vejagam Monthly Digest - Nov 2026]: 8 problems verified, 180 signatures filed for GSRTC bus, 4 capital projects endorsed by Gram Sabha. Read more: ${window.location.href}`
    );
    window.open(`https://wa.me/?text=${text}`, "_blank");
    showToast(
      lang === "gu" ? "WhatsApp પર શેરિંગ શરૂ થયું" : "Opening WhatsApp sharing...",
      "info"
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-16">
      {/* ── Header ────────────────────────────────────────────── */}
      <section className="bg-[#070f1e] text-white py-16 px-4 border-b border-white/5">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-4 backdrop-blur-md border border-white/15">
            <Bell className="w-7 h-7 text-amber-400" />
          </div>
          <h1 className="text-3xl md:text-5xl font-black mb-2 tracking-tight">
            {t("updatesPage.title")}
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto font-normal">
            {t("updatesPage.subtitle")}
          </p>
        </div>
      </section>

      <main className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        {/* ── Monthly Digest Card (PRD 6.8) ──────────────────────── */}
        <section className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-3xl p-6 sm:p-8 border border-amber-200 shadow-2xs">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-800 bg-amber-100/70 px-2.5 py-1 rounded-full">
                {lang === "gu" ? "સત્તાવાર માસિક સંશ્લેષણ" : "Monthly Digest"}
              </span>
              <h2 className="text-xl font-bold text-gray-900 mt-2">
                {t("updatesPage.monthlyDigest")}
              </h2>
              <p className="text-xs sm:text-sm text-gray-700 mt-2 leading-relaxed">
                {t("updatesPage.digestText")}
              </p>
            </div>

            <div className="flex flex-wrap sm:flex-col gap-2 shrink-0">
              <button
                onClick={shareMonthlyDigest}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-xl text-xs font-semibold shadow-2xs transition"
              >
                <Share2 size={14} />
                {t("updatesPage.shareDigest")}
              </button>
              <button
                onClick={handlePrint}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-white hover:bg-gray-100 text-gray-800 border border-gray-200 rounded-xl text-xs font-semibold shadow-2xs transition"
              >
                <Printer size={14} />
                {t("updatesPage.printDigest")}
              </button>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-amber-200/60 grid grid-cols-3 gap-2 text-center text-xs">
            <div>
              <span className="text-gray-500 block">{lang === "gu" ? "દસ્તાવેજીકૃત" : "Documented"}</span>
              <span className="text-base font-bold text-gray-900">8 Issues</span>
            </div>
            <div>
              <span className="text-gray-500 block">{lang === "gu" ? "અરજી થયેલ" : "Filed"}</span>
              <span className="text-base font-bold text-orange-600">1 Case</span>
            </div>
            <div>
              <span className="text-gray-500 block">{lang === "gu" ? "પંચાયત મંજૂર" : "Endorsed"}</span>
              <span className="text-base font-bold text-emerald-700">4 Projects</span>
            </div>
          </div>
        </section>

        {/* ── Chronological Feed ─────────────────────────────────── */}
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-gray-900">
            {lang === "gu" ? "સમયરેખા મુજબ અપડેટ્સ" : "Chronological News Feed"}
          </h2>

          <div className="space-y-4">
            {updates.map((update) => (
              <div
                key={update.id}
                className="bg-white rounded-2xl p-5 border border-gray-100 shadow-2xs space-y-2 hover:shadow-md transition"
              >
                <div className="flex items-center justify-between text-xs text-gray-400">
                  <span className="flex items-center gap-1 font-mono">
                    <Calendar size={13} />
                    {update.date}
                  </span>
                  {update.category && (
                    <span className="px-2 py-0.5 rounded-full bg-primary-50 text-primary-700 font-semibold text-[11px]">
                      {update.category}
                    </span>
                  )}
                </div>

                {update.title && (
                  <h3 className="text-base font-bold text-gray-900">
                    {update.title[lang]}
                  </h3>
                )}

                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                  {update.text[lang]}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};
