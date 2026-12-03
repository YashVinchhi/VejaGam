import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import {
  CalendarDays,
  MapPin,
  Users,
  ArrowRight,
  Info,
} from "lucide-react";
import {
  gramSabhaCalendar,
  type CivicEventType,
} from "../../data/gramSabhaCalendar";

export const GramSabhaCalendarSection: React.FC = () => {
  const { i18n } = useTranslation();
  const lang = i18n.language === "gu" ? "gu" : "en";
  const [filterType, setFilterType] = useState<CivicEventType | "all">("all");

  const visibleEvents = gramSabhaCalendar.filter(
    (ev) => filterType === "all" || ev.type === filterType
  );

  return (
    <section
      id="gram-sabha"
      aria-labelledby="gram-sabha-calendar-title"
      className="bento-card p-6 sm:p-8 bg-white border border-slate-200 space-y-6"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-emerald-900 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 mb-2">
            <CalendarDays size={13} aria-hidden="true" />
            {lang === "gu"
              ? "ગ્રામ સભા અને નાગરિક કેલેન્ડર"
              : "Gram Sabha & Civic Calendar"}
          </span>
          <h2
            id="gram-sabha-calendar-title"
            className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight"
          >
            {lang === "gu"
              ? "વૈધાનિક ગ્રામ સભાઓ અને વાર્ષિક ગામ શિબિરો"
              : "Statutory Gram Sabhas & Annual Village Civic Schedule"}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl">
            {lang === "gu"
              ? "ગુજરાત પંચાયત અધિનિયમ મુજબની ૪ મુખ્ય ગ્રામ સભા તારીખો તથા મોસમી પંચાયત/પશુપાલન કામગીરીનું કેલેન્ડર."
              : "Quarterly statutory Gram Sabha schedule and seasonal community drives so residents can prepare agenda items ahead of time."}
          </p>
        </div>

        <div
          className="inline-flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200 self-start lg:self-auto"
          role="group"
          aria-label={lang === "gu" ? "કેલેન્ડર પ્રકાર" : "Calendar Event Type"}
        >
          {(
            [
              { id: "all", label: { gu: "તમામ", en: "All" } },
              { id: "gram-sabha", label: { gu: "ગ્રામ સભા", en: "Gram Sabha" } },
              { id: "seasonal-drive", label: { gu: "મોસમી શિબિર", en: "Seasonal Drives" } },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterType(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                filterType === tab.id
                  ? "bg-white text-slate-900 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {tab.label[lang]}
            </button>
          ))}
        </div>
      </div>

      {/* Statutory Notice Caveat */}
      <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-sky-50 border border-sky-200 text-xs text-sky-950">
        <Info size={16} className="text-sky-700 shrink-0 mt-0.5" aria-hidden="true" />
        <p className="leading-relaxed">
          {lang === "gu"
            ? "સૂચના: વૈધાનિક ગ્રામ સભાઓ સામાન્ય રીતે ૨૬ જાન્યુઆરી, ૧ મે, ૧૫ ઓગસ્ટ અને ૨ ઓક્ટોબરના રોજ યોજાય છે. સભાનો ચોક્કસ સમય અને સ્થળ તલાટી-કમ-મંત્રી દ્વારા ૭ દિવસ અગાઉ પંચાયત નોટિસ બોર્ડ પર જાહેર કરવામાં આવે છે."
            : "Notice: Statutory Gram Sabhas follow the standard quarterly schedule (26 Jan, 1 May, 15 Aug, 2 Oct). Exact meeting times and venues are confirmed via official Panchayat notice 7 days in advance."}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {visibleEvents.map((event) => (
          <article
            key={event.id}
            className="rounded-2xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:border-orange-300 transition p-5 flex flex-col justify-between gap-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full border ${
                    event.type === "gram-sabha"
                      ? "bg-orange-50 text-orange-900 border-orange-200"
                      : "bg-emerald-50 text-emerald-900 border-emerald-200"
                  }`}
                >
                  {event.quarterOrWindow[lang]}
                </span>
                <span className="text-[11px] font-bold text-slate-600">
                  {event.statutoryDate[lang]}
                </span>
              </div>

              <h3 className="text-base font-black text-slate-900 leading-snug">
                {event.title[lang]}
              </h3>

              <p className="text-xs text-slate-600 flex items-center gap-1.5 font-medium">
                <MapPin size={14} className="text-orange-700 shrink-0" aria-hidden="true" />
                <span>{event.venue[lang]}</span>
              </p>

              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {event.agendaFocus[lang]}
              </p>
            </div>

            <div className="pt-3 border-t border-slate-200/80 space-y-2.5">
              <div className="p-3 rounded-xl bg-white border border-slate-200 text-xs text-slate-700 flex items-start gap-2">
                <Users size={14} className="text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{event.citizenAction[lang]}</span>
              </div>

              <Link
                to="/updates"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-700 hover:text-orange-900 hover:underline min-h-[44px]"
              >
                <span>
                  {lang === "gu"
                    ? "પંચાયત અપડેટ્સ અને જાહેરાતો જુઓ"
                    : "Check Panchayat Updates & Notices"}
                </span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
