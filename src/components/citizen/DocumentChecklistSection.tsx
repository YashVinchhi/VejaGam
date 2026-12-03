import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  ClipboardCheck,
  Building2,
  Clock,
  ExternalLink,
  RotateCcw,
  CheckSquare,
  Square,
} from "lucide-react";
import { serviceDocumentChecklists } from "../../data/documentChecklists";

export const DocumentChecklistSection: React.FC = () => {
  const { i18n } = useTranslation();
  const lang = i18n.language === "gu" ? "gu" : "en";

  const [activeServiceId, setActiveServiceId] = useState<string>(
    serviceDocumentChecklists[0].id
  );
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>({});

  const activeService =
    serviceDocumentChecklists.find((s) => s.id === activeServiceId) ??
    serviceDocumentChecklists[0];

  const completedCount = activeService.items.filter(
    (item) => checkedMap[item.id]
  ).length;
  const totalCount = activeService.items.length;
  const progressPct = Math.round((completedCount / totalCount) * 100);

  const toggleItem = (id: string) => {
    setCheckedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const resetActiveChecklist = () => {
    setCheckedMap((prev) => {
      const next = { ...prev };
      for (const item of activeService.items) {
        delete next[item.id];
      }
      return next;
    });
  };

  return (
    <section
      id="documents"
      aria-labelledby="document-checklist-title"
      className="bento-card p-6 sm:p-8 bg-white border border-slate-200 space-y-6"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-indigo-900 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200 mb-2">
            <ClipboardCheck size={13} aria-hidden="true" />
            {lang === "gu"
              ? "પ્રમાણપત્ર અને દસ્તાવેજ ચેકલિસ્ટ"
              : "Certificate & Document Checklist"}
          </span>
          <h2
            id="document-checklist-title"
            className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight"
          >
            {lang === "gu"
              ? "પંચાયત કચેરીએ જતા પહેલા જરૂરી કાગળો તૈયાર કરો"
              : "Prepare Required Documents Before Visiting the Panchayat"}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl">
            {lang === "gu"
              ? "ધક્કા ઓછા કરવા માટે તમારે જે પ્રમાણપત્ર કે સેવા જોઈએ છે તે પસંદ કરો અને તમારી પાસે રહેલા પુરાવા પર ટિક કરો."
              : "Select a Panchayat or e-Gram service and check off documents you already have ready to save repeat office trips."}
          </p>
        </div>

        <button
          type="button"
          onClick={resetActiveChecklist}
          disabled={completedCount === 0}
          className="btn-secondary text-xs font-bold px-4 py-2 self-start lg:self-auto disabled:opacity-50"
        >
          <RotateCcw size={14} aria-hidden="true" />
          <span>{lang === "gu" ? "ચેકલિસ્ટ રીસેટ કરો" : "Reset Checklist"}</span>
        </button>
      </div>

      {/* Service Selector */}
      <div
        className="flex flex-wrap gap-2"
        role="tablist"
        aria-label={lang === "gu" ? "પંચાયત સેવાઓ" : "Panchayat Services"}
      >
        {serviceDocumentChecklists.map((service) => {
          const isSelected = service.id === activeService.id;
          return (
            <button
              key={service.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveServiceId(service.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition border ${
                isSelected
                  ? "bg-[#0b2545] text-white border-[#0b2545] shadow-xs"
                  : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
              }`}
            >
              {service.serviceName[lang]}
            </button>
          );
        })}
      </div>

      {/* Checklist Card */}
      <div
        role="tabpanel"
        aria-label={activeService.serviceName[lang]}
        className="rounded-3xl border border-slate-200 bg-slate-50/70 p-5 sm:p-7 space-y-5"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div className="space-y-1.5">
            <h3 className="text-lg sm:text-xl font-black text-slate-900">
              {activeService.serviceName[lang]}
            </h3>
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <Building2 size={14} className="text-orange-700" aria-hidden="true" />
                {activeService.issuingDesk[lang]}
              </span>
              <span className="inline-flex items-center gap-1.5 font-bold text-emerald-800">
                <Clock size={14} aria-hidden="true" />
                {lang === "gu" ? "અંદાજિત સમય: " : "Target SLA: "}
                {activeService.sla[lang]}
              </span>
            </div>
          </div>

          {activeService.portalUrl && (
            <a
              href={activeService.portalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary text-xs font-bold py-2 px-4 inline-flex items-center gap-1.5 shrink-0 self-start md:self-auto"
            >
              <span>
                {lang === "gu" ? "અધિકૃત પોર્ટલ" : "Official Portal"}
              </span>
              <ExternalLink size={13} aria-hidden="true" />
            </a>
          )}
        </div>

        {/* Readiness Progress Bar */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-bold text-slate-700">
            <span>
              {lang === "gu" ? "તૈયાર દસ્તાવેજો:" : "Document Readiness:"}
            </span>
            <span className="font-mono text-emerald-800">
              {completedCount}/{totalCount} ({progressPct}%)
            </span>
          </div>
          <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-600 transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Checkable Items */}
        <ul className="space-y-2.5">
          {activeService.items.map((item) => {
            const checked = Boolean(checkedMap[item.id]);
            return (
              <li key={item.id}>
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={checked}
                  onClick={() => toggleItem(item.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition flex items-start gap-3 ${
                    checked
                      ? "bg-emerald-50 border-emerald-300 text-emerald-950"
                      : "bg-white border-slate-200 text-slate-800 hover:border-orange-300"
                  }`}
                >
                  {checked ? (
                    <CheckSquare
                      size={18}
                      className="text-emerald-700 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  ) : (
                    <Square
                      size={18}
                      className="text-slate-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  )}
                  <div className="space-y-1">
                    <span
                      className={`block text-xs sm:text-sm font-bold ${
                        checked ? "line-through text-emerald-800" : "text-slate-900"
                      }`}
                    >
                      {item.label[lang]}
                    </span>
                    {item.note && (
                      <span className="block text-[11px] text-slate-600">
                        {item.note[lang]}
                      </span>
                    )}
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};
