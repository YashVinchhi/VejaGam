import React, { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { BookA, Search, ArrowRight } from "lucide-react";
import {
  glossaryCategories,
  panchayatGlossary,
  type GlossaryCategory,
} from "../../data/panchayatGlossary";
import { TextToSpeechButton } from "../shared/TextToSpeechButton";

export const PanchayatGlossarySection: React.FC = () => {
  const { i18n } = useTranslation();
  const lang = i18n.language === "gu" ? "gu" : "en";

  const [selectedCategory, setSelectedCategory] = useState<
    GlossaryCategory | "all"
  >("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredTerms = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return panchayatGlossary.filter((entry) => {
      if (selectedCategory !== "all" && entry.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      return (
        entry.term.gu.toLowerCase().includes(q) ||
        entry.term.en.toLowerCase().includes(q) ||
        (entry.transliteration?.toLowerCase().includes(q) ?? false) ||
        entry.definition.gu.toLowerCase().includes(q) ||
        entry.definition.en.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section
      id="glossary"
      aria-labelledby="panchayat-glossary-title"
      className="bento-card p-6 sm:p-8 bg-white border border-slate-200 space-y-6"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-sky-900 bg-sky-50 px-3 py-1 rounded-full border border-sky-200 mb-2">
            <BookA size={13} aria-hidden="true" />
            {lang === "gu"
              ? "પંચાયત શબ્દકોશ (Glossary)"
              : "Panchayat Terminology Glossary"}
          </span>
          <h2
            id="panchayat-glossary-title"
            className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight"
          >
            {lang === "gu"
              ? "પંચાયત, મહેસૂલ અને વહીવટી શબ્દોની સરળ સમજ"
              : "Plain-Language Guide to Panchayat & Revenue Terms"}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl">
            {lang === "gu"
              ? "ગ્રામ સભા, ૭/૧૨ ઉતારા, ઠરાવ, TDO, SWAGAT અને DPR જેવા દસ્તાવેજી શબ્દોના અર્થ અને ગામડાના વ્યવહારુ ઉદાહરણો."
              : "Clear bilingual explanations and village examples for everyday Panchayat, land revenue, and civic governance terms."}
          </p>
        </div>

        <span className="text-xs font-bold text-slate-700 bg-slate-100 border border-slate-200 px-3.5 py-2 rounded-xl self-start lg:self-auto">
          {lang === "gu"
            ? `કુલ ${panchayatGlossary.length} મુખ્ય શબ્દો`
            : `${panchayatGlossary.length} Essential Terms`}
        </span>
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
              lang === "gu"
                ? "શબ્દકોશમાં શોધો"
                : "Search Panchayat glossary terms"
            }
            placeholder={
              lang === "gu"
                ? "શબ્દ શોધો (દા.ત. ગ્રામ સભા, ૭/૧૨, ગૌચર, તલાટી, ઠરાવ)..."
                : "Search terms (e.g. Gram Sabha, 7/12, Gauchar, Talati, DPR)..."
            }
            className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm border border-slate-300 rounded-xl bg-slate-50 focus:bg-white focus:ring-2 focus:ring-orange-600 focus:outline-none"
          />
        </div>

        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label={lang === "gu" ? "શબ્દકોશ વિભાગો" : "Glossary Categories"}
        >
          {glossaryCategories.map((cat) => {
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

      {/* Terms Grid */}
      {filteredTerms.length === 0 ? (
        <div className="p-8 text-center rounded-2xl bg-slate-50 border border-dashed border-slate-300">
          <p className="text-sm font-bold text-slate-700">
            {lang === "gu"
              ? "તમારી શોધ મુજબ કોઈ શબ્દ મળ્યો નથી."
              : "No glossary terms match your search."}
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("all");
              setSearchQuery("");
            }}
            className="btn-secondary text-xs mt-3"
          >
            {lang === "gu" ? "બધા શબ્દો બતાવો" : "Show All Terms"}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredTerms.map((entry) => (
            <article
              key={entry.id}
              className="rounded-2xl border border-slate-200 bg-slate-50/40 hover:bg-white hover:border-orange-300 transition p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-sky-900 bg-sky-50 border border-sky-200 px-2.5 py-0.5 rounded-full">
                    {entry.shortTag[lang]}
                  </span>
                  {entry.transliteration && (
                    <span className="text-[11px] font-mono text-slate-500">
                      {entry.transliteration}
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="text-base sm:text-lg font-black text-slate-900 leading-snug">
                    {entry.term[lang]}
                  </h3>
                  <p className="text-[11px] font-semibold text-slate-500">
                    {lang === "gu" ? entry.term.en : entry.term.gu}
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {entry.definition[lang]}
                </p>

                <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200/70 text-xs text-slate-800 leading-relaxed">
                  <strong className="text-amber-900">
                    {lang === "gu" ? "ગામનો સંદર્ભ: " : "Village Context: "}
                  </strong>
                  {entry.example[lang]}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2">
                <TextToSpeechButton
                  text={`${entry.term[lang]}. ${entry.definition[lang]}`}
                  lang={lang}
                  size="sm"
                />
                {entry.relatedPath && (
                  <Link
                    to={entry.relatedPath.to}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-700 hover:text-orange-900 hover:underline min-h-[44px] px-2"
                  >
                    <span>{entry.relatedPath.label[lang]}</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};
