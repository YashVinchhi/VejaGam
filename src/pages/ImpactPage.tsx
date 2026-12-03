import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Printer,
  FileSpreadsheet,
} from "lucide-react";
import { ledgerItems, beforeAfterItems } from "../data";
import {
  getGrievances,
  getGrievanceStatistics,
  subscribeToGrievanceUpdates,
} from "../data/grievanceService";
import { Breadcrumb } from "../components/shared/Breadcrumb";
import { NextStepBanner } from "../components/shared/NextStepBanner";
import { useToast } from "../context/ToastContext";

export const ImpactPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language as "gu" | "en";
  const { showToast } = useToast();
  const [problems, setProblems] = useState(() => getGrievances());
  const [stats, setStats] = useState(() => getGrievanceStatistics());

  useEffect(() => {
    const syncProblems = () => {
      const next = getGrievances();
      setProblems(next);
      setStats(getGrievanceStatistics(next));
    };
    syncProblems();
    return subscribeToGrievanceUpdates(syncProblems);
  }, []);

  const counts = stats.statusCounts;
  const totalCases = stats.totalCases;
  const authorityResolutionStats = stats.authorityStats;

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
      p.affectedHouseholds ?? "Unknown",
      p.affectedPeople ?? "Unknown",
      `"${p.authority.replace(/"/g, '""')}"`,
      p.location.lat,
      p.location.lng,
      p.meTooCount,
      `"${(p.costEstimate || "").replace(/"/g, '""')}"`,
      p.createdDate,
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8,\uFEFF" +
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

  return (
    <div className="min-h-screen bg-[#fafaf8] pb-16">
      {/* ── Header ── */}
      <section className="bg-[#0a1528] text-white py-12 px-4 border-b border-white/10">
        <div className="max-w-[1720px] mx-auto text-center px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[{ label: t("nav.impact") }]}
            className="!text-slate-300 justify-center mb-2"
          />
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-300 bg-white/10 px-3 py-1 rounded-full inline-block border border-white/10 mb-2">
            {lang === "gu" ? "જાહેર ઓડિટ અને પ્રગતિ પુરાવા" : "Public Audit & Progress Trail"}
          </span>
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
            {t("impact.title")}
          </h1>
          <p className="text-xs sm:text-base text-slate-300 max-w-2xl mx-auto mt-2 leading-relaxed">
            {t("impact.subtitle")}
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={handleExportCsv}
              className="btn-secondary text-xs px-5 py-2.5 inline-flex items-center gap-2"
            >
              <FileSpreadsheet size={15} />
              <span>{t("impact.downloadCsvBtn")}</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="btn-primary text-xs px-5 py-2.5 inline-flex items-center gap-2"
            >
              <Printer size={15} />
              <span>{t("impact.downloadMonthlyPdf")}</span>
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        {/* ── 1. Live Problem Counts ── */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-black text-slate-900">
              {t("impact.liveMetrics")}
            </h2>
            <span className="text-xs font-bold text-slate-500">
              {totalCases} {lang === "gu" ? "કુલ કેસ" : "Total Documented Cases"}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-6 gap-3">
            <div className="bento-card p-4 text-center bg-white border border-slate-200">
              <span className="text-[10px] font-bold text-slate-600 uppercase block">{t("problems.reported")}</span>
              <span className="text-2xl font-black text-slate-800 font-mono mt-1 block">{counts.reported}</span>
            </div>
            <div className="bento-card p-4 text-center bg-white border border-slate-200">
              <span className="text-[10px] font-bold text-sky-700 uppercase block">{t("problems.verified")}</span>
              <span className="text-2xl font-black text-sky-800 font-mono mt-1 block">{counts.verified}</span>
            </div>
            <div className="bento-card p-4 text-center bg-white border border-slate-200">
              <span className="text-[10px] font-bold text-amber-800 uppercase block">{t("problems.endorsed")}</span>
              <span className="text-2xl font-black text-amber-800 font-mono mt-1 block">{counts.endorsed}</span>
            </div>
            <div className="bento-card p-4 text-center bg-white border border-slate-200">
              <span className="text-[10px] font-bold text-orange-700 uppercase block">{t("problems.filed")}</span>
              <span className="text-2xl font-black text-orange-800 font-mono mt-1 block">{counts.filed}</span>
            </div>
            <div className="bento-card p-4 text-center bg-white border border-slate-200">
              <span className="text-[10px] font-bold text-teal-700 uppercase block">{t("problems.funded")}</span>
              <span className="text-2xl font-black text-teal-800 font-mono mt-1 block">{counts.funded}</span>
            </div>
            <div className="bento-card p-4 text-center bg-white border border-slate-200">
              <span className="text-[10px] font-bold text-emerald-700 uppercase block">{t("problems.resolved")}</span>
              <span className="text-2xl font-black text-emerald-800 font-mono mt-1 block">{counts.resolved}</span>
            </div>
          </div>
        </section>

        {/* ── 2. Dynamic Case Breakdown by Department ── */}
        <section className="bento-card p-6 border border-slate-200 bg-white">
          <div className="mb-4">
            <h2 className="text-xl font-black text-slate-900">
              {lang === "gu"
                ? "વિભાગવાર કેસ વિતરણ અને નોંધાયેલ સમયગાળો"
                : "Case Breakdown & Elapsed Days by Department"}
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              {lang === "gu"
                ? "સ્થાનિક પોર્ટલમાં નોંધાયેલ તારીખો પર આધારિત ગણતરી (બાહ્ય રીતે પ્રમાણિત સરકારી SLA નથી)."
                : "Calculated dynamically from portal case dates (not an externally audited government SLA metric)."}
            </p>
          </div>

          <div className="space-y-3 pt-2">
            {authorityResolutionStats.map((item) => (
              <div
                key={item.authority}
                className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
              >
                <span className="font-extrabold text-slate-900">{item.authority}</span>
                <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                  <span className="text-slate-600">
                    {item.cases} {lang === "gu" ? "કેસ" : "cases"} ({item.openCases}{" "}
                    {lang === "gu" ? "ખુલ્લા" : "open"}, {item.resolvedCases}{" "}
                    {lang === "gu" ? "ઉકેલાયેલ" : "resolved"})
                  </span>
                  <span className="font-mono font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                    {item.avgResolvedDays !== null
                      ? lang === "gu"
                        ? `ઉકેલ: ~${item.avgResolvedDays} દિવસ`
                        : `Resolved avg: ~${item.avgResolvedDays}d`
                      : item.avgOpenDays !== null
                      ? lang === "gu"
                        ? `ચાલુ: ~${item.avgOpenDays} દિવસ`
                        : `Open avg: ~${item.avgOpenDays}d`
                      : lang === "gu"
                      ? "તારીખ ઉપલબ્ધ નથી"
                      : "Pending dates"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── 3. Public Transparency Ledger (Sample Baseline) ── */}
        <section className="bento-card p-6 border border-slate-200 bg-white">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <div>
              <h2 className="text-xl font-black text-slate-900">
                {lang === "gu"
                  ? "સાર્વજનિક પારદર્શિતા લેજર (નમૂનારૂપ ડેટા)"
                  : "Public Transparency Ledger (Illustrative Baseline)"}
              </h2>
              <p className="text-xs text-slate-600 mt-0.5">
                {lang === "gu"
                  ? "પ્રાપ્ત થયેલા ભંડોળ, સામગ્રી અને તેના ઉપયોગનો નમૂનારૂપ અંદાજિત હિસાબ (લાઈવ બેંક ઓડિટ નથી)."
                  : "Illustrative accounting examples for in-kind and financial contributions (sample baseline, unverified externally)."}
              </p>
            </div>
            <div className="text-[11px] text-slate-600 font-medium">
              {lang === "gu"
                ? "RTI કલમ 4(1)(b) નમૂનારૂપ માળખું"
                : "RTI Section 4(1)(b) Disclosure Format (Sample)"}
            </div>
          </div>

          {/* Plain-Language Accounting Definitions */}
          <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-950 mb-4 flex flex-wrap gap-4">
            <span>
              <strong>{lang === "gu" ? "પ્રાપ્ત (Received):" : "Received:"}</strong>{" "}
              {lang === "gu" ? "પંચાયત ખાતામાં જમા થયેલ" : "Credited to Panchayat account"}
            </span>
            <span>
              <strong>{lang === "gu" ? "ફાળવેલ (Allocated):" : "Allocated:"}</strong>{" "}
              {lang === "gu" ? "નિર્ધારિત કામ માટે મંજૂર" : "Earmarked for approved work"}
            </span>
            <span>
              <strong>{lang === "gu" ? "વપરાયેલ (Utilized):" : "Utilized:"}</strong>{" "}
              {lang === "gu" ? "કામ પૂર્ણ થઈ ચૂકવણું થયેલ" : "Paid out after work completion"}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse min-w-[560px]">
              <thead>
                <tr className="bg-slate-100 text-slate-800 font-bold border-b border-slate-200">
                  <th className="p-3">{lang === "gu" ? "તારીખ" : "Date"}</th>
                  <th className="p-3">{lang === "gu" ? "પ્રોજેક્ટ / હેતુ" : "Project / Purpose"}</th>
                  <th className="p-3">{lang === "gu" ? "દાતા / સ્ત્રોત" : "Contributor"}</th>
                  <th className="p-3">{lang === "gu" ? "રકમ / પ્રકાર" : "Amount / Type"}</th>
                  <th className="p-3">{lang === "gu" ? "સ્થિતિ" : "Status"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {ledgerItems.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/70">
                    <td className="p-3 font-mono text-slate-500">{item.date}</td>
                    <td className="p-3 font-bold text-slate-900">{item.projectTitle[lang]}</td>
                    <td className="p-3">{item.contributor}</td>
                    <td className="p-3 font-mono font-extrabold text-orange-800">{item.amount}</td>
                    <td className="p-3">
                      <span className="font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                        {lang === "gu"
                          ? item.status === "allocated"
                            ? "ફાળવેલ"
                            : item.status === "utilized"
                            ? "વપરાયેલ"
                            : "પ્રાપ્ત"
                          : item.status.toUpperCase()}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ── 4. Before & After Showcase ── */}
        <section className="bento-card p-6 border border-slate-200 bg-white">
          <div className="mb-6">
            <h2 className="text-xl font-black text-slate-900">
              {lang === "gu"
                ? "ઉકેલિત કાર્યો: પહેલાં અને પછી (નમૂનારૂપ બેઝલાઇન)"
                : "Before & After Showcase (Illustrative Sample Baseline)"}
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              {lang === "gu"
                ? "ગ્રામ વિકાસ કાર્યોના નમૂનારૂપ દૃષ્ટાંતો અને અંદાજિત લાભાર્થી વિગતો."
                : "Illustrative examples of community works with estimated beneficiary counts (unverified sample data)."}
            </p>
          </div>

          <div className="space-y-6">
            {beforeAfterItems.map((item) => (
              <div key={item.id} className="p-5 bg-slate-50 rounded-2xl border border-slate-200">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <h3 className="text-base font-extrabold text-slate-900">{item.title[lang]}</h3>
                  <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                    {lang === "gu" ? `ઉકેલ તારીખ: ${item.resolvedDate}` : `Resolved: ${item.resolvedDate}`}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-3">
                  <div className="rounded-xl overflow-hidden border border-slate-200 aspect-16/10 relative">
                    <img src={item.beforeImage} alt={t("impact.before")} className="w-full h-full object-cover" loading="lazy" decoding="async" />
                    <span className="absolute top-2 left-2 bg-slate-900/80 text-white text-[10px] font-bold px-2 py-0.5 rounded">
                      {t("impact.before")}
                    </span>
                  </div>
                  <div className="rounded-xl overflow-hidden border border-slate-200 aspect-16/10 relative">
                    <img src={item.afterImage} alt={t("impact.after")} className="w-full h-full object-cover" loading="lazy" decoding="async" />
                    <span className="absolute top-2 left-2 bg-emerald-700 text-white text-[10px] font-bold px-2 py-0.5 rounded">
                      {t("impact.after")}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-2.5 rounded-lg bg-white border border-slate-200">
                    <span className="font-bold text-rose-700 block mb-0.5">
                      {lang === "gu" ? "પહેલાંની સ્થિતિ:" : "Before Condition:"}
                    </span>
                    <p className="text-slate-600">{item.beforeDesc[lang]}</p>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white border border-slate-200">
                    <span className="font-bold text-emerald-800 block mb-0.5">
                      {lang === "gu" ? "પછીનો સુધારો:" : "After Improvement:"}
                    </span>
                    <p className="text-slate-600">{item.afterDesc[lang]}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Relevant Next Step (Phase 4) ─────────────────────── */}
        <NextStepBanner
          title={
            lang === "gu"
              ? "ચાલુ સમસ્યાઓનું નિરાકરણ લાવવામાં મદદ કરવા તૈયાર છો?"
              : "Ready to help resolve open village grievances?"
          }
          subtitle={
            lang === "gu"
              ? "તમારા વિસ્તારની સમસ્યા જુઓ, સમર્થન આપો અથવા CSR/દાતા સહયોગ દ્વારા ફંડિંગ પૂરું પાડો."
              : "Endorse open community issues or back priority village initiatives as an institutional partner."
          }
          primaryAction={{
            label: lang === "gu" ? "ખુલ્લી સમસ્યાઓ જુઓ" : "View Open Grievances",
            to: "/problems",
          }}
          secondaryAction={{
            label: lang === "gu" ? "CSR / દાતા ભાગીદારી" : "CSR / Donor Support",
            to: "/help",
          }}
        />
      </div>
    </div>
  );
};
