import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import {
  Compass,
  Clock,
  ArrowRight,
  Lightbulb,
  CheckCircle2,
} from "lucide-react";
import { portalWorkflowGuides } from "../../data/portalGuide";

export const PortalUsageGuideSection: React.FC = () => {
  const { i18n } = useTranslation();
  const lang = i18n.language === "gu" ? "gu" : "en";
  const [activeGuideId, setActiveGuideId] = useState<string>(
    portalWorkflowGuides[0].id
  );

  const activeGuide =
    portalWorkflowGuides.find((g) => g.id === activeGuideId) ??
    portalWorkflowGuides[0];

  return (
    <section
      id="portal-guide"
      aria-labelledby="portal-guide-title"
      className="bento-card p-6 sm:p-8 bg-white border border-slate-200 space-y-6"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-amber-900 bg-amber-50 px-3 py-1 rounded-full border border-amber-200 mb-2">
            <Compass size={13} aria-hidden="true" />
            {lang === "gu"
              ? "નાગરિક પોર્ટલ ઉપયોગ માર્ગદર્શિકા"
              : "Citizen Portal Usage Guide"}
          </span>
          <h2
            id="portal-guide-title"
            className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight"
          >
            {lang === "gu"
              ? "પોર્ટલનો ઉપયોગ કરવાની પગલાવાર માર્ગદર્શિકા"
              : "Step-by-Step Guide to Using the Vejagam Portal"}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl">
            {lang === "gu"
              ? "પ્રથમ વખત પોર્ટલ વાપરતા નાગરિકો માટે સમસ્યા નોંધણી, ટ્રેકિંગ, SWAGAT અરજી અને સુગમ્યતા સુવિધાઓની સરળ સમજૂતી."
              : "Interactive walkthroughs for first-time citizens covering issue reporting, case tracking, SWAGAT petitions, and accessibility tools."}
          </p>
        </div>

        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 bg-slate-100 border border-slate-200 px-3.5 py-2 rounded-xl self-start lg:self-auto">
          <CheckCircle2 size={15} className="text-emerald-700" aria-hidden="true" />
          {lang === "gu"
            ? `${portalWorkflowGuides.length} મુખ્ય પ્રક્રિયાઓ`
            : `${portalWorkflowGuides.length} Guided Workflows`}
        </span>
      </div>

      {/* Workflow Selector Tabs */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3"
        role="tablist"
        aria-label={lang === "gu" ? "પોર્ટલ પ્રક્રિયાઓ" : "Portal Workflows"}
      >
        {portalWorkflowGuides.map((guide) => {
          const isSelected = guide.id === activeGuide.id;
          return (
            <button
              key={guide.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveGuideId(guide.id)}
              className={`text-left p-4 rounded-2xl border transition flex flex-col justify-between gap-2 ${
                isSelected
                  ? "bg-[#0b2545] text-white border-[#0b2545] shadow-md"
                  : "bg-slate-50 text-slate-800 border-slate-200 hover:bg-white hover:border-orange-300"
              }`}
            >
              <span
                className={`text-[10px] font-extrabold uppercase tracking-wider ${
                  isSelected ? "text-amber-300" : "text-orange-700"
                }`}
              >
                {guide.badge[lang]}
              </span>
              <span className="text-xs sm:text-sm font-extrabold leading-snug">
                {guide.title[lang]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Guide Detail Panel */}
      <div
        role="tabpanel"
        aria-label={activeGuide.title[lang]}
        className="rounded-3xl border border-slate-200 bg-slate-50/70 p-5 sm:p-7 space-y-6"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-slate-600">
              <Clock size={14} className="text-orange-700" aria-hidden="true" />
              <span>{activeGuide.estimatedTime[lang]}</span>
            </div>
            <h3 className="text-lg sm:text-xl font-black text-slate-900">
              {activeGuide.title[lang]}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              {activeGuide.summary[lang]}
            </p>
          </div>

          <Link
            to={activeGuide.ctaTo}
            className="btn-primary text-xs font-bold py-2.5 px-5 inline-flex items-center gap-2 shrink-0 self-start md:self-auto"
          >
            <span>{activeGuide.ctaLabel[lang]}</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {activeGuide.steps.map((step, index) => (
            <li
              key={index}
              className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 space-y-2 shadow-2xs"
            >
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-orange-600 text-white font-black text-xs flex items-center justify-center shrink-0">
                  {index + 1}
                </span>
                <h4 className="text-sm sm:text-base font-extrabold text-slate-900">
                  {step.title[lang]}
                </h4>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pl-11">
                {step.detail[lang]}
              </p>
              {step.tip && (
                <div className="ml-11 p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-950 flex items-start gap-2">
                  <Lightbulb size={14} className="text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{step.tip[lang]}</span>
                </div>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
