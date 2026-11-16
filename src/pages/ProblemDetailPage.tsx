import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowLeft, MapPin, Users, ThumbsUp, Share2, FileCheck } from "lucide-react";
import { MapContainer, TileLayer, Marker } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

import { problems } from "../data";
import { StatusBadge } from "../components/shared/StatusBadge";
import { SwagatModal } from "../components/shared/SwagatModal";

// Fix leaflet default marker icon
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

export const ProblemDetailPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language as "gu" | "en";
  const { id } = useParams<{ id: string }>();

  const problem = problems.find((p) => p.id === id);

  if (!problem) {
    return (
      <div className="min-h-screen bg-earth-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-lg text-earth-600">Problem not found</p>
          <Link to="/problems" className="mt-4 inline-block text-primary-600 underline">
            ← {t("problems.title")}
          </Link>
        </div>
      </div>
    );
  }

  const showSupport = !["reported", "verified"].includes(problem.status);
  const whatsappText = encodeURIComponent(problem.title[lang]);
  const whatsappUrl = `https://wa.me/?text=${whatsappText}`;

  return (
    <div className="min-h-screen bg-earth-50">
      <div className="mx-auto max-w-3xl px-4 py-6">
        {/* Back button */}
        <Link
          to="/problems"
          className="inline-flex items-center gap-1 text-sm font-medium text-primary-700 hover:text-primary-900"
        >
          <ArrowLeft className="h-4 w-4" />
          {t("problems.title")}
        </Link>

        {/* Title + Status */}
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-bold text-primary-900 md:text-3xl">
            {problem.title[lang]}
          </h1>
          <StatusBadge status={problem.status} />
        </div>

        {/* Category & area */}
        <div className="mt-2 flex flex-wrap gap-3 text-sm text-earth-600">
          <span className="rounded-full bg-earth-100 px-3 py-0.5 font-medium">
            {t(`report.categories.${problem.category}`)}
          </span>
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" />
            {problem.authority}
          </span>
        </div>

        {/* Affected counts */}
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
          <div className="rounded-lg bg-white p-3 text-center ring-1 ring-earth-100">
            <Users className="mx-auto h-5 w-5 text-primary-600" />
            <p className="mt-1 text-xl font-bold text-primary-900">{problem.affectedHouseholds}</p>
            <p className="text-xs text-earth-500">Households</p>
          </div>
          <div className="rounded-lg bg-white p-3 text-center ring-1 ring-earth-100">
            <Users className="mx-auto h-5 w-5 text-primary-600" />
            <p className="mt-1 text-xl font-bold text-primary-900">{problem.affectedPeople}</p>
            <p className="text-xs text-earth-500">People</p>
          </div>
          <div className="col-span-2 rounded-lg bg-white p-3 text-center ring-1 ring-earth-100 sm:col-span-1">
            <ThumbsUp className="mx-auto h-5 w-5 text-primary-600" />
            <p className="mt-1 text-xl font-bold text-primary-900">{problem.meTooCount}</p>
            <p className="text-xs text-earth-500">Me Too</p>
          </div>
        </div>

        {/* Location map */}
        <div className="mt-6">
          <h2 className="text-sm font-semibold text-earth-700 uppercase tracking-wide">
            <MapPin className="mr-1 inline h-4 w-4" />
            Location
          </h2>
          <div className="mt-2 overflow-hidden rounded-xl ring-1 ring-earth-200">
            <MapContainer
              center={[problem.location.lat, problem.location.lng]}
              zoom={16}
              scrollWheelZoom={false}
              className="h-48 w-full"
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <Marker position={[problem.location.lat, problem.location.lng]} />
            </MapContainer>
          </div>
        </div>

        {/* Evidence gallery placeholder */}
        <div className="mt-6">
          <h2 className="text-sm font-semibold text-earth-700 uppercase tracking-wide">
            Evidence
          </h2>
          <div className="mt-2 rounded-xl border-2 border-dashed border-earth-200 bg-white p-8 text-center text-sm text-earth-400">
            Evidence photos will be added
          </div>
        </div>

        {/* Official trail timeline */}
        {problem.officialTrail.length > 0 && (
          <div className="mt-6">
            <h2 className="text-sm font-semibold text-earth-700 uppercase tracking-wide">
              Official Trail
            </h2>
            <div className="mt-3 space-y-4">
              {problem.officialTrail.map((entry, idx) => (
                <div
                  key={idx}
                  className="relative border-l-2 border-primary-300 pl-4"
                >
                  <div className="absolute -left-[5px] top-1 h-2 w-2 rounded-full bg-primary-500" />
                  <p className="text-xs text-earth-400">{entry.date}</p>
                  <p className="text-sm font-semibold text-primary-800">
                    {entry.authority} — {entry.action}
                  </p>
                  <p className="text-sm text-earth-600">{entry.note[lang]}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* What is needed */}
        <div className="mt-6">
          <h2 className="text-sm font-semibold text-earth-700 uppercase tracking-wide">
            What Is Needed
          </h2>
          <p className="mt-2 rounded-lg bg-white p-4 text-sm text-earth-700 ring-1 ring-earth-100">
            {problem.whatNeeded[lang]}
          </p>
        </div>

        {/* Cost estimate */}
        {problem.costEstimate && (
          <div className="mt-4">
            <h2 className="text-sm font-semibold text-earth-700 uppercase tracking-wide">
              Cost Estimate
            </h2>
            <p className="mt-2 text-lg font-bold text-primary-800">
              {problem.costEstimate}
            </p>
          </div>
        )}

        {/* Support This box */}
        {showSupport && (
          <div className="mt-6 rounded-xl bg-primary-50 p-5 ring-1 ring-primary-200">
            <h2 className="text-base font-bold text-primary-900">Support This</h2>
            <p className="mt-1 text-sm text-primary-700">
              This problem has been {problem.status} and needs community support.
            </p>
            <Link
              to="/help"
              className="mt-3 inline-block rounded-lg bg-primary-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-700"
            >
              Support This Problem
            </Link>
          </div>
        )}

        {/* Me Too count */}
        <div className="mt-6 flex items-center gap-2 rounded-lg bg-white p-4 ring-1 ring-earth-100">
          <ThumbsUp className="h-5 w-5 text-primary-600" />
          <span className="text-sm font-semibold text-primary-800">
            {problem.meTooCount} people also face this problem
          </span>
        </div>

        {/* Share to WhatsApp */}
        <div className="mt-4 pb-8">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-green-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-green-700"
          >
            <Share2 className="h-4 w-4" />
            Share on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
};
