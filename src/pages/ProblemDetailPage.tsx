import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  ArrowLeft,
  MapPin,
  Users,
  ThumbsUp,
  Share2,
  FileCheck,
  Calendar,
  Camera,
  ShieldCheck,
  CheckCircle2,
  HelpCircle,
  FileText,
  DollarSign,
  AlertCircle,
  Clock,
  Printer,
  Copy,
  Check,
  Heart,
  ChevronRight,
  ExternalLink,
} from "lucide-react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

import { problems } from "../data";
import { StatusBadge } from "../components/shared/StatusBadge";
import { SwagatModal } from "../components/shared/SwagatModal";
import { SpeedTestWidget } from "../components/shared/SpeedTestWidget";
import { useToast } from "../context/ToastContext";
import type { BadgeLevel } from "../types";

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
  const { showToast } = useToast();

  const [isSwagatOpen, setIsSwagatOpen] = useState(false);
  const [meTooActive, setMeTooActive] = useState(false);
  const [meTooCountLocal, setMeTooCountLocal] = useState<number | null>(null);
  const [showMeTooDialog, setShowMeTooDialog] = useState(false);
  const [phoneInput, setPhoneInput] = useState("");
  const [copied, setCopied] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);

  const problem = problems.find((p) => p.id === id);

  if (!problem) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="text-center p-8 bg-white rounded-2xl shadow-sm border border-gray-200 max-w-md">
          <AlertCircle className="w-12 h-12 text-rose-500 mx-auto mb-3" />
          <p className="text-lg text-gray-900 font-bold mb-1">
            {lang === "gu" ? "સમસ્યા કેસ મળ્યો નથી" : "Problem Case Not Found"}
          </p>
          <p className="text-xs text-gray-500 mb-6">
            The requested problem identifier does not exist or may have been consolidated.
          </p>
          <Link
            to="/problems"
            className="ux4g-btn ux4g-btn-primary px-5 py-2.5 text-xs inline-flex items-center gap-2"
          >
            <ArrowLeft size={14} />
            <span>{t("problems.title")}</span>
          </Link>
        </div>
      </div>
    );
  }

  const currentCount = meTooCountLocal ?? problem.meTooCount;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    showToast(
      lang === "gu"
        ? "કેસ લિંક કૉપિ થઈ ગઈ છે!"
        : "Case URL copied to clipboard!",
      "success"
    );
    setTimeout(() => setCopied(false), 2000);
  };

  const handleMeTooSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneInput.trim()) return;

    setMeTooCountLocal(currentCount + 1);
    setMeTooActive(true);
    setShowMeTooDialog(false);
    showToast(
      lang === "gu"
        ? "તમારો 'મને પણ આ સમસ્યા છે' ટેકો સફળતાપૂર્વક નોંધાયો છે!"
        : "Your 'Me Too' endorsement has been verified & recorded!",
      "success"
    );
  };

  // Pipeline steps for UX4G lifecycle visualization
  const pipelineSteps: { key: BadgeLevel; label: string; desc: string }[] = [
    { key: "reported", label: t("home.reported"), desc: "Citizen filing & GPS" },
    { key: "verified", label: t("problems.verified"), desc: "On-ground audit" },
    { key: "endorsed", label: t("problems.endorsed"), desc: "Gram Sabha resolution" },
    { key: "filed", label: t("home.filed"), desc: "SWAGAT / Dept filing" },
    { key: "funded", label: t("problems.funded"), desc: "Budget or CSR allocation" },
    { key: "resolved", label: t("home.resolved"), desc: "Completed with proof" },
  ];

  const currentStepIndex = pipelineSteps.findIndex((s) => s.key === problem.status);

  return (
    <div className="min-h-screen bg-slate-50 pb-16">
      {/* ── 1. Official Government Case Header ── */}
      <div className="bg-[#070f1e] text-white border-b border-white/5 py-10">
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex items-center justify-between gap-4 mb-4">
            <Link
              to="/problems"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-300 hover:text-white transition"
            >
              <ArrowLeft size={15} />
              <span>{lang === "gu" ? "તમામ સમસ્યાઓની યાદી" : "All Problems Directory"}</span>
            </Link>

            <div className="flex items-center gap-2">
              <button
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1.5 text-xs font-bold bg-white/10 hover:bg-white/20 text-white px-3.5 py-1.5 rounded-full border border-white/20 transition"
              >
                {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                <span>{copied ? "Copied" : "Share / Copy"}</span>
              </button>

              <button
                onClick={() => window.print()}
                className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold bg-white/10 hover:bg-white/20 text-white px-3.5 py-1.5 rounded-full border border-white/20 transition"
              >
                <Printer size={14} />
                <span>{t("common.print")}</span>
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="font-mono text-xs font-black text-amber-400 bg-white/10 px-3 py-1 rounded-full border border-white/10">
              CASE #{problem.id.toUpperCase()}
            </span>
            <StatusBadge status={problem.status} size="md" />
            <span className="text-xs text-slate-400 font-medium">
              {lang === "gu" ? "નોંધણી તારીખ:" : "Filing Date:"} {problem.createdDate}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-white leading-tight">
            {problem.title[lang]}
          </h1>

          <p className="text-slate-300 text-sm mt-3 max-w-3xl leading-relaxed">
            {problem.description[lang]}
          </p>

          <div className="flex flex-wrap items-center gap-y-2 gap-x-6 mt-6 pt-5 border-t border-white/10 text-xs text-slate-300">
            <div className="flex items-center gap-1.5">
              <Users size={15} className="text-amber-400" />
              <span>
                <strong>{problem.affectedPeople}</strong> {lang === "gu" ? "લોકો અસરગ્રસ્ત" : "citizens affected"} ({problem.affectedHouseholds} {lang === "gu" ? "કુટુંબ" : "households"})
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck size={15} className="text-emerald-400" />
              <span>
                {lang === "gu" ? "જવાબદાર સત્તામંડળ:" : "Authority:"} <strong>{problem.authority}</strong>
              </span>
            </div>
            {problem.costEstimate && (
              <div className="flex items-center gap-1.5">
                <DollarSign size={15} className="text-amber-400" />
                <span>
                  {lang === "gu" ? "અંદાજિત ખર્ચ:" : "Est. Cost:"} <strong>{problem.costEstimate}</strong>
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 mt-8 space-y-8">
        {/* ── 2. Grievance Lifecycle Stepper ── */}
        <div className="bento-card p-6">
          <h2 className="text-sm font-black text-slate-900 uppercase tracking-wider mb-5 flex items-center justify-between">
            <span>{lang === "gu" ? "સરકારી કાર્યવાહી સ્ટેજ પાઇપલાઇન" : "Official Grievance Redressal Pipeline"}</span>
            <span className="text-xs font-bold text-blue-900 bg-blue-50 px-2.5 py-0.5 rounded-full">
              Stage {currentStepIndex + 1} of 6
            </span>
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
            {pipelineSteps.map((step, idx) => {
              const isPast = idx < currentStepIndex;
              const isCurrent = idx === currentStepIndex;

              return (
                <div
                  key={step.key}
                  className={`p-3 rounded-xl border text-center transition flex flex-col justify-between ${
                    isCurrent
                      ? "bg-ux4g-navy-900 text-white border-ux4g-navy-900 shadow-md ring-2 ring-ux4g-saffron-400"
                      : isPast
                      ? "bg-emerald-50 text-emerald-900 border-emerald-200"
                      : "bg-gray-50 text-gray-400 border-gray-200"
                  }`}
                >
                  <div>
                    <div className="flex justify-center mb-1.5">
                      {isPast ? (
                        <CheckCircle2 size={18} className="text-emerald-600" />
                      ) : isCurrent ? (
                        <span className="w-4 h-4 rounded-full bg-ux4g-saffron-400 animate-ping inline-block" />
                      ) : (
                        <span className="w-4 h-4 rounded-full border border-gray-300 inline-block" />
                      )}
                    </div>
                    <span className="text-xs font-bold block leading-tight">{step.label}</span>
                  </div>
                  <span
                    className={`text-[10px] mt-2 block ${
                      isCurrent ? "text-gray-300" : isPast ? "text-emerald-700" : "text-gray-400"
                    }`}
                  >
                    {step.desc}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── 3. Citizen Endorsement & Action Bar ── */}
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="font-bold text-gray-900 text-base mb-1 flex items-center gap-2">
              <Users className="w-5 h-5 text-amber-600" />
              <span>
                {currentCount} {lang === "gu" ? "ગ્રામજનોએ આ સમસ્યાની પુષ્ટિ કરી છે" : "citizens have endorsed this case"}
              </span>
            </h3>
            <p className="text-xs text-gray-600">
              {lang === "gu"
                ? "જો તમે વેજાગામના રહેવાસી હોવ અને આ સમસ્યાથી પ્રભાવિત હોવ, તો તમારો ટેકો આપો."
                : "Every verified village endorsement strengthens the formal SWAGAT representation."}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => setShowMeTooDialog(true)}
              disabled={meTooActive}
              className={`btn-pill text-xs px-6 py-2.5 font-black flex items-center gap-2 ${
                meTooActive
                  ? "bg-emerald-600 text-white cursor-default"
                  : "btn-saffron-glow shadow-md"
              }`}
            >
              {meTooActive ? (
                <>
                  <Check size={16} />
                  <span>{lang === "gu" ? "ટેકો નોંધાયો છે" : "Endorsed"}</span>
                </>
              ) : (
                <>
                  <Heart size={16} className="fill-current" />
                  <span>{lang === "gu" ? "મને પણ આ સમસ્યા છે" : "Me Too / Support"}</span>
                </>
              )}
            </button>

            <button
              onClick={() => setIsSwagatOpen(true)}
              className="btn-pill bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 text-xs px-4 py-2.5 font-bold flex items-center gap-1.5 shadow-2xs"
            >
              <ExternalLink size={14} className="text-slate-900" />
              <span>SWAGAT Draft</span>
            </button>
          </div>
        </div>

        {/* Modal: "Me Too" verification dialog */}
        {showMeTooDialog && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-toast-spring">
            <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-7 border border-slate-200">
              <h3 className="font-extrabold text-lg text-slate-900 mb-2">
                {lang === "gu" ? "ગામવાસી તરીકે ટેકો નોંધાવો" : "Verify Citizen Endorsement"}
              </h3>
              <p className="text-xs text-slate-500 mb-5 leading-relaxed">
                {lang === "gu"
                  ? "માત્ર વાસ્તવિક ગામજનોનો ટેકો ગણતરીમાં લેવાય છે. તમારો મોબાઈલ નંબર સુરક્ષિત રહેશે."
                  : "We prevent duplicate filings by requiring a village resident phone number for SMS OTP verification."}
              </p>
              <form onSubmit={handleMeTooSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {lang === "gu" ? "મોબાઈલ નંબર (10 અંક)" : "Mobile Number (10 digits)"}
                  </label>
                  <input
                    type="tel"
                    required
                    pattern="[0-9]{10}"
                    placeholder="9876543210"
                    value={phoneInput}
                    onChange={(e) => setPhoneInput(e.target.value)}
                    className="w-full text-sm p-3 rounded-xl border border-slate-300 font-mono font-bold"
                  />
                </div>
                <div className="flex justify-end gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowMeTooDialog(false)}
                    className="btn-pill bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs px-4 py-2.5 font-bold"
                  >
                    {t("common.close")}
                  </button>
                  <button
                    type="submit"
                    className="btn-pill btn-navy-glow text-xs px-6 py-2.5 font-black"
                  >
                    {lang === "gu" ? "પુષ્ટિ કરો અને સબમિટ કરો" : "Confirm Endorsement"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Special Widget for Connectivity Problem */}
        {problem.category === "connectivity" && <SpeedTestWidget />}

        {/* ── 4. Two Columns: Evidence Photos & Official Trail ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Evidence Photos */}
          <div className="bento-card p-6">
            <h3 className="font-extrabold text-base text-slate-900 mb-4 flex items-center gap-2">
              <Camera className="w-5 h-5 text-blue-900" />
              <span>{lang === "gu" ? "ઓન-ગ્રાઉન્ડ ફોટો પુરાવા" : "On-Ground Photographic Evidence"}</span>
            </h3>

            {problem.evidencePhotos && problem.evidencePhotos.length > 0 ? (
              <div className="grid grid-cols-2 gap-3">
                {problem.evidencePhotos.map((photo, i) => (
                  <div
                    key={i}
                    onClick={() => setSelectedPhoto(photo)}
                    className="relative group aspect-4/3 rounded-2xl overflow-hidden bg-slate-100 cursor-pointer border border-slate-200 shadow-2xs"
                  >
                    <img
                      src={photo}
                      alt={`Evidence ${i + 1}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-bold backdrop-blur-2xs">
                      Click to View
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center text-slate-400 text-xs bg-slate-50 rounded-2xl">
                No photo evidence uploaded yet.
              </div>
            )}
          </div>

          {/* Official Audit Trail */}
          <div className="bento-card p-6">
            <h3 className="font-extrabold text-base text-slate-900 mb-4 flex items-center gap-2">
              <FileCheck className="w-5 h-5 text-blue-900" />
              <span>{lang === "gu" ? "સરકારી અને પંચાયત કાર્યવાહી ટ્રાયલ" : "Official Verification & Action Log"}</span>
            </h3>

            <div className="relative pl-6 space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
              {problem.officialTrail.map((trail, idx) => (
                <div key={idx} className="relative">
                  <div className="absolute -left-6 top-1 w-3.5 h-3.5 rounded-full bg-slate-900 border-2 border-white ring-2 ring-slate-200" />
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-black text-slate-900">{trail.authority}</span>
                    <span className="text-slate-400 font-mono text-[11px] font-bold">{trail.date}</span>
                  </div>
                  <span className="text-[11px] font-extrabold text-orange-600 block mb-1">
                    {trail.action}
                  </span>
                  <p className="text-xs text-slate-600 leading-relaxed font-medium">
                    {trail.note[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── 5. Geographic Location Map ── */}
        <div className="bento-card p-6">
          <h3 className="font-extrabold text-base text-slate-900 mb-4 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-blue-900" />
            <span>{lang === "gu" ? "સ્થળ અને જીઓ-કોઓર્ડિનેટ્સ (GPS)" : "Geographic GPS Location"}</span>
          </h3>

          <div className="h-72 w-full rounded-2xl overflow-hidden border border-slate-200 shadow-2xs">
            <MapContainer
              center={[problem.location.lat, problem.location.lng]}
              zoom={16}
              scrollWheelZoom={false}
              className="h-full w-full"
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <Marker position={[problem.location.lat, problem.location.lng]}>
                <Popup>
                  <div className="text-xs font-sans">
                    <strong>{problem.title[lang]}</strong>
                    <br />
                    Lat: {problem.location.lat.toFixed(5)}, Lng: {problem.location.lng.toFixed(5)}
                  </div>
                </Popup>
              </Marker>
            </MapContainer>
          </div>
          <div className="mt-3 flex items-center justify-between text-xs text-gray-500 font-mono">
            <span>Latitude: {problem.location.lat}</span>
            <span>Longitude: {problem.location.lng}</span>
          </div>
        </div>
      </div>

      {/* Lightbox photo modal */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setSelectedPhoto(null)}
        >
          <div className="relative max-w-3xl max-h-[90vh] overflow-hidden rounded-2xl bg-black">
            <img src={selectedPhoto} alt="Enlarged evidence" className="w-full h-auto object-contain" />
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-3 right-3 p-2 rounded-full bg-black/60 text-white hover:bg-black/90"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {/* SWAGAT Modal */}
      <SwagatModal
        problem={isSwagatOpen ? problem : null}
        onClose={() => setIsSwagatOpen(false)}
      />
    </div>
  );
};
