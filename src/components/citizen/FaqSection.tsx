import React, { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import {
  HelpCircle,
  Search,
  ChevronDown,
  ArrowRight,
  ChevronsUpDown,
} from "lucide-react";
import {
  faqCategories,
  faqItems,
  type FaqCategory,
} from "../../data/faqData";
import { TextToSpeechButton } from "../shared/TextToSpeechButton";

export const FaqSection: React.FC = () => {
  const { i18n } = useTranslation();
  const lang = i18n.language === "gu" ? "gu" : "en";

  const [selectedCategory, setSelectedCategory] = useState<FaqCategory | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({
    "faq-1": true,
  });

  const filteredFaqs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return faqItems.filter((item) => {
      const catMatch =
        selectedCategory === "all" || item.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        item.question.gu.toLowerCase().includes(q) ||
        item.question.en.toLowerCase().includes(q) ||
        item.answer.gu.toLowerCase().includes(q) ||
        item.answer.en.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const allVisibleOpen =
    filteredFaqs.length > 0 && filteredFaqs.every((item) => Boolean(openIds[item.id]));

  const toggleAllVisible = () => {
    const nextState = !allVisibleOpen;
    setOpenIds((prev) => {
      const updated = { ...prev };
      for (const item of filteredFaqs) {
        updated[item.id] = nextState;
      }
      return updated;
    });
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-section-title"
      className="bento-card p-6 sm:p-8 bg-white border border-slate-200 space-y-6"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-orange-800 bg-orange-50 px-3 py-1 rounded-full border border-orange-200 mb-2">
            <HelpCircle size={13} aria-hidden="true" />
            {lang === "gu" ? "વારંવાર પૂછાતા પ્રશ્નો (FAQ)" : "Bilingual Citizen FAQ"}
          </span>
          <h2
            id="faq-section-title"
            className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight"
          >
            {lang === "gu"
              ? "નાગરિક પ્રશ્નો અને સ્પષ્ટ ઉત્તરો"
              : "Frequently Asked Questions"}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl">
            {lang === "gu"
              ? "ફરિયાદ નોંધણી, પંચાયત સમયમર્યાદા, ગોપનીયતા, CSR સહયોગ અને ઑફલાઇન ઉપયોગ અંગેના સામાન્ય પ્રશ્નો."
              : "Clear answers on grievance filing, Citizen's Charter SLAs, privacy under DPDP 2023, CSR support, and offline usage."}
          </p>
        </div>

        <button
          type="button"
          onClick={toggleAllVisible}
          disabled={filteredFaqs.length === 0}
          className="btn-secondary text-xs font-bold px-4 py-2 self-start lg:self-auto disabled:opacity-50"
        >
          <ChevronsUpDown size={15} aria-hidden="true" />
          <span>
            {allVisibleOpen
              ? lang === "gu"
                ? "બધા બંધ કરો"
                : "Collapse All"
              : lang === "gu"
              ? "બધા ખોલો"
              : "Expand All"}
          </span>
        </button>
      </div>

      {/* Search & Category Filters */}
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
              lang === "gu" ? "પ્રશ્નોમાં શોધો" : "Search frequently asked questions"
            }
            placeholder={
              lang === "gu"
                ? "પ્રશ્ન અથવા કીવર્ડ શોધો (દા.ત. પાણી, RTI, SWAGAT, ઑફલાઇન)..."
                : "Search questions by keyword (e.g. SWAGAT, RTI, offline, anonymous)..."
            }
            className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm border border-slate-300 rounded-xl bg-slate-50 focus:bg-white focus:ring-2 focus:ring-orange-600 focus:outline-none"
          />
        </div>

        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label={lang === "gu" ? "FAQ વિભાગો" : "FAQ Categories"}
        >
          {faqCategories.map((cat) => {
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

      {/* Accordion List */}
      {filteredFaqs.length === 0 ? (
        <div className="p-8 text-center rounded-2xl bg-slate-50 border border-dashed border-slate-300">
          <p className="text-sm font-bold text-slate-700">
            {lang === "gu"
              ? "તમારી શોધ મુજબ કોઈ પ્રશ્ન મળ્યો નથી."
              : "No matching questions found for your search."}
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("all");
            }}
            className="btn-secondary text-xs mt-3"
          >
            {lang === "gu" ? "ફિલ્ટર રીસેટ કરો" : "Reset Filters"}
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredFaqs.map((item, idx) => {
            const isOpen = Boolean(openIds[item.id]);
            const panelId = `${item.id}-panel`;
            const btnId = `${item.id}-button`;
            const catObj = faqCategories.find((c) => c.id === item.category);

            return (
              <div
                key={item.id}
                className={`rounded-2xl border transition ${
                  isOpen
                    ? "border-orange-300 bg-orange-50/30 shadow-2xs"
                    : "border-slate-200 bg-white hover:border-slate-300"
                }`}
              >
                <h3>
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="w-full px-4 sm:px-5 py-4 text-left flex items-start justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                        {String(idx + 1).padStart(2, "0")} • {catObj?.label[lang]}
                      </span>
                      <span className="block text-sm sm:text-base font-extrabold text-slate-900 leading-snug">
                        {item.question[lang]}
                      </span>
                    </div>
                    <ChevronDown
                      size={18}
                      aria-hidden="true"
                      className={`shrink-0 mt-1 text-slate-600 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-orange-700" : ""
                      }`}
                    />
                  </button>
                </h3>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    className="px-4 sm:px-5 pb-5 pt-1 border-t border-slate-100 space-y-3"
                  >
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      {item.answer[lang]}
                    </p>
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <TextToSpeechButton
                        text={`${item.question[lang]}. ${item.answer[lang]}`}
                        lang={lang}
                        size="sm"
                      />
                      {item.relatedLink && (
                        <Link
                          to={item.relatedLink.to}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-700 hover:text-orange-900 hover:underline min-h-[44px] px-2"
                        >
                          <span>{item.relatedLink.label[lang]}</span>
                          <ArrowRight size={14} aria-hidden="true" />
                        </Link>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
