import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Filter, List, Map, Users, ThumbsUp, ChevronRight } from "lucide-react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

import { problems } from "../data";
import type { ProblemCategory, BadgeLevel } from "../types";
import { StatusBadge } from "../components/shared/StatusBadge";

// Fix leaflet default marker icon
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

const statusColors: Record<BadgeLevel, string> = {
  reported: "#6b7280",
  verified: "#3b82f6",
  endorsed: "#22c55e",
  filed: "#f97316",
  funded: "#a855f7",
  resolved: "#166534",
};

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

  const [view, setView] = useState<ViewMode>("list");
  const [categoryFilter, setCategoryFilter] = useState<ProblemCategory | "all">("all");
  const [statusFilter, setStatusFilter] = useState<BadgeLevel | "all">("all");

  const filtered = problems.filter((p) => {
    if (categoryFilter !== "all" && p.category !== categoryFilter) return false;
    if (statusFilter !== "all" && p.status !== statusFilter) return false;
    return true;
  });

  const mapCenter: [number, number] = [22.27, 70.82];

  return (
    <div className="min-h-screen bg-earth-50">
      <div className="mx-auto max-w-4xl px-4 py-6">
        {/* Header */}
        <h1 className="text-2xl font-bold text-primary-900 md:text-3xl">
          {t("problems.title")}
        </h1>

        {/* View toggle */}
        <div className="mt-4 flex gap-2">
          <button
            onClick={() => setView("list")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              view === "list"
                ? "bg-primary-600 text-white"
                : "bg-white text-primary-700 ring-1 ring-primary-200 hover:bg-primary-50"
            }`}
          >
            <List className="h-4 w-4" />
            {t("problems.listView")}
          </button>
          <button
            onClick={() => setView("map")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              view === "map"
                ? "bg-primary-600 text-white"
                : "bg-white text-primary-700 ring-1 ring-primary-200 hover:bg-primary-50"
            }`}
          >
            <Map className="h-4 w-4" />
            {t("problems.mapView")}
          </button>
        </div>

        {/* Filters */}
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-earth-500" />
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value as ProblemCategory | "all")}
              className="rounded-lg border border-earth-200 bg-white px-3 py-2 text-sm text-earth-800 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
              aria-label={t("problems.filterCategory")}
            >
              <option value="all">{t("problems.allCategories")}</option>
              {allCategories.map((cat) => (
                <option key={cat} value={cat}>
                  {t(`report.categories.${cat}`)}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as BadgeLevel | "all")}
              className="rounded-lg border border-earth-200 bg-white px-3 py-2 text-sm text-earth-800 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
              aria-label={t("problems.filterStatus")}
            >
              <option value="all">{t("problems.allStatuses")}</option>
              {allStatuses.map((s) => (
                <option key={s} value={s}>
                  {t(`problems.${s}`)}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* List view */}
        {view === "list" && (
          <div className="mt-6 space-y-4">
            {filtered.length === 0 && (
              <p className="text-center text-earth-500 py-8">
                {t("problems.allCategories")} — 0
              </p>
            )}
            {filtered.map((problem) => (
              <Link
                key={problem.id}
                to={`/problems/${problem.id}`}
                className="block rounded-xl bg-white p-4 shadow-sm ring-1 ring-earth-100 transition-shadow hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-base font-semibold text-primary-900">
                        {problem.title[lang]}
                      </h2>
                      <StatusBadge status={problem.status} size="sm" />
                    </div>
                    <p className="mt-1 text-xs font-medium text-earth-500 uppercase tracking-wide">
                      {t(`report.categories.${problem.category}`)}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-earth-600">
                      <span className="inline-flex items-center gap-1">
                        <Users className="h-3.5 w-3.5" />
                        {problem.affectedHouseholds} {t("problems.filterCategory") ? "HH" : "HH"} / {problem.affectedPeople}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <ThumbsUp className="h-3.5 w-3.5" />
                        {problem.meTooCount}
                      </span>
                    </div>
                  </div>
                  <ChevronRight className="mt-1 h-5 w-5 shrink-0 text-earth-300" />
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Map view */}
        {view === "map" && (
          <div className="mt-6 overflow-hidden rounded-xl ring-1 ring-earth-200">
            <MapContainer
              center={mapCenter}
              zoom={15}
              scrollWheelZoom={false}
              className="h-[60vh] w-full"
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              {filtered.map((problem) => {
                const color = statusColors[problem.status];
                const icon = new L.DivIcon({
                  className: "",
                  html: `<div style="width:14px;height:14px;border-radius:50%;background:${color};border:2px solid white;box-shadow:0 1px 3px rgba(0,0,0,.3)"></div>`,
                  iconSize: [14, 14],
                  iconAnchor: [7, 7],
                });
                return (
                  <Marker
                    key={problem.id}
                    position={[problem.location.lat, problem.location.lng]}
                    icon={icon}
                  >
                    <Popup>
                      <div className="text-sm">
                        <p className="font-semibold">{problem.title[lang]}</p>
                        <Link
                          to={`/problems/${problem.id}`}
                          className="mt-1 inline-block text-primary-600 underline"
                        >
                          {t("problems.title")} →
                        </Link>
                      </div>
                    </Popup>
                  </Marker>
                );
              })}
            </MapContainer>
          </div>
        )}
      </div>
    </div>
  );
};
