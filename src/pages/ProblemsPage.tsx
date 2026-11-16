import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  Filter,
  List,
  Map,
  Users,
  ThumbsUp,
  ChevronRight,
  FileSpreadsheet,
  TrendingUp,
  Calendar,
  MapPin,
  Download,
  AlertCircle,
  Search,
} from "lucide-react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

import { problems } from "../data";
import type { ProblemCategory, BadgeLevel } from "../types";
import { StatusBadge } from "../components/shared/StatusBadge";
import { useToast } from "../context/ToastContext";

// Fix leaflet default marker icon
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

const allCategories: ProblemCategory[] = [
  "water",
  "sanitation",
  "roads",
  "health",
  "education",
  "transport",
  "infrastructure",
  "connectivity",
  "other",
];

const allStatuses: BadgeLevel[] = [
  "reported",
  "verified",
  "endorsed",
  "filed",
  "funded",
  "resolved",
];

type ViewMode = "list" | "map";

export const ProblemsPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language as "gu" | "en";
  const { showToast } = useToast();

  const [view, setView] = useState<ViewMode>("list");
  const [categoryFilter, setCategoryFilter] = useState<ProblemCategory | "all">("all");
  const [statusFilter, setStatusFilter] = useState<BadgeLevel | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = problems.filter((p) => {
    if (categoryFilter !== "all" && p.category !== categoryFilter) return false;
    if (statusFilter !== "all" && p.status !== statusFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = p.title[lang].toLowerCase().includes(q);
      const matchDesc = p.description[lang].toLowerCase().includes(q);
      const matchAuth = p.authority.toLowerCase().includes(q);
      if (!matchTitle && !matchDesc && !matchAuth) return false;
    }
    return true;
  });

  const mapCenter: [number, number] = [22.27, 70.82];

  // Dynamic CSV Download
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

    const rows = filtered.map((p) => [
      p.id,
      `"${p.title.gu.replace(/"/g, '""')}"`,
      `"${p.title.en.replace(/"/g, '""')}"`,
      p.category,
      p.type,
      p.status,
      p.affectedHouseholds,
      p.affectedPeople,
      `"${p.authority.replace(/"/g, '""')}"`,
      p.location.lat,
      p.location.lng,
      p.meTooCount,
      `"${p.costEstimate || ""}"`,
      p.createdDate,
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8,\uFEFF" +
      [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `vejagam_problems_${new Date().toISOString().split("T")[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast(
      lang === "gu"
        ? `CSV ફાઇલ ડાઉનલોડ થઈ ગઈ છે (${filtered.length} કેસ)`
        : `Exported ${filtered.length} problem records as CSV!`,
      "success"
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-16">
      {/* ── Header ── */}
      <div className="bg-[#070f1e] text-white border-b border-white/5 py-14">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <span className="text-[11px] uppercase tracking-wider font-extrabold text-amber-400 bg-white/10 px-3.5 py-1.5 rounded-full mb-3.5 inline-block border border-white/10">
            {lang === "gu" ? "નાગરિક ફરિયાદ અને નિવારણ પોર્ટલ" : "Public Grievances & Verification Directory"}
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            {t("problems.title")}
          </h1>
          <p className="text-slate-300 text-sm max-w-2xl mx-auto mt-2 font-normal">
            {lang === "gu"
              ? "પુરાવા આધારિત કેસ ફાઇલો, ગ્રામ પંચાયત ઠરાવો અને સરકારી નિવારણની સ્થિતિ"
              : "Evidence-backed problem filings, verification trails, and public resolution timelines"}
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 mt-8 space-y-6">
        {/* ── Controls: Search, View Mode, CSV Export ── */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-gray-200 shadow-2xs">
          {/* Search bar */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder={lang === "gu" ? "સમસ્યા કે સત્તામંડળ શોધો..." : "Search problem or authority..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs pl-9 pr-3 py-2 rounded-xl border border-gray-200 focus:border-ux4g-navy-900 font-medium"
            />
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
            {/* View Mode Toggle */}
            <div className="flex items-center bg-gray-100 p-1 rounded-xl border border-gray-200">
              <button
                onClick={() => setView("list")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                  view === "list"
                    ? "bg-white text-ux4g-navy-950 shadow-xs"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                <List size={14} />
                <span>{lang === "gu" ? "યાદી" : "List"}</span>
              </button>
              <button
                onClick={() => setView("map")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                  view === "map"
                    ? "bg-white text-ux4g-navy-950 shadow-xs"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                <Map size={14} />
                <span>{lang === "gu" ? "નકશો" : "Map"}</span>
              </button>
            </div>

            {/* CSV Export */}
            <button
              onClick={handleExportCsv}
              className="ux4g-btn bg-slate-100 hover:bg-slate-200 text-gray-800 text-xs px-3.5 py-2 border border-gray-200 flex items-center gap-1.5 font-semibold"
            >
              <Download size={14} />
              <span>{lang === "gu" ? "CSV ડાઉનલોડ" : "Export CSV"}</span>
            </button>
          </div>
        </div>

        {/* ── Category Filter Pills ── */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-gray-500">
            <span>{lang === "gu" ? "કેટેગરી મુજબ ફિલ્ટર:" : "Filter by Category:"}</span>
            <span>{filtered.length} {lang === "gu" ? "પરિણામો" : "problems"}</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button
              onClick={() => setCategoryFilter("all")}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                categoryFilter === "all"
                  ? "bg-ux4g-navy-900 text-white shadow-xs"
                  : "bg-white hover:bg-gray-100 text-gray-700 border border-gray-200"
              }`}
            >
              {lang === "gu" ? "બધી કેટેગરી" : "All Categories"}
            </button>
            {allCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                  categoryFilter === cat
                    ? "bg-ux4g-navy-900 text-white shadow-xs font-bold"
                    : "bg-white hover:bg-gray-100 text-gray-700 border border-gray-200"
                }`}
              >
                {t(`report.categories.${cat}`)}
              </button>
            ))}
          </div>
        </div>

        {/* ── Status Filter Pills ── */}
        <div className="flex flex-wrap gap-1.5 items-center">
          <span className="text-xs font-semibold text-gray-500 mr-2">
            {lang === "gu" ? "સ્થિતિ:" : "Status:"}
          </span>
          <button
            onClick={() => setStatusFilter("all")}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition ${
              statusFilter === "all"
                ? "bg-slate-800 text-white font-bold"
                : "bg-white hover:bg-gray-100 text-gray-600 border border-gray-200"
            }`}
          >
            All
          </button>
          {allStatuses.map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition ${
                statusFilter === st
                  ? "bg-slate-800 text-white font-bold"
                : "bg-white hover:bg-gray-100 text-gray-600 border border-gray-200"
              }`}
            >
              {t(`problems.${st}`)}
            </button>
          ))}
        </div>

        {/* ── Content: List or Map View ── */}
        {view === "list" ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {filtered.map((problem) => (
              <Link
                key={problem.id}
                to={`/problems/${problem.id}`}
                className="bento-card p-6 flex flex-col justify-between group hover:border-blue-300"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <span className="font-mono text-[11px] font-black text-blue-900 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                      #{problem.id.toUpperCase()}
                    </span>
                    <StatusBadge status={problem.status} size="sm" />
                  </div>

                  <h3 className="font-black text-base sm:text-lg text-slate-900 group-hover:text-blue-900 transition leading-snug mb-2">
                    {problem.title[lang]}
                  </h3>

                  <p className="text-slate-600 text-xs sm:text-sm line-clamp-2 leading-relaxed mb-4 font-normal">
                    {problem.description[lang]}
                  </p>
                </div>

                <div className="pt-3.5 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-semibold">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1 font-bold text-slate-800">
                      <Users size={14} className="text-blue-900" />
                      {problem.affectedPeople}
                    </span>
                    <span className="flex items-center gap-1 font-bold text-amber-600">
                      <ThumbsUp size={14} />
                      {problem.meTooCount}
                    </span>
                  </div>

                  <span className="text-blue-900 font-black group-hover:translate-x-1 transition-transform inline-flex items-center gap-0.5">
                    <span>{lang === "gu" ? "કેસ ફાઇલ જુઓ" : "Inspect Case"}</span>
                    <ChevronRight size={15} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          /* Map View */
          <div className="bento-card p-4">
            <div className="h-[550px] w-full rounded-2xl overflow-hidden border border-slate-200">
              <MapContainer
                center={mapCenter}
                zoom={15}
                scrollWheelZoom={false}
                className="h-full w-full"
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {filtered.map((problem) => (
                  <Marker
                    key={problem.id}
                    position={[problem.location.lat, problem.location.lng]}
                  >
                    <Popup>
                      <div className="p-1 max-w-xs font-sans">
                        <StatusBadge status={problem.status} size="sm" />
                        <h4 className="font-bold text-sm text-gray-900 mt-2">
                          {problem.title[lang]}
                        </h4>
                        <p className="text-xs text-gray-600 mt-1 line-clamp-2">
                          {problem.description[lang]}
                        </p>
                        <Link
                          to={`/problems/${problem.id}`}
                          className="mt-2 block text-xs font-bold text-ux4g-navy-900 hover:underline"
                        >
                          {lang === "gu" ? "વિગતવાર કેસ જુઓ →" : "View Case Details →"}
                        </Link>
                      </div>
                    </Popup>
                  </Marker>
                ))}
              </MapContainer>
            </div>
          </div>
        )}

        {filtered.length === 0 && (
          <div className="ux4g-card p-12 text-center">
            <AlertCircle className="w-10 h-10 text-gray-400 mx-auto mb-3" />
            <h3 className="font-bold text-gray-800 text-base mb-1">
              {lang === "gu" ? "કોઈ સમસ્યા મળી નથી" : "No problems found"}
            </h3>
            <p className="text-xs text-gray-500">
              Try adjusting your category or status filters to broaden your search.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
