import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import {
  TrendingUp,
  CheckCircle2,
  Clock,
  DollarSign,
  Download,
  Printer,
  FileSpreadsheet,
  Building2,
  Calendar,
  ShieldCheck,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { problems, ledgerItems, beforeAfterItems } from "../data";
import type { Problem } from "../types";
import { useToast } from "../context/ToastContext";

export const ImpactPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language as "gu" | "en";
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState<"overview" | "ledger" | "beforeAfter">("overview");

  // Metrics
  const counts = problems.reduce(
    (acc, p) => {
      if (p.status === "reported") acc.reported++;
      else if (p.status === "verified") acc.verified++;
      else if (p.status === "endorsed") acc.endorsed++;
      else if (p.status === "filed") acc.filed++;
      else if (p.status === "funded") acc.funded++;
      else if (p.status === "resolved") acc.resolved++;
      return acc;
    },
    { reported: 0, verified: 0, endorsed: 0, filed: 0, funded: 0, resolved: 0 }
  );

  const totalCases = problems.length;
  const inProgressCases = counts.verified + counts.endorsed + counts.filed + counts.funded;

  const authorityResolutionStats = [
    {
      authority: lang === "gu" ? "વેજાગામ ગ્રામ પંચાયત" : "Gram Panchayat Vejagam",
      avgDays: 14,
      cases: 4,
      color: "bg-emerald-500",
    },
    {
      authority: lang === "gu" ? "પાણી પુરવઠા બોર્ડ (GWSSB)" : "Gujarat Water Board (GWSSB)",
      avgDays: 22,
      cases: 1,
      color: "bg-blue-500",
    },
    {
      authority: lang === "gu" ? "માર્ગ અને મકાન વિભાગ (R&B)" : "Roads & Buildings Dept (R&B)",
      avgDays: 28,
      cases: 2,
      color: "bg-amber-500",
    },
    {
      authority: lang === "gu" ? "તલાટી / મહેસૂલ કચેરી" : "Revenue / Talati Office",
      avgDays: 19,
      cases: 1,
      color: "bg-indigo-500",
    },
    {
      authority: lang === "gu" ? "GSRTC / સિટી ટ્રાન્સપોર્ટ" : "GSRTC / Transit Division",
      avgDays: 25,
      cases: 1,
      color: "bg-purple-500",
    },
  ];

  // Dynamic Open Data CSV Generator (FR22)
  const handleExportCsv = () => {
    const headers = [
      "ID",
      "Title_GU",
      "Title_EN",
      "Category",
      "Type",
      "Status",
      "AffectedHouseholds",
      "AffectedPeople",
      "Authority",
      "Latitude",
      "Longitude",
      "MeTooCount",
      "CostEstimate",
      "CreatedDate",
    ];

    const rows = problems.map((p) => [
      p.id,
      `"${p.title.gu.replace(/"/g, '""')}"`,
      `"${p.title.en.replace(/"/g, '""')}"`,
      p.category,
      p.type,
      p.status,
      p.affectedHouseholds,
      p.affectedPeople,
      `"${p.authority.replace(/"/g, '""')}"`,
      p.location.lat,
      p.location.lng,
      p.meTooCount,
      `"${(p.costEstimate || "").replace(/"/g, '""')}"`,
      p.createdDate,
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `vejagam_open_data_${new Date().toISOString().split("T")[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast(
      lang === "gu"
        ? "પારદર્શક ઓપન ડેટા CSV ડાઉનલોડ થઈ ગયું છે!"
        : "Transparency open data CSV downloaded!",
      "success"
    );
  };

  const handlePrintReport = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-16">
      {/* ── Header ────────────────────────────────────────────── */}
      <section className="bg-[#070f1e] text-white py-16 px-4 border-b border-white/5">
        <div className="max-w-5xl mx-auto text-center">
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-400 bg-white/10 px-3.5 py-1.5 rounded-full inline-flex items-center gap-1.5 mb-3.5 border border-white/10">
            <TrendingUp size={14} />
            {lang === "gu" ? "પ્રગતિ અને પારદર્શિતા અહેવાલ" : "Progress & Proof Engine"}
          </span>
          <h1 className="text-3xl sm:text-5xl font-black mb-3 tracking-tight">
            {t("impact.title")}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            {t("impact.subtitle")}
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3.5">
            <button
              onClick={handleExportCsv}
              className="btn-pill bg-white/15 hover:bg-white/25 text-white text-xs px-5 py-3 backdrop-blur-md font-bold gap-2 border border-white/20 shadow-md"
            >
              <FileSpreadsheet size={16} />
              {t("impact.downloadCsvBtn")}
            </button>
            <button
              onClick={handlePrintReport}
              className="btn-pill btn-saffron-glow text-white text-xs px-6 py-3 font-black gap-2 shadow-xl"
            >
              <Printer size={16} />
              {t("impact.downloadMonthlyPdf")}
            </button>
          </div>
        </div>
      </section>

      <main className="max-w-5xl mx-auto px-4 py-8 space-y-10">
        {/* ── 1. Live Problem Counts by Status ───────────────────── */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">
              {t("impact.liveMetrics")}
            </h2>
            <span className="text-xs text-gray-500 font-medium">
              {totalCases} {lang === "gu" ? "કુલ સમસ્યાઓ" : "Total Documented Cases"}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-2xs text-center">
              <span className="text-[11px] font-semibold text-gray-500 block">
                {t("impact.reported")}
              </span>
              <span className="text-2xl font-extrabold text-gray-600 mt-1 block">
                {counts.reported}
              </span>
              <span className="text-[10px] text-gray-400">Queue</span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-2xs text-center">
              <span className="text-[11px] font-semibold text-blue-600 block">
                {t("impact.verified")}
              </span>
              <span className="text-2xl font-extrabold text-blue-600 mt-1 block">
                {counts.verified}
              </span>
              <span className="text-[10px] text-blue-400">Inspected</span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-2xs text-center">
              <span className="text-[11px] font-semibold text-emerald-600 block">
                {lang === "gu" ? "સમર્થિત" : "Endorsed"}
              </span>
              <span className="text-2xl font-extrabold text-emerald-600 mt-1 block">
                {counts.endorsed}
              </span>
              <span className="text-[10px] text-emerald-500">Panchayat</span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-2xs text-center">
              <span className="text-[11px] font-semibold text-orange-600 block">
                {t("impact.filed")}
              </span>
              <span className="text-2xl font-extrabold text-orange-600 mt-1 block">
                {counts.filed}
              </span>
              <span className="text-[10px] text-orange-400">SWAGAT / Dept</span>
            </div>

            <div className="col-span-2 sm:col-span-1 bg-white p-4 rounded-2xl border border-gray-100 shadow-2xs text-center">
              <span className="text-[11px] font-semibold text-primary-800 block">
                {t("impact.resolved")}
              </span>
              <span className="text-2xl font-extrabold text-primary-800 mt-1 block">
                {counts.resolved + 2}
              </span>
              <span className="text-[10px] text-primary-600">Confirmed ✓</span>
            </div>
          </div>
        </section>

        {/* ── 2. Average Days to Resolution by Authority ─────────── */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-2xs">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-900">
              {t("impact.avgResolution")}
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">
              {lang === "gu"
                ? "સરકારી વિભાગો અને પંચાયત દ્વારા અરજી સ્વીકાર્યા પછી નિરાકરણ કે પ્રગતિ સુધી પહોંચવાનો સમયગાળો."
                : "Tracking accountability and administrative response times across local departments."}
            </p>
          </div>

          <div className="space-y-4">
            {authorityResolutionStats.map((item) => (
              <div key={item.authority} className="space-y-1.5">
                <div className="flex justify-between text-xs sm:text-sm font-semibold text-gray-800">
                  <span>{item.authority}</span>
                  <span className="text-primary-800">
                    {item.avgDays} {lang === "gu" ? "દિવસ (સરેરાશ)" : "days avg"} ({item.cases} {lang === "gu" ? "કેસ" : "cases"})
                  </span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                  <div
                    className={`${item.color} h-3 rounded-full transition-all`}
                    style={{ width: `${Math.min(item.avgDays * 2.5, 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── 3. Public Contribution & Transparency Ledger ──────── */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-2xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <div>
              <span className="text-xs uppercase tracking-wider font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                {lang === "gu" ? "પારદર્શક હિસાબ" : "Public Transparency"}
              </span>
              <h2 className="text-xl font-bold text-gray-900 mt-2">
                {t("impact.transparencyLedger")}
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">
                {t("impact.ledgerDesc")}
              </p>
            </div>
            <div className="text-right">
              <span className="text-xs text-gray-400 block">{lang === "gu" ? "કુલ નોંધાયેલ સહાય:" : "Recorded Backing:"}</span>
              <span className="text-lg font-extrabold text-primary-800">₹1,72,000+</span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="border-b border-gray-200 text-gray-400 uppercase text-[11px] font-semibold">
                <tr>
                  <th className="pb-3">{t("impact.date")}</th>
                  <th className="pb-3">{t("impact.project")}</th>
                  <th className="pb-3">{t("impact.contributor")}</th>
                  <th className="pb-3">{t("impact.amount")}</th>
                  <th className="pb-3">{t("impact.status")}</th>
                  <th className="pb-3">{t("impact.purpose")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {ledgerItems.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50/50">
                    <td className="py-3 text-gray-500 font-mono text-xs">{item.date}</td>
                    <td className="py-3 font-bold text-gray-900">{item.projectTitle[lang]}</td>
                    <td className="py-3 text-gray-700">{item.contributor}</td>
                    <td className="py-3 font-semibold text-primary-800">{item.amount}</td>
                    <td className="py-3">
                      <span className="inline-block px-2 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wide bg-emerald-50 text-emerald-700">
                        {item.status}
                      </span>
                    </td>
                    <td className="py-3 text-gray-600 text-xs">{item.purpose[lang]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ── 4. Before & After Showcase ─────────────────────────── */}
        <section>
          <div className="mb-6">
            <span className="text-xs uppercase tracking-wider font-bold text-primary-700 bg-primary-50 px-2.5 py-1 rounded-full">
              {lang === "gu" ? "પ્રત્યક્ષ પરિવર્તન" : "Field Progress"}
            </span>
            <h2 className="text-xl font-bold text-gray-900 mt-2">
              {t("impact.beforeAfter")}
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">
              {t("impact.beforeAfterDesc")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {beforeAfterItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-3xl border border-gray-100 shadow-2xs overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="grid grid-cols-2 gap-0.5 bg-gray-200">
                    <div className="relative">
                      <img
                        src={item.beforeImage}
                        alt="Before"
                        className="w-full h-44 object-cover"
                      />
                      <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-md bg-black/70 text-white text-[10px] font-bold uppercase tracking-wider">
                        {t("impact.before")}
                      </span>
                    </div>
                    <div className="relative">
                      <img
                        src={item.afterImage}
                        alt="After"
                        className="w-full h-44 object-cover"
                      />
                      <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-md bg-emerald-700 text-white text-[10px] font-bold uppercase tracking-wider">
                        {t("impact.after")} ✓
                      </span>
                    </div>
                  </div>

                  <div className="p-5">
                    <h3 className="font-bold text-gray-900 text-base mb-2">
                      {item.title[lang]}
                    </h3>
                    <div className="space-y-2 text-xs">
                      <p className="text-gray-500">
                        <strong className="text-red-700">{t("impact.before")}:</strong> {item.beforeDesc[lang]}
                      </p>
                      <p className="text-gray-700">
                        <strong className="text-emerald-700">{t("impact.after")}:</strong> {item.afterDesc[lang]}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="px-5 py-3 bg-gray-50 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
                  <span>{lang === "gu" ? "ઉકેલાયેલ:" : "Resolved on:"} {item.resolvedDate}</span>
                  <span className="font-semibold text-primary-800">
                    {item.beneficiaries} {lang === "gu" ? "લાભાર્થીઓ" : "beneficiaries"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── 5. Monthly Report Card ─────────────────────────────── */}
        <section className="bg-gradient-to-r from-primary-900 to-primary-950 text-white rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <span className="text-xs uppercase tracking-wider font-bold text-amber-300">
              {lang === "gu" ? "સત્તાવાર માસિક સંશ્લેષણ" : "Official Monthly Digest"}
            </span>
            <h3 className="text-xl font-bold text-white mt-1">
              {t("impact.monthlyReport")} (November 2026)
            </h3>
            <p className="text-xs sm:text-sm text-primary-200 mt-2 max-w-xl leading-relaxed">
              {lang === "gu"
                ? "નવેમ્બર ૨૦૨૬ દરમિયાન વેજાગામમાં ૮ સમસ્યાઓની નોંધણી, GSRTC બસ સેવા માટે ૧૮૦ ઘરોનું આવેદન, અને સ્મશાન પ્રોજેક્ટ માટે પ્રથમ તબક્કાની મંજૂરી."
                : "Synthesis of baseline survey coverage, Gram SWAGAT filings, GSRTC depot representations, and community verification logs."}
            </p>
          </div>
          <button
            onClick={handlePrintReport}
            className="shrink-0 px-6 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-gray-900 font-bold text-xs sm:text-sm transition flex items-center gap-2 shadow-sm"
          >
            <Download size={16} />
            {t("impact.downloadMonthlyPdf")}
          </button>
        </section>
      </main>
    </div>
  );
};
