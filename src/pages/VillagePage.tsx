import React from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import {
  MapPin,
  Ruler,
  Home,
  Users,
  Languages,
  Wheat,
  Milk,
  Landmark,
  History,
  Theater,
  CheckCircle2,
  XCircle,
  Building2,
  ArrowRight,
} from "lucide-react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";
import "leaflet/dist/leaflet.css";

import { villageStats, infrastructureSnapshot } from "../data";
import { StatCard } from "../components/shared/StatCard";
import { Breadcrumb } from "../components/shared/Breadcrumb";
import { TextToSpeechButton } from "../components/shared/TextToSpeechButton";
import { NextStepBanner } from "../components/shared/NextStepBanner";

// Leaflet default marker icon fix
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

const VILLAGE_LAT = 22.27;
const VILLAGE_LNG = 70.82;

export const VillagePage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language as "gu" | "en";

  return (
    <div className="min-h-screen bg-[#fafaf8] pb-16">
      {/* ── Header ── */}
      <header className="bg-[#0a1528] text-white py-12 px-4 text-center border-b border-white/10">
        <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[{ label: t("nav.village") }]}
            className="!text-slate-300 justify-center mb-2"
          />
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
            {t("village.title")}
          </h1>
          <p className="text-slate-300 text-xs sm:text-base max-w-xl mx-auto mt-2 font-normal leading-relaxed">
            {lang === "gu"
              ? "રાજકોટ તાલુકાનું એક પ્રગતિશીલ ગામ • ઇતિહાસ, સંસ્કૃતિ, લોકો અને વિકાસ પડકારો"
              : "A forward-looking rural community in Rajkot Taluka • Heritage, living, and future"}
          </p>
        </div>
      </header>

      <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        {/* ── 1. Demographics & Geography Baseline ── */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              {t("village.atGlance")}
            </h2>
            <span className="text-[11px] font-bold text-slate-500 bg-slate-100 px-3 py-1 rounded-full border border-slate-200">
              {villageStats.asOfDate}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            <StatCard
              label={t("village.location")}
              value={lang === "gu" ? "રાજકોટ તાલુકો" : "Rajkot Taluka"}
              icon={<MapPin size={24} />}
              source={
                lang === "gu"
                  ? "વસ્તી ગણતરી ૨૦૧૧ / મહેસૂલ વિભાગ (બેઝલાઇન)"
                  : "Census 2011 / Revenue Dept (Baseline)"
              }
            />
            <StatCard
              label={t("home.distanceRajkot")}
              value={villageStats.distanceRajkot}
              icon={<Ruler size={24} />}
              source={
                lang === "gu"
                  ? "અટલ સરોવર / ૨જો રિંગ રોડ (અંદાજિત)"
                  : "Atal Sarovar / 2nd Ring Road (Est.)"
              }
            />
            <StatCard
              label={t("home.area")}
              value={villageStats.area}
              icon={<Landmark size={24} />}
              source={
                lang === "gu"
                  ? "ગામ સીમાંકન અંદાજ (અંદાજિત)"
                  : "Village Cadastral Estimate (Est.)"
              }
            />
            <StatCard
              label={t("home.households")}
              value={`~${villageStats.households}`}
              icon={<Home size={24} />}
              source={
                lang === "gu"
                  ? "બેઝલાઇન સર્વે અંદાજ ૨૦૨૬ (બિન-લાઈવ)"
                  : "2026 Baseline Survey Estimate (Static)"
              }
            />
            <StatCard
              label={t("home.population")}
              value={`~${villageStats.population}`}
              icon={<Users size={24} />}
              source={
                lang === "gu"
                  ? "અંદાજિત વસ્તી બેઝલાઇન (બિન-લાઈવ)"
                  : "Estimated Population Baseline (Static)"
              }
            />
            <StatCard
              label={t("village.language")}
              value={lang === "gu" ? "ગુજરાતી" : "Gujarati"}
              icon={<Languages size={24} />}
              source={lang === "gu" ? "મુખ્ય સ્થાનિક ભાષા" : "Primary Local Language"}
            />
          </div>

          {/* Livelihoods */}
          <div className="mt-5 bento-card p-5 border border-slate-200 bg-white">
            <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider mb-3">
              {t("village.mainLivelihoods")}
            </h3>
            <div className="flex flex-wrap gap-2.5">
              <span className="inline-flex items-center gap-2 bg-orange-50 text-orange-950 border border-orange-200 px-3.5 py-1.5 rounded-xl text-xs font-bold">
                <Wheat size={16} className="text-orange-700" /> {t("village.farming")}
              </span>
              <span className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-950 border border-emerald-200 px-3.5 py-1.5 rounded-xl text-xs font-bold">
                <Milk size={16} className="text-emerald-700" /> {t("village.dairyFarming")}
              </span>
              <span className="inline-flex items-center gap-2 bg-sky-50 text-sky-950 border border-sky-200 px-3.5 py-1.5 rounded-xl text-xs font-bold">
                <Building2 size={16} className="text-sky-700" /> {t("village.animalHusbandry")}
              </span>
            </div>
          </div>
        </section>

        {/* ── 2. Location & Map ── */}
        <section className="bento-card p-6 border border-slate-200 bg-white">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
              <MapPin size={22} className="text-orange-700" /> {t("village.location")}
            </h2>
            <span className="text-xs font-mono font-bold text-slate-600 bg-slate-100 px-3 py-1 rounded-full">
              22.2700° N, 70.8200° E
            </span>
          </div>

          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-4">
            {t("village.locationDesc")}
          </p>

          <div className="rounded-2xl overflow-hidden border border-slate-200 h-64 sm:h-80 relative z-0">
            <MapContainer
              center={[VILLAGE_LAT, VILLAGE_LNG]}
              zoom={14}
              scrollWheelZoom={false}
              className="h-full w-full"
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <Marker position={[VILLAGE_LAT, VILLAGE_LNG]}>
                <Popup>
                  <div className="text-xs p-1">
                    <strong>વેજાગામ (Vejagam)</strong>
                    <br />
                    રાજકોટ તાલુકો, ગુજરાત
                  </div>
                </Popup>
              </Marker>
            </MapContainer>
          </div>
        </section>

        {/* ── 3. Origin History & Living Culture ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <section className="bento-card p-6 border border-slate-200 bg-white flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
                  <History size={20} className="text-orange-700" /> {t("village.history")}
                </h2>
                <TextToSpeechButton text={t("village.historyDesc")} lang={lang} size="sm" />
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {t("village.historyDesc")}
              </p>
            </div>
            <div className="pt-4 mt-4 border-t border-slate-100 text-[11px] text-slate-600 font-medium">
              {lang === "gu"
                ? "સ્ત્રોત: ગામના વડીલોની મૌખિક વિગતો અને બેઝલાઇન નોંધ (નમૂનારૂપ)"
                : "Source: Village elder oral accounts & baseline notes (illustrative)"}
            </div>
          </section>

          <section className="bento-card p-6 border border-slate-200 bg-white flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
                  <Theater size={20} className="text-orange-700" /> {t("village.peopleCulture")}
                </h2>
                <TextToSpeechButton text={t("village.peopleCultureDesc")} lang={lang} size="sm" />
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {t("village.peopleCultureDesc")}
              </p>
            </div>
            <div className="pt-4 mt-4 border-t border-slate-100 text-[11px] text-slate-600 font-medium">
              {lang === "gu"
                ? "સ્ત્રોત: ગ્રામીણ સામુદાયિક સર્વે નોંધ (નવેમ્બર ૨૦૨૬ બેઝલાઇન)"
                : "Source: Community survey baseline notes (Nov 2026 sample)"}
            </div>
          </section>
        </div>

        {/* ── 4. Infrastructure Snapshot (Has vs Lacks) ── */}
        <section id="infrastructure">
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 mb-4 flex items-center gap-2">
            <Building2 size={22} className="text-orange-700" /> {t("village.infrastructure")}
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {/* What Village Has */}
            <div className="bento-card p-5 border border-slate-200 bg-white">
              <h3 className="text-sm font-extrabold text-emerald-900 uppercase tracking-wider mb-3 flex items-center gap-2">
                <CheckCircle2 size={18} className="text-emerald-700" />
                {t("village.has")}
              </h3>
              <ul className="space-y-2.5">
                {infrastructureSnapshot.has.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-slate-700 p-2 rounded-lg bg-emerald-50/50 border border-emerald-100">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 shrink-0 mt-1.5" />
                    <span className="font-medium">{item[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* What Village Lacks (With Direct Case Links) */}
            <div className="bento-card p-5 border border-slate-200 bg-white">
              <h3 className="text-sm font-extrabold text-rose-900 uppercase tracking-wider mb-3 flex items-center gap-2">
                <XCircle size={18} className="text-rose-600" />
                {t("village.lacks")}
              </h3>
              <ul className="space-y-2.5">
                {infrastructureSnapshot.lacks.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-slate-700 p-2 rounded-lg bg-rose-50/50 border border-rose-100">
                    <span className="h-1.5 w-1.5 rounded-full bg-rose-600 shrink-0 mt-1.5" />
                    {(item as any).problemId ? (
                      <Link
                        to={`/problems/${(item as any).problemId}`}
                        className="font-bold text-orange-800 hover:text-orange-950 hover:underline flex items-center justify-between w-full"
                      >
                        <span>{item[lang]}</span>
                        <ArrowRight size={12} />
                      </Link>
                    ) : (
                      <span className="font-medium">{item[lang]}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ── 5. Local Governance ── */}
        <section className="bento-card p-6 border border-slate-200 bg-white">
          <h2 className="text-xl font-black text-slate-900 mb-3 flex items-center gap-2">
            <Landmark size={22} className="text-orange-700" /> {t("village.governance")}
          </h2>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-4">
            {t("village.governanceDesc")}
          </p>
          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-700 flex flex-col sm:flex-row justify-between gap-2">
            <span>
              <strong>{lang === "gu" ? "પંચાયત કચેરી:" : "Panchayat Office:"}</strong>{" "}
              {lang === "gu" ? "ગ્રામ પંચાયત ભવન, વેજાગામ" : "Gram Panchayat Bhavan, Vejagam"}
            </span>
            <span>
              <strong>{lang === "gu" ? "સભા સમય:" : "Meeting Schedule:"}</strong>{" "}
              {lang === "gu" ? "દર મહિનાનો પ્રથમ સોમવાર" : "First Monday of every month"}
            </span>
          </div>
        </section>

        {/* ── Relevant Next Step (Phase 4) ─────────────────────── */}
        <NextStepBanner
          title={
            lang === "gu"
              ? "વેજાગામના વિકાસ અને સુખાકારીમાં યોગદાન આપવા માંગો છો?"
              : "Ready to contribute to Vejagam's development?"
          }
          subtitle={
            lang === "gu"
              ? "શિક્ષણ, આરોગ્ય અને ઈન્ફ્રાસ્ટ્રક્ચરમાં ભાગીદારી માટે પ્રોજેક્ટ્સ જુઓ અથવા ગામના વડીલોની વાતો સાંભળો."
              : "Support capital education & water initiatives, or listen to oral history from village elders."
          }
          primaryAction={{
            label: lang === "gu" ? "મદદ અને પ્રોજેક્ટ્સ" : "Explore Ways to Help",
            to: "/help",
          }}
          secondaryAction={{
            label: lang === "gu" ? "ગામના લોકો અને વાર્તાઓ" : "People & Oral Stories",
            to: "/stories",
          }}
        />
      </div>
    </div>
  );
};
