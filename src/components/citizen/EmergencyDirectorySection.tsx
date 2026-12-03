import React, { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  PhoneCall,
  ShieldCheck,
  Search,
  Copy,
  Check,
  Building2,
  Clock,
  Info,
} from "lucide-react";
import {
  emergencyCategories,
  emergencyContacts,
  type EmergencyCategory,
} from "../../data/emergencyContacts";
import { useToast } from "../../context/ToastContext";

export const EmergencyDirectorySection: React.FC = () => {
  const { i18n } = useTranslation();
  const lang = i18n.language === "gu" ? "gu" : "en";
  const { showToast } = useToast();

  const [selectedCategory, setSelectedCategory] = useState<
    EmergencyCategory | "all"
  >("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredContacts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return emergencyContacts.filter((contact) => {
      const catMatch =
        selectedCategory === "all" || contact.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        contact.number.toLowerCase().includes(q) ||
        contact.name.gu.toLowerCase().includes(q) ||
        contact.name.en.toLowerCase().includes(q) ||
        contact.agency.gu.toLowerCase().includes(q) ||
        contact.agency.en.toLowerCase().includes(q) ||
        contact.description.gu.toLowerCase().includes(q) ||
        contact.description.en.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  const handleCopy = async (id: string, num: string) => {
    try {
      await navigator.clipboard.writeText(num);
      setCopiedId(id);
      showToast(
        lang === "gu"
          ? `નંબર ${num} કૉપિ થયો`
          : `Copied helpline number ${num}`,
        "success"
      );
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
    } catch {
      showToast(
        lang === "gu"
          ? `કૃપા કરીને નંબર ડાયલ કરો: ${num}`
          : `Please dial manually: ${num}`,
        "info"
      );
    }
  };

  return (
    <section
      id="emergency"
      aria-labelledby="emergency-directory-title"
      className="bento-card p-6 sm:p-8 bg-white border border-slate-200 space-y-6"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-rose-800 bg-rose-50 px-3 py-1 rounded-full border border-rose-200 mb-2">
            <ShieldCheck size={13} aria-hidden="true" />
            {lang === "gu"
              ? "ચકાસાયેલ કટોકટી સંપર્ક ડિરેક્ટરી"
              : "Verified Emergency Contact Directory"}
          </span>
          <h2
            id="emergency-directory-title"
            className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight"
          >
            {lang === "gu"
              ? "અધિકૃત ૨૪x૭ હેલ્પલાઇન અને ગામ સંપર્ક ડેસ્ક"
              : "Verified 24x7 Helplines & Village Contact Desk"}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl">
            {lang === "gu"
              ? "તાત્કાલિક તબીબી, પોલીસ, ફાયર, પશુ ચિકિત્સા, વીજળી અને મહિલા સુરક્ષા માટે ચકાસાયેલા સરકારી ટોલ-ફ્રી નંબરો."
              : "Statutory national and Gujarat state toll-free numbers for medical, police, fire, livestock, PGVCL power, and citizen support."}
          </p>
        </div>

        <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-900 bg-emerald-50 border border-emerald-200 px-3.5 py-2 rounded-xl self-start lg:self-auto">
          <ShieldCheck size={16} className="text-emerald-700 shrink-0" aria-hidden="true" />
          <span>
            {lang === "gu"
              ? `${emergencyContacts.length} ચકાસાયેલા અધિકૃત નંબરો`
              : `${emergencyContacts.length} Verified Official Numbers`}
          </span>
        </div>
      </div>

      {/* Local Panchayat Office Desk Strip (no unverified personal numbers fabricated) */}
      <div className="rounded-2xl bg-[#0b2545] text-white p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-amber-300 text-xs font-extrabold uppercase tracking-wider">
            <Building2 size={15} aria-hidden="true" />
            <span>
              {lang === "gu"
                ? "વેજાગામ ગ્રામ પંચાયત કચેરી ડેસ્ક"
                : "Vejagam Gram Panchayat Office Desk"}
            </span>
          </div>
          <p className="text-sm font-bold text-white">
            {lang === "gu"
              ? "વેજાગામ ગ્રામ પંચાયત ભવન, રાજકોટ તાલુકો, ગુજરાત • panchayat@vejagam.org"
              : "Vejagam Gram Panchayat Bhavan, Rajkot Taluka, Gujarat • panchayat@vejagam.org"}
          </p>
          <p className="text-xs text-slate-300 flex items-center gap-1.5">
            <Clock size={13} className="text-amber-300 shrink-0" aria-hidden="true" />
            <span>
              {lang === "gu"
                ? "તલાટી-કમ-મંત્રી કચેરી: સોમ–શનિ, સવારે ૧૦:૦૦ – સાંજે ૫:૦૦"
                : "Talati-cum-Mantri Office: Mon–Sat, 10:00 AM – 5:00 PM"}
            </span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <a
            href="tel:18002334567"
            className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs inline-flex items-center gap-2 min-h-[44px] transition"
          >
            <PhoneCall size={15} aria-hidden="true" />
            <span>1800 233 4567</span>
          </a>
        </div>
      </div>

      {/* Verification Note */}
      <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950">
        <Info size={16} className="text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
        <p className="leading-relaxed">
          {lang === "gu"
            ? "પારદર્શિતા નોંધ: નીચેના તમામ ટોલ-ફ્રી હેલ્પલાઇન નંબરો અધિકૃત રાષ્ટ્રીય અને ગુજરાત સરકારના શોર્ટકોડ છે. સ્થાનિક આરોગ્ય સબ-સેન્ટર કે ફિલ્ડ સ્ટાફના વ્યક્તિગત નંબરો ગ્રામસભાની સત્તાવાર મંજૂરી પછી જ પ્રકાશિત કરવામાં આવશે."
            : "Verification Note: All toll-free helplines below are verified statutory national and Gujarat state shortcodes. Direct local field officer mobile numbers are withheld until formal Gram Sabha verification and consent."}
        </p>
      </div>

      {/* Search & Filter */}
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
                ? "હેલ્પલાઇન નંબર અથવા સેવા શોધો"
                : "Search emergency contact or number"
            }
            placeholder={
              lang === "gu"
                ? "નંબર અથવા સેવા શોધો (દા.ત. 108, એમ્બ્યુલન્સ, PGVCL, પશુ, મહિલા)..."
                : "Search by number or service (e.g. 108, ambulance, PGVCL, cattle, women)..."
            }
            className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm border border-slate-300 rounded-xl bg-slate-50 focus:bg-white focus:ring-2 focus:ring-orange-600 focus:outline-none"
          />
        </div>

        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label={lang === "gu" ? "કટોકટી વિભાગો" : "Emergency Categories"}
        >
          {emergencyCategories.map((cat) => {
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

      {/* Contacts Grid */}
      {filteredContacts.length === 0 ? (
        <div className="p-8 text-center rounded-2xl bg-slate-50 border border-dashed border-slate-300">
          <p className="text-sm font-bold text-slate-700">
            {lang === "gu"
              ? "તમારી શોધ મુજબ કોઈ હેલ્પલાઇન મળી નથી."
              : "No helplines matched your search."}
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("all");
            }}
            className="btn-secondary text-xs mt-3"
          >
            {lang === "gu" ? "બધા નંબરો બતાવો" : "Show All Helplines"}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredContacts.map((item) => {
            const isCopied = copiedId === item.id;
            return (
              <article
                key={item.id}
                className="rounded-2xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:border-orange-300 transition p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-2xl font-black font-mono text-[#0b2545] tracking-tight">
                      {item.number}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider text-emerald-900 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full shrink-0">
                      <ShieldCheck size={11} aria-hidden="true" />
                      {item.availability[lang]}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-sm sm:text-base font-extrabold text-slate-900 leading-snug">
                      {item.name[lang]}
                    </h3>
                    <p className="text-[11px] font-semibold text-orange-800 mt-0.5">
                      {item.agency[lang]}
                    </p>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.description[lang]}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-200/80 space-y-2.5">
                  <div className="text-[10px] font-medium text-slate-500">
                    {item.verificationSource[lang]}
                  </div>

                  <div className="flex items-center gap-2">
                    <a
                      href={item.dialHref}
                      className="btn-primary flex-1 text-xs font-bold py-2 px-3 inline-flex items-center justify-center gap-1.5"
                      aria-label={
                        lang === "gu"
                          ? `${item.name.gu} ને કૉલ કરો (${item.number})`
                          : `Call ${item.name.en} at ${item.number}`
                      }
                    >
                      <PhoneCall size={14} aria-hidden="true" />
                      <span>
                        {lang === "gu" ? "કૉલ કરો" : "Call Now"} ({item.number})
                      </span>
                    </a>

                    <button
                      type="button"
                      onClick={() => handleCopy(item.id, item.number)}
                      className="btn-secondary text-xs font-bold px-3 py-2 shrink-0"
                      aria-label={
                        lang === "gu"
                          ? `${item.number} કૉપિ કરો`
                          : `Copy ${item.number}`
                      }
                    >
                      {isCopied ? (
                        <Check size={14} className="text-emerald-700" aria-hidden="true" />
                      ) : (
                        <Copy size={14} aria-hidden="true" />
                      )}
                      <span>{isCopied ? (lang === "gu" ? "કૉપિ" : "Copied") : lang === "gu" ? "કૉપિ" : "Copy"}</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
