import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  List,
  Map as MapIcon,
  Search,
  RotateCcw,
  Clock,
  Heart,
  Building,
  ArrowRight,
  Filter,
  Download,
  Calendar,
} from "lucide-react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

import { problems } from "../data";
import type { ProblemCategory, BadgeLevel, Problem } from "../types";
import { StatusBadge } from "../components/shared/StatusBadge";
import { Breadcrumb } from "../components/shared/Breadcrumb";
import { EmptyState } from "../components/shared/EmptyState";
import { NextStepBanner } from "../components/shared/NextStepBanner";
import { useToast } from "../context/ToastContext";
import { PageHelpButton } from "../components/shared/PageHelpButton";

// Leaflet default marker icon fix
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
type SortOption = "mostEndorsed" | "oldest" | "newlyResolved";

export const ProblemsPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language as "gu" | "en";
  const { showToast } = useToast();

  // Remembered view mode preference
  const [view, setView] = useState<ViewMode>(() => {
    try {
      return (localStorage.getItem("vejagam_view_preference") as ViewMode) || "list";
    } catch {
      return "list";
    }
  });

  const [categoryFilter, setCategoryFilter] = useState<ProblemCategory | "all">("all");
  const [statusFilter, setStatusFilter] = useState<BadgeLevel | "all">("all");
  const [sortBy, setSortBy] = useState<SortOption>("mostEndorsed");
  const [searchQuery, setSearchQuery] = useState("");

  const handleViewChange = (newView: ViewMode) => {
    setView(newView);
    try {
      localStorage.setItem("vejagam_view_preference", newView);
    } catch {}
  };

  const getDaysOpen = (createdDate: string, resolvedDate?: string) => {
    const start = new Date(createdDate).getTime();
    const end = resolvedDate ? new Date(resolvedDate).getTime() : new Date("2026-11-17").getTime();
    return Math.max(1, Math.round((end - start) / (1000 * 60 * 60 * 24)));
  };

  const filtered = problems
    .filter((p) => {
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
    })
    .sort((a, b) => {
      if (sortBy === "mostEndorsed") {
        return b.meTooCount - a.meTooCount;
      }
      if (sortBy === "oldest") {
        return new Date(a.createdDate).getTime() - new Date(b.createdDate).getTime();
      }
      if (sortBy === "newlyResolved") {
        if (a.status === "resolved" && b.status !== "resolved") return -1;
        if (b.status === "resolved" && a.status !== "resolved") return 1;
        return new Date(b.createdDate).getTime() - new Date(a.createdDate).getTime();
      }
      return 0;
    });

  const clearAllFilters = () => {
    setCategoryFilter("all");
    setStatusFilter("all");
    setSearchQuery("");
    setSortBy("mostEndorsed");
  };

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
      "DaysOpen",
      "MeTooCount",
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
      getDaysOpen(p.createdDate, p.resolvedDate),
      p.meTooCount,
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

  const mapCenter: [number, number] = [22.27, 70.82];

  return (
    <div className="min-h-screen bg-[#fafaf8] pb-16">
      {/* ── Header ── */}
      <div className="bg-[#0a1528] text-white border-b border-white/10 py-10 px-4">
        <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-300 bg-white/10 px-3 py-1 rounded-full border border-white/10">
                  {lang === "gu" ? "પ્રજાહિત કેસ ડિરેક્ટરી" : "Public Grievance Directory"}
                </span>
                <PageHelpButton
                  title={lang === "gu" ? "સમસ્યા ડિરેક્ટરી વિશે" : "About Problem Directory"}
                  description={
                    lang === "gu"
                      ? "વેજાગામમાં નોંધાયેલ તમામ સમસ્યાઓ પુરાવા અને જીઓ-કોઓર્ડિનેટ્સ સાથે સાર્વજનિક રૂપે ઉપલબ્ધ છે."
                      : "All recorded village grievances with photos, GPS coordinates, responsible authorities, and progress logs."
                  }
                />
              </div>
              <h1 className="text-2xl sm:text-4xl font-black text-white">
                {t("problems.title")}
              </h1>
              <p className="text-slate-300 text-xs sm:text-sm mt-1 max-w-xl">
                {lang === "gu"
                  ? "પુરાવા આધારિત કેસ ફાઇલો, નિવારણ સમયરેખા અને જવાબદાર સરકારી વિભાગોની વિગત."
                  : "Evidence-based case files, resolution timelines, and accountable public authorities."}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Link to="/report" className="btn-primary text-xs font-bold py-2.5 px-5">
                {t("nav.reportProblem")}
              </Link>
              <button
                type="button"
                onClick={handleExportCsv}
                className="btn-secondary text-xs font-bold py-2.5 px-4 inline-flex items-center gap-1.5"
                title="Download CSV"
              >
                <Download size={14} />
                <span>CSV</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Breadcrumb */}
        <Breadcrumb items={[{ label: t("problems.title") }]} />

        {/* ── Search Bar & View Mode Toggle ── */}
        <div className="bento-card p-4 sm:p-5 mb-6">
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
            {/* Search Input with accessible label */}
            <div className="relative flex-1">
              <label htmlFor="problems-search" className="sr-only">
                {lang === "gu" ? "સમસ્યાઓ શોધો" : "Search problems"}
              </label>
              <Search
                size={18}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="problems-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  lang === "gu"
                    ? "સમસ્યાનું નામ, વિભાગ અથવા વિસ્તાર શોધો..."
                    : "Search by title, department, or keyword..."
                }
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-orange-600 bg-white"
              />
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2">
              <label htmlFor="problems-sort" className="text-xs font-bold text-slate-600 shrink-0">
                {lang === "gu" ? "ક્રમ:" : "Sort:"}
              </label>
              <select
                id="problems-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-orange-600"
              >
                <option value="mostEndorsed">
                  {lang === "gu" ? "સૌથી વધુ ટેકો (Most Backed)" : "Most Endorsed"}
                </option>
                <option value="oldest">
                  {lang === "gu" ? "જૂના કેસ પ્રથમ (Oldest First)" : "Oldest Cases First"}
                </option>
                <option value="newlyResolved">
                  {lang === "gu" ? "તાજેતરમાં ઉકેલાયેલ (Newly Resolved)" : "Newly Resolved"}
                </option>
              </select>

              {/* View Toggle (List vs Map) */}
              <div
                className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200 shrink-0"
                role="group"
                aria-label="View mode toggle"
              >
                <button
                  type="button"
                  onClick={() => handleViewChange("list")}
                  className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-bold transition inline-flex items-center gap-1.5 ${
                    view === "list"
                      ? "bg-white text-slate-900 shadow-xs border border-slate-200"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                  aria-pressed={view === "list"}
                >
                  <List size={15} />
                  <span>{lang === "gu" ? "યાદી" : "List"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleViewChange("map")}
                  className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-bold transition inline-flex items-center gap-1.5 ${
                    view === "map"
                      ? "bg-white text-slate-900 shadow-xs border border-slate-200"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                  aria-pressed={view === "map"}
                >
                  <MapIcon size={15} />
                  <span>{lang === "gu" ? "નકશો" : "Map"}</span>
                </button>
              </div>
            </div>
          </div>

          {/* ── Large Tappable Filter Chips (>=44px touch targets) ── */}
          <div className="mt-4 pt-4 border-t border-slate-100">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-2">
              {lang === "gu" ? "કેટેગરી ફિલ્ટર:" : "Filter by Category:"}
            </span>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setCategoryFilter("all")}
                className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-bold transition border ${
                  categoryFilter === "all"
                    ? "bg-orange-700 text-white border-orange-800 shadow-xs"
                    : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                }`}
              >
                {lang === "gu" ? "તમામ કેટેગરી" : "All Categories"} ({problems.length})
              </button>

              {allCategories.map((cat) => {
                const count = problems.filter((p) => p.category === cat).length;
                if (count === 0) return null;
                const active = categoryFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategoryFilter(cat)}
                    className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-bold transition border ${
                      active
                        ? "bg-orange-700 text-white border-orange-800 shadow-xs"
                        : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    {t(`report.categories.${cat}`)} ({count})
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── Content View ── */}
        {filtered.length === 0 ? (
          <EmptyState
            title={lang === "gu" ? "આ ફિલ્ટરમાં કોઈ સમસ્યા મળી નથી" : "No problems match your selection"}
            description={
              lang === "gu"
                ? "શોધ શબ્દ તપાસો અથવા તમામ ફિલ્ટર સાફ કરીને સંપૂર્ણ ડિરેક્ટરી જુઓ."
                : "Try adjusting your search terms or clear all filters to see all recorded village problems."
            }
            onAction={clearAllFilters}
          />
        ) : view === "map" ? (
          /* Map View */
          <div className="bento-card overflow-hidden border border-slate-200 p-2">
            <div className="h-[520px] lg:h-[620px] rounded-xl overflow-hidden relative z-0">
              <MapContainer
                center={mapCenter}
                zoom={14}
                scrollWheelZoom={false}
                className="h-full w-full"
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {filtered.map((p) => (
                  <Marker key={p.id} position={[p.location.lat, p.location.lng]}>
                    <Popup>
                      <div className="p-1 space-y-1.5 text-xs font-sans max-w-[220px]">
                        <StatusBadge status={p.status} size="sm" />
                        <h4 className="font-bold text-slate-900 leading-tight">
                          {p.title[lang]}
                        </h4>
                        <p className="text-slate-600 line-clamp-2">
                          {p.description[lang]}
                        </p>
                        <Link
                          to={`/problems/${p.id}`}
                          className="font-bold text-orange-700 block mt-1 hover:underline"
                        >
                          {lang === "gu" ? "કેસ ફાઇલ જુઓ →" : "View Case File →"}
                        </Link>
                      </div>
                    </Popup>
                  </Marker>
                ))}
              </MapContainer>
            </div>
          </div>
        ) : (
          /* List View */
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6">
            {filtered.map((problem) => {
              const daysOpen = getDaysOpen(problem.createdDate, problem.resolvedDate);
              return (
                <div
                  key={problem.id}
                  className="bento-card p-5 flex flex-col justify-between hover:border-orange-300 transition group bg-white"
                >
                  <div>
                    {/* Header: Status, Authority & Days Open */}
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <StatusBadge status={problem.status} size="sm" />
                      <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500 bg-slate-50 px-2.5 py-1 rounded-full border border-slate-200">
                        <Clock size={12} className="text-slate-500" />
                        <span>
                          {problem.status === "resolved"
                            ? lang === "gu"
                              ? `${daysOpen} દિવસમાં ઉકેલ`
                              : `Resolved in ${daysOpen}d`
                            : lang === "gu"
                            ? `${daysOpen} દિવસથી ચાલુ`
                            : `${daysOpen} days open`}
                        </span>
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-base font-extrabold text-slate-900 group-hover:text-orange-700 transition leading-snug mb-2">
                      <Link to={`/problems/${problem.id}`} className="hover:underline">
                        {problem.title[lang]}
                      </Link>
                    </h3>

                    {/* Description preview */}
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-4">
                      {problem.description[lang]}
                    </p>

                    {/* Metadata strip */}
                    <div className="p-3 bg-slate-50 rounded-xl text-xs space-y-1 font-medium border border-slate-100 mb-4">
                      <div className="flex items-center justify-between text-slate-700">
                        <span className="text-slate-500 flex items-center gap-1">
                          <Building size={13} />
                          {lang === "gu" ? "જવાબદાર વિભાગ:" : "Authority:"}
                        </span>
                        <span className="font-bold text-slate-900 truncate max-w-[180px]">
                          {problem.authority}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-slate-700">
                        <span className="text-slate-500">
                          {lang === "gu" ? "અસરગ્રસ્ત પરિવારો:" : "Affected:"}
                        </span>
                        <span className="font-bold text-slate-900">
                          {problem.affectedHouseholds} {lang === "gu" ? "ઘરો" : "families"}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Footer Action Strip */}
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-rose-700 bg-rose-50 px-3 py-1 rounded-full border border-rose-200">
                      <Heart size={13} className="fill-rose-500 text-rose-500" />
                      <span>{problem.meTooCount}</span>
                      <span className="hidden sm:inline">
                        {lang === "gu" ? "પરિવારોનો ટેકો" : "supporters"}
                      </span>
                    </div>

                    <Link
                      to={`/problems/${problem.id}`}
                      className="btn-secondary text-xs font-bold py-2 px-4 inline-flex items-center gap-1"
                    >
                      <span>{lang === "gu" ? "કેસ ફાઇલ" : "Inspect Case"}</span>
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* ── Relevant Next Step (Phase 4) ─────────────────────── */}
        <NextStepBanner
          title={
            lang === "gu"
              ? "તમારા મહોલ્લા કે વાડી વિસ્તારની સમસ્યા નથી મળી?"
              : "Don't see your neighborhood grievance listed?"
          }
          subtitle={
            lang === "gu"
              ? "માત્ર ૨ મિનિટમાં ફોટો અને વિગત સાથે નવી સમસ્યા નોંધાવો, અથવા અગાઉ ઉકેલાયેલા કેસો અને ઇમ્પેક્ટ લેજર જુઓ."
              : "File a verified grievance with photo evidence in 2 minutes, or inspect previously resolved village cases."
          }
          primaryAction={{
            label: lang === "gu" ? "નવી સમસ્યા નોંધાવો" : "Report a Grievance",
            to: "/report",
          }}
          secondaryAction={{
            label: lang === "gu" ? "ઉકેલાયેલા કેસો અને લેજર" : "See Resolved Cases & Ledger",
            to: "/impact",
          }}
        />
      </div>
    </div>
  );
};
