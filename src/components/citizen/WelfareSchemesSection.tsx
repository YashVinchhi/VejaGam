import React, { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Landmark,
  Search,
  ExternalLink,
  CheckCircle2,
  FileText,
  ChevronDown,
} from "lucide-react";
import {
  schemeCategories,
  welfareSchemes,
  type SchemeCategory,
} from "../../data/welfareSchemes";

export const WelfareSchemesSection: React.FC = () => {
  const { i18n } = useTranslation();
  const lang = i18n.language === "gu" ? "gu" : "en";

  const [selectedCategory, setSelectedCategory] = useState<
    SchemeCategory | "all"
  >("all");
  const [levelFilter, setLevelFilter] = useState<"all" | "central" | "state">(
    "all"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedDocs, setExpandedDocs] = useState<Record<string, boolean>>({});

  const filteredSchemes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return welfareSchemes.filter((scheme) => {
      if (selectedCategory !== "all" && scheme.category !== selectedCategory) {
        return false;
      }
      if (levelFilter !== "all" && scheme.level !== levelFilter) {
        return false;
      }
      if (!q) return true;
      return (
        scheme.title.gu.toLowerCase().includes(q) ||
        scheme.title.en.toLowerCase().includes(q) ||
        scheme.benefit.gu.toLowerCase().includes(q) ||
        scheme.benefit.en.toLowerCase().includes(q) ||
        scheme.department.gu.toLowerCase().includes(q) ||
        scheme.department.en.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, levelFilter, searchQuery]);

  const toggleDocs = (id: string) => {
    setExpandedDocs((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="schemes"
      aria-labelledby="welfare-schemes-title"
      className="bento-card p-6 sm:p-8 bg-white border border-slate-200 space-y-6"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-emerald-900 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 mb-2">
            <Landmark size={13} aria-hidden="true" />
            {lang === "gu"
              ? "સરકારી કલ્યાણકારી યોજનાઓ"
              : "Government Welfare Schemes"}
          </span>
          <h2
            id="welfare-schemes-title"
            className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight"
          >
            {lang === "gu"
              ? "ગ્રામજનો માટે કેન્દ્ર અને ગુજરાત સરકારની મુખ્ય યોજનાઓ"
              : "Central & Gujarat State Welfare Schemes for Villagers"}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl">
            {lang === "gu"
              ? "ખેતી, પશુપાલન, આરોગ્ય, આવાસ, સોલાર વીજળી અને મહિલા સશક્તિકરણ યોજનાઓની પાત્રતા, જરૂરી પુરાવા અને સત્તાવાર પોર્ટલ લિંક્સ."
              : "Explore eligibility, key benefits, required documents, and official .gov.in application portals for rural citizens."}
          </p>
        </div>

        {/* Central / State Filter */}
        <div
          className="inline-flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200 self-start lg:self-auto"
          role="group"
          aria-label={lang === "gu" ? "સરકાર સ્તર" : "Government Level"}
        >
          {(
            [
              { id: "all", label: { gu: "તમામ", en: "All" } },
              { id: "central", label: { gu: "કેન્દ્ર સરકાર", en: "Central" } },
              { id: "state", label: { gu: "ગુજરાત રાજ્ય", en: "Gujarat State" } },
            ] as const
          ).map((lvl) => (
            <button
              key={lvl.id}
              type="button"
              onClick={() => setLevelFilter(lvl.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                levelFilter === lvl.id
                  ? "bg-white text-slate-900 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {lvl.label[lang]}
            </button>
          ))}
        </div>
      </div>

      {/* Search & Category Tabs */}
      <div className="space-y-4">
        <div className="relative">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label={
              lang === "gu" ? "યોજના શોધો" : "Search government welfare schemes"
            }
            placeholder={
              lang === "gu"
                ? "યોજના શોધો (દા.ત. કિસાન, આવાસ, આયુષ્માન, સોલાર, દીકરી)..."
                : "Search schemes (e.g. PM-KISAN, i-Khedut, Ayushman, solar, housing)..."
            }
            className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm border border-slate-300 rounded-xl bg-slate-50 focus:bg-white focus:ring-2 focus:ring-orange-600 focus:outline-none"
          />
        </div>

        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label={lang === "gu" ? "યોજના વિભાગો" : "Scheme Categories"}
        >
          {schemeCategories.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition border ${
                  active
                    ? "bg-[#0b2545] text-white border-[#0b2545] shadow-xs"
                    : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                }`}
              >
                {cat.label[lang]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Schemes Grid */}
      {filteredSchemes.length === 0 ? (
        <div className="p-8 text-center rounded-2xl bg-slate-50 border border-dashed border-slate-300">
          <p className="text-sm font-bold text-slate-700">
            {lang === "gu"
              ? "આ ફિલ્ટર મુજબ કોઈ યોજના મળી નથી."
              : "No welfare schemes match the selected filters."}
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("all");
              setLevelFilter("all");
              setSearchQuery("");
            }}
            className="btn-secondary text-xs mt-3"
          >
            {lang === "gu" ? "ફિલ્ટર રીસેટ કરો" : "Reset Filters"}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filteredSchemes.map((scheme) => {
            const docsOpen = Boolean(expandedDocs[scheme.id]);
            return (
              <article
                key={scheme.id}
                className="rounded-2xl border border-slate-200 bg-white hover:border-orange-300 transition p-5 flex flex-col justify-between gap-4 shadow-2xs"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full border ${
                        scheme.level === "state"
                          ? "bg-orange-50 text-orange-900 border-orange-200"
                          : "bg-sky-50 text-sky-900 border-sky-200"
                      }`}
                    >
                      {scheme.level === "state"
                        ? lang === "gu"
                          ? "ગુજરાત સરકાર"
                          : "Gujarat State"
                        : lang === "gu"
                        ? "કેન્દ્ર સરકાર"
                        : "Central Govt."}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-500 truncate">
                      {scheme.department[lang]}
                    </span>
                  </div>

                  <h3 className="text-base font-black text-slate-900 leading-snug">
                    {scheme.title[lang]}
                  </h3>

                  <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200/80 text-xs text-emerald-950 leading-relaxed">
                    <strong className="block text-[11px] uppercase tracking-wider text-emerald-800 mb-0.5">
                      {lang === "gu" ? "મુખ્ય લાભ:" : "Key Benefit:"}
                    </strong>
                    {scheme.benefit[lang]}
                  </div>

                  <div className="text-xs text-slate-700 leading-relaxed">
                    <strong className="text-slate-900">
                      {lang === "gu" ? "પાત્રતા: " : "Eligibility: "}
                    </strong>
                    {scheme.eligibility[lang]}
                  </div>

                  {/* Expandable Documents List */}
                  <div>
                    <button
                      type="button"
                      aria-expanded={docsOpen}
                      onClick={() => toggleDocs(scheme.id)}
                      className="w-full flex items-center justify-between text-xs font-bold text-slate-800 bg-slate-50 hover:bg-slate-100 px-3 py-2 rounded-xl border border-slate-200 transition"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <FileText size={14} className="text-orange-700" aria-hidden="true" />
                        {lang === "gu"
                          ? `જરૂરી દસ્તાવેજો (${scheme.documents.length})`
                          : `Required Documents (${scheme.documents.length})`}
                      </span>
                      <ChevronDown
                        size={15}
                        aria-hidden="true"
                        className={`transition-transform ${docsOpen ? "rotate-180" : ""}`}
                      />
                    </button>

                    {docsOpen && (
                      <ul className="mt-2 space-y-1.5 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700">
                        {scheme.documents.map((doc, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle2
                              size={13}
                              className="text-emerald-700 shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{doc[lang]}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 space-y-3">
                  <div className="text-[11px] text-slate-600">
                    <strong className="text-slate-800">
                      {lang === "gu" ? "અરજીનું માધ્યમ: " : "Where to Apply: "}
                    </strong>
                    {scheme.applyChannel[lang]}
                  </div>

                  <a
                    href={scheme.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary w-full text-xs font-bold py-2 px-3 inline-flex items-center justify-center gap-1.5"
                  >
                    <span>
                      {lang === "gu" ? "સત્તાવાર પોર્ટલ ખોલો" : "Visit Official Portal"}
                    </span>
                    <ExternalLink size={13} aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
