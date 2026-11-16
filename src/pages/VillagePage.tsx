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
  MilkOff,
  PawPrint,
  Landmark,
  History,
  Theater,
  CheckCircle2,
  XCircle,
  Building2,
} from "lucide-react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";
import "leaflet/dist/leaflet.css";

import { villageStats, infrastructureSnapshot } from "../data";
import { StatCard } from "../components/shared/StatCard";

// Fix default marker icon for Leaflet + bundlers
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
    <div className="min-h-screen bg-slate-50 pb-16">
      {/* ── Header ────────────────────────────────────────────── */}
      <header className="bg-[#070f1e] text-white py-16 px-4 text-center border-b border-white/5">
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-400 bg-white/10 px-3.5 py-1.5 rounded-full inline-block mb-3.5 border border-white/10">
          {lang === "gu" ? "ગામ પરિચય અને ભૌગોલિક રૂપરેખા" : "Village Demographics & Geography"}
        </span>
        <h1 className="text-3xl md:text-5xl font-black tracking-tight">{t("village.title")}</h1>
        <p className="text-slate-300 text-sm max-w-xl mx-auto mt-2 font-normal">
          {lang === "gu"
            ? "રાજકોટ તાલુકાનું એક પ્રગતિશીલ ગામ • ઇતિહાસ, સંસ્કૃતિ અને આધુનિક પડકારો"
            : "A forward-looking rural community in Rajkot Taluka • Heritage, living, and future"}
        </p>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8 space-y-12">
        {/* ── 1. At a Glance ─────────────────────────────────── */}
        <section>
          <h2 className="text-2xl font-bold text-primary-800 mb-6">
            {t("village.atGlance")}
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <StatCard
              label={t("village.location")}
              value="Rajkot Taluka"
              icon={<MapPin size={28} />}
            />
            <StatCard
              label={t("home.distanceRajkot")}
              value={villageStats.distanceRajkot}
              icon={<Ruler size={28} />}
            />
            <StatCard
              label={t("home.area")}
              value={villageStats.area}
              icon={<Landmark size={28} />}
            />
            <StatCard
              label={t("home.households")}
              value={villageStats.households}
              icon={<Home size={28} />}
            />
            <StatCard
              label={t("home.population")}
              value={villageStats.population}
              icon={<Users size={28} />}
            />
            <StatCard
              label={t("village.language")}
              value={lang === "gu" ? "ગુજરાતી" : "Gujarati"}
              icon={<Languages size={28} />}
            />
          </div>

          {/* Livelihoods sub-section */}
          <div className="mt-6 bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <h3 className="text-lg font-semibold text-earth-700 mb-3">
              {t("village.mainLivelihoods")}
            </h3>
            <div className="flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-1.5 bg-primary-50 text-primary-800 px-3 py-1.5 rounded-full text-sm font-medium">
                <Wheat size={16} /> {t("village.farming")}
              </span>
              <span className="inline-flex items-center gap-1.5 bg-primary-50 text-primary-800 px-3 py-1.5 rounded-full text-sm font-medium">
                <MilkOff size={16} /> {t("village.dairyFarming")}
              </span>
              <span className="inline-flex items-center gap-1.5 bg-primary-50 text-primary-800 px-3 py-1.5 rounded-full text-sm font-medium">
                <PawPrint size={16} /> {t("village.animalHusbandry")}
              </span>
            </div>
          </div>
        </section>

        {/* ── 2. Location & Map ──────────────────────────────── */}
        <section>
          <h2 className="text-2xl font-bold text-primary-800 mb-4 flex items-center gap-2">
            <MapPin size={24} /> {t("village.location")}
          </h2>

          <p className="text-gray-700 leading-relaxed mb-6">
            {t("village.locationDesc")}
          </p>

          <div className="rounded-xl overflow-hidden shadow-md border border-gray-200 h-64 md:h-80">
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
                  <strong>Vejagam</strong>
                  <br />
                  Rajkot Taluka, Gujarat
                </Popup>
              </Marker>
            </MapContainer>
          </div>
        </section>

        {/* ── 3. History ─────────────────────────────────────── */}
        <section className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-2xl font-bold text-primary-800 mb-4 flex items-center gap-2">
            <History size={24} /> {t("village.history")}
          </h2>
          <p className="text-gray-700 leading-relaxed">
            {t("village.historyDesc")}
          </p>
        </section>

        {/* ── 4. People & Culture ─────────────────────────────── */}
        <section className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-2xl font-bold text-primary-800 mb-4 flex items-center gap-2">
            <Theater size={24} /> {t("village.peopleCulture")}
          </h2>
          <p className="text-gray-700 leading-relaxed">
            {t("village.peopleCultureDesc")}
          </p>
        </section>

        {/* ── 5. Infrastructure Snapshot ──────────────────────── */}
        <section>
          <h2 className="text-2xl font-bold text-primary-800 mb-6 flex items-center gap-2">
            <Building2 size={24} /> {t("village.infrastructure")}
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Has */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
              <h3 className="text-lg font-semibold text-primary-700 mb-3 flex items-center gap-2">
                <CheckCircle2 size={20} className="text-green-600" />
                {t("village.has")}
              </h3>
              <ul className="space-y-2">
                {infrastructureSnapshot.has.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-center gap-2 text-gray-700"
                  >
                    <span className="h-2 w-2 rounded-full bg-green-500 shrink-0" />
                    {item[lang]}
                  </li>
                ))}
              </ul>
            </div>

            {/* Lacks */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
              <h3 className="text-lg font-semibold text-red-700 mb-3 flex items-center gap-2">
                <XCircle size={20} className="text-red-500" />
                {t("village.lacks")}
              </h3>
              <ul className="space-y-2">
                {infrastructureSnapshot.lacks.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-center gap-2 text-gray-700"
                  >
                    <span className="h-2 w-2 rounded-full bg-red-500 shrink-0" />
                    {(item as any).problemId ? (
                      <Link
                        to={`/problems/${(item as any).problemId}`}
                        className="text-primary-700 underline hover:text-primary-900 transition-colors"
                      >
                        {item[lang]}
                      </Link>
                    ) : (
                      item[lang]
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ── 6. Governance ──────────────────────────────────── */}
        <section className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-4">
          <h2 className="text-2xl font-bold text-primary-800 mb-4 flex items-center gap-2">
            <Landmark size={24} /> {t("village.governance")}
          </h2>
          <p className="text-gray-700 leading-relaxed">
            {t("village.governanceDesc")}
          </p>
        </section>
      </main>
    </div>
  );
};
