import React, { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  ArrowLeft,
  Users,
  Share2,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  Heart,
  Building,
  FileText,
  Home,
  Map,
} from "lucide-react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

import {
  getGrievanceById,
  hasEndorsedGrievance,
  recordGrievanceEndorsement,
  subscribeToGrievanceUpdates,
} from "../data/grievanceService";
import { StatusBadge } from "../components/shared/StatusBadge";
import { SwagatModal } from "../components/shared/SwagatModal";
import { Breadcrumb } from "../components/shared/Breadcrumb";
import { TextToSpeechButton } from "../components/shared/TextToSpeechButton";
import { InlineHint } from "../components/shared/InlineHint";
import { NextStepBanner } from "../components/shared/NextStepBanner";
import { useToast } from "../context/ToastContext";
import type { BadgeLevel, Problem } from "../types";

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
  const [storedProblem, setStoredProblem] = useState<Problem | null>(
    () => getGrievanceById(id) ?? null
  );
  const [meTooActive, setMeTooActive] = useState<boolean>(() =>
    Boolean(id && hasEndorsedGrievance(id))
  );
  const [showMeTooDialog, setShowMeTooDialog] = useState(false);
  const [phoneInput, setPhoneInput] = useState("");
  const [consentChecked, setConsentChecked] = useState(true);
  const [meTooError, setMeTooError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);

  useEffect(() => {
    const syncProblem = () => {
      const latest = getGrievanceById(id) ?? null;
      setStoredProblem(latest);
      setMeTooActive(Boolean(latest && hasEndorsedGrievance(latest.id)));
    };

    syncProblem();
    setIsSwagatOpen(false);
    setShowMeTooDialog(false);
    setMeTooError(null);
    setSelectedPhoto(null);

    return subscribeToGrievanceUpdates(syncProblem);
  }, [id]);

  const problem =
    storedProblem && (!id || storedProblem.id.toLowerCase() === id.toLowerCase())
      ? storedProblem
      : getGrievanceById(id);

  if (!problem) {
    return (
      <div className="min-h-screen bg-[#fafaf8] pb-16">
        <section className="bg-[#0a1528] text-white py-10 px-4 border-b border-white/10">
          <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <Breadcrumb
              items={[
                { label: t("problems.title"), path: "/problems" },
                { label: t("notFound.grievanceTitle") },
              ]}
              className="!text-slate-300 justify-center mb-2"
            />
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-300 bg-white/10 px-3 py-1 rounded-full border border-white/10 mb-3 inline-block">
              {t("notFound.grievanceBadge")}
            </span>
            <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
              {t("notFound.grievanceTitle")}
            </h1>
          </div>
        </section>

        <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="bento-card max-w-xl mx-auto p-6 sm:p-10 bg-white border border-slate-200 text-center space-y-5">
            <div className="w-16 h-16 rounded-2xl bg-rose-50 text-rose-600 border border-rose-200 flex items-center justify-center mx-auto">
              <AlertCircle size={32} aria-hidden="true" />
            </div>

            <div className="space-y-2">
              <h2 className="text-lg sm:text-xl font-black text-slate-900">
                {t("notFound.grievanceTitle")}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {t("notFound.grievanceSubtitle")}
              </p>
            </div>

            {id && (
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600 inline-flex flex-wrap items-center justify-center gap-2">
                <span className="font-bold text-slate-700">{t("notFound.requestedIdLabel")}:</span>
                <code className="font-mono font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded border border-rose-200 break-all">
                  {id}
                </code>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link
                to="/problems"
                className="btn-primary text-xs sm:text-sm font-bold py-3 px-5 min-h-[44px] rounded-xl inline-flex items-center gap-2"
              >
                <ArrowLeft size={15} aria-hidden="true" />
                <span>{t("notFound.problemsBtn")}</span>
              </Link>

              <Link
                to="/"
                className="btn-secondary text-xs sm:text-sm font-bold py-3 px-5 min-h-[44px] rounded-xl inline-flex items-center gap-2"
              >
                <Home size={15} aria-hidden="true" />
                <span>{t("notFound.homeBtn")}</span>
              </Link>

              <Link
                to="/sitemap"
                className="btn-ghost text-xs sm:text-sm font-bold py-3 px-5 min-h-[44px] rounded-xl border border-slate-300 inline-flex items-center gap-2"
              >
                <Map size={15} className="text-orange-700" aria-hidden="true" />
                <span>{t("notFound.sitemapBtn")}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const currentCount = problem.meTooCount;
  const isAlreadyEndorsed = meTooActive || hasEndorsedGrievance(problem.id);

  const handleOpenMeTooDialog = () => {
    if (isAlreadyEndorsed) {
      setMeTooActive(true);
      showToast(
        lang === "gu"
          ? "આ બ્રાઉઝર પરથી તમે પહેલાથી જ આ સમસ્યાને ટેકો નોંધાવેલ છે."
          : "You have already endorsed this grievance from this browser.",
        "info"
      );
      return;
    }
    setMeTooError(null);
    setShowMeTooDialog(true);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    showToast(
      lang === "gu" ? "કેસ લિંક કૉપિ થઈ ગઈ છે!" : "Case URL copied to clipboard!",
      "success"
    );
    setTimeout(() => setCopied(false), 2000);
  };

  const shareOnWhatsApp = () => {
    const text = encodeURIComponent(
      lang === "gu"
        ? `[વેજાગામ ગ્રામ પંચાયત કેસ ફાઇલ: ${problem.title.gu}]: ${problem.description.gu} • સરકારી વિભાગ: ${problem.authority} • વિગતો અને પુરાવા જુઓ: ${window.location.href}`
        : `[Vejagam Village Grievance: ${problem.title.en}]: ${problem.description.en} • Dept: ${problem.authority} • Review evidence: ${window.location.href}`
    );
    window.open(`https://wa.me/?text=${text}`, "_blank");
  };

  const handleMeTooSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMeTooError(null);

    if (hasEndorsedGrievance(problem.id)) {
      setMeTooActive(true);
      setShowMeTooDialog(false);
      showToast(
        lang === "gu"
          ? "આ બ્રાઉઝર પરથી તમે પહેલાથી જ આ સમસ્યાને ટેકો નોંધાવેલ છે."
          : "You have already endorsed this grievance from this browser.",
        "info"
      );
      return;
    }

    const cleanedPhone = phoneInput
      .replace(/[\s\-()]/g, "")
      .replace(/^(\+91|91|0)(?=\d{10}$)/, "");
    if (!/^[6-9]\d{9}$/.test(cleanedPhone)) {
      const msg =
        lang === "gu"
          ? "કૃપા કરીને માન્ય ૧૦ અંકનો ભારતીય મોબાઈલ નંબર દાખલ કરો."
          : "Please enter a valid 10-digit Indian mobile number.";
      setMeTooError(msg);
      return;
    }

    if (!consentChecked) {
      const msg =
        lang === "gu"
          ? "ટેકો નોંધાવવા માટે DPDP ૨૦૨૩ સંમતિ જરૂરી છે."
          : "DPDP 2023 consent is required to record your endorsement.";
      setMeTooError(msg);
      return;
    }

    const result = recordGrievanceEndorsement(problem.id);
    if (!result.ok) {
      if (result.status === "already_endorsed") {
        setStoredProblem(result.problem ?? getGrievanceById(problem.id) ?? null);
        setMeTooActive(true);
        setShowMeTooDialog(false);
        showToast(result.message[lang], "info");
        return;
      }

      setMeTooError(result.message[lang]);
      showToast(result.message[lang], "error");
      return;
    }

    if (result.problem) {
      setStoredProblem(result.problem);
    }
    setMeTooActive(true);
    setMeTooError(null);
    setShowMeTooDialog(false);
    setPhoneInput("");
    showToast(result.message[lang], "success");
  };

  // 6 lifecycle stages with exact plain-language explanation
  const pipelineSteps: {
    key: BadgeLevel;
    label: string;
    explanation: { gu: string; en: string };
  }[] = [
    {
      key: "reported",
      label: t("home.reported"),
      explanation: {
        gu: "નાગરિક દ્વારા ફોટો અને ભૌગોલિક સ્થાન સાથે પ્રાથમિક રજૂઆત નોંધાઈ છે.",
        en: "Filed by citizen with photo evidence and GPS coordinates.",
      },
    },
    {
      key: "verified",
      label: t("problems.verified"),
      explanation: {
        gu: "ડિજિટલ સાથી અને પંચાયત પ્રતિનિધિ દ્વારા સ્થળ તપાસ પૂર્ણ થઈ છે.",
        en: "On-ground physical survey completed by local field inspectors.",
      },
    },
    {
      key: "endorsed",
      label: t("problems.endorsed"),
      explanation: {
        gu: "ગ્રામસભા અને પંચાયત ઠરાવ દ્વારા પ્રાથમિકતા કામ તરીકે મંજૂર થયેલ છે.",
        en: "Officially prioritized by Gram Sabha resolution for formal redressal.",
      },
    },
    {
      key: "filed",
      label: t("home.filed"),
      explanation: {
        gu: "ગુજરાત ગ્રામ સ્વાગત અથવા સંબંધિત સરકારી વિભાગમાં સત્તાવાર આવેદન પત્ર દાખલ કરાયું છે.",
        en: "Formally represented to the competent department / Gujarat SWAGAT portal.",
      },
    },
    {
      key: "funded",
      label: t("problems.funded"),
      explanation: {
        gu: "કામગીરી માટે પંચાયત ગ્રાન્ટ અથવા CSR ભંડોળ ફાળવવામાં આવ્યું છે.",
        en: "Budget allocation or institutional CSR funding secured for execution.",
      },
    },
    {
      key: "resolved",
      label: t("home.resolved"),
      explanation: {
        gu: "કામ પૂર્ણ થયેલ છે અને ગ્રામજનો દ્વારા પરિણામ ચકાસાયેલ છે.",
        en: "Issue fully resolved on-ground with photo proof and citizen sign-off.",
      },
    },
  ];

  const currentStepIndex = pipelineSteps.findIndex((s) => s.key === problem.status);
  const currentStepInfo = pipelineSteps[currentStepIndex] || pipelineSteps[0];

  return (
    <div className="min-h-screen bg-[#fafaf8] pb-28 lg:pb-16">
      {/* ── Official Case Header ── */}
      <div className="bg-[#0a1528] text-white border-b border-white/10 py-10 px-4">
        <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb trail & Back Navigation (Jakob's Law) */}
          <div className="flex items-center justify-between gap-4 mb-4">
            <Link
              to="/problems"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 hover:text-white transition"
            >
              <ArrowLeft size={14} />
              <span>{lang === "gu" ? "← સમસ્યા ડિરેક્ટરી પર પાછા જાઓ" : "← Back to Grievance Directory"}</span>
            </Link>
            <Breadcrumb
              items={[
                { label: t("problems.title"), path: "/problems" },
                { label: `Case #${problem.id.toUpperCase()}` },
              ]}
              className="!text-slate-300 hidden sm:flex"
            />
          </div>

          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <StatusBadge status={problem.status} size="lg" />
                <span className="text-xs font-mono font-bold text-amber-300 bg-white/10 px-3 py-1 rounded-full border border-white/10">
                  CASE #{problem.id.toUpperCase()}
                </span>
                <span className="text-xs text-slate-300 font-medium">
                  {lang === "gu" ? "નોંધણી તારીખ:" : "Reported on:"} {problem.createdDate}
                </span>
              </div>

              <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-snug">
                {problem.title[lang]}
              </h1>

              <div className="mt-3 flex items-center gap-2 text-xs text-slate-300">
                <Building size={14} className="text-amber-400 shrink-0" />
                <span>
                  {lang === "gu" ? "જવાબદાર વિભાગ:" : "Accountable Authority:"}{" "}
                  <strong className="text-white font-bold">{problem.authority}</strong>
                </span>
              </div>
            </div>

            {/* Quick Actions Header */}
            <div className="flex flex-wrap sm:flex-col gap-2 shrink-0">
              <button
                type="button"
                onClick={shareOnWhatsApp}
                className="btn-primary text-xs font-bold py-2 px-4 inline-flex items-center gap-1.5 shadow-md"
              >
                <Share2 size={14} />
                <span>{t("micro.shareWhatsApp")}</span>
              </button>
              <button
                type="button"
                onClick={handleCopyLink}
                className="btn-secondary text-xs font-bold py-2 px-4 inline-flex items-center gap-1.5"
              >
                {copied ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                <span>
                  {copied
                    ? lang === "gu"
                      ? "લિંક કૉપિ થઈ!"
                      : "Link Copied!"
                    : lang === "gu"
                    ? "લિંક કૉપિ કરો"
                    : "Copy Link"}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* ── 1. The 6-Stage Lifecycle Tracker ── */}
        <section className="bento-card p-6 border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                {lang === "gu" ? "પ્રગતિ ટ્રેકિંગ પ્રણાલી" : "Grievance Progress Trail"}
              </span>
              <h2 className="text-lg font-black text-slate-900 mt-0.5">
                {lang === "gu" ? "૬-તબક્કાની જાહેર નિવારણ સ્થિતિ" : "6-Stage Transparent Lifecycle"}
              </h2>
            </div>
            <StatusBadge status={problem.status} size="sm" />
          </div>

          {/* Stepper Progress Bar */}
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mb-4">
            {pipelineSteps.map((step, idx) => {
              const isPastOrCurrent = idx <= currentStepIndex;
              const isCurrent = idx === currentStepIndex;
              return (
                <div key={step.key} className="flex flex-col min-w-0">
                  <div
                    className={`h-2.5 rounded-full transition-colors ${
                      isCurrent
                        ? "bg-orange-600 ring-2 ring-orange-300"
                        : isPastOrCurrent
                        ? "bg-emerald-600"
                        : "bg-slate-200"
                    }`}
                  />
                  <span
                    className={`text-[10px] font-bold mt-1.5 truncate ${
                      isCurrent ? "text-orange-700" : isPastOrCurrent ? "text-slate-800" : "text-slate-600"
                    }`}
                  >
                    {step.label}
                  </span>
                </div>
              );
            })}
          </div>

          {/* One-Sentence Plain Language Explanation of Current Stage */}
          <div className="p-3.5 bg-orange-50 rounded-2xl border border-orange-200 text-xs text-orange-950 font-medium flex items-start gap-2">
            <CheckCircle2 size={16} className="text-orange-700 shrink-0 mt-0.5" />
            <div>
              <span className="font-extrabold">
                {lang === "gu" ? "વર્તમાન તબક્કો: " : "Current Stage: "}
              </span>
              <span>{currentStepInfo.explanation[lang]}</span>
            </div>
          </div>
        </section>

        {/* ── 2. Plain-Language Summary & Audio Listen ── */}
        <section className="bento-card p-6 border border-slate-200 space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h2 className="text-base font-black text-slate-900">
              {lang === "gu" ? "સમસ્યાની વિગતવાર માહિતી" : "Case Description & Overview"}
            </h2>
            <TextToSpeechButton text={problem.description[lang]} lang={lang} />
          </div>

          <p className="text-xs sm:text-base text-slate-700 leading-relaxed font-normal">
            {problem.description[lang]}
          </p>

          {/* What is needed */}
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
            <span className="text-xs font-bold text-slate-500 uppercase block mb-1">
              {lang === "gu" ? "જરૂરી કામગીરી અને ઉકેલ:" : "What is Needed to Resolve:"}
            </span>
            <p className="text-xs sm:text-sm text-slate-800 font-medium">
              {problem.whatNeeded[lang]}
            </p>
          </div>

          {/* Key Case Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <div className="p-3 bg-white rounded-xl border border-slate-200">
              <span className="text-[10px] text-slate-500 font-bold uppercase block">
                {lang === "gu" ? "અસરગ્રસ્ત ઘરો" : "Households"}
              </span>
              <span className="text-base font-bold text-slate-900 font-mono mt-0.5 block">
                {problem.affectedHouseholds !== null
                  ? problem.affectedHouseholds
                  : lang === "gu"
                  ? "અજ્ઞાત"
                  : "Unknown"}
              </span>
            </div>

            <div className="p-3 bg-white rounded-xl border border-slate-200">
              <span className="text-[10px] text-slate-500 font-bold uppercase block">
                {lang === "gu" ? "અસરગ્રસ્ત નાગરિકો" : "People Affected"}
              </span>
              <span className="text-base font-bold text-slate-900 font-mono mt-0.5 block">
                {problem.affectedPeople !== null
                  ? problem.affectedPeople
                  : lang === "gu"
                  ? "અજ્ઞાત"
                  : "Unknown"}
              </span>
            </div>

            <div className="p-3 bg-white rounded-xl border border-slate-200">
              <span className="text-[10px] text-slate-500 font-bold uppercase block">
                {lang === "gu" ? "અંદાજિત ખર્ચ" : "Estimated Cost"}
              </span>
              <span className="text-base font-bold text-orange-700 mt-0.5 block">
                {problem.costEstimate || "SLA Budget"}
              </span>
            </div>

            <div className="p-3 bg-white rounded-xl border border-slate-200">
              <span className="text-[10px] text-slate-500 font-bold uppercase block">
                {lang === "gu" ? "સત્તાવાર સંદર્ભ" : "Reference Code"}
              </span>
              <span className="text-xs font-bold text-slate-800 font-mono mt-1 truncate block">
                {problem.endorsementRef || "VEJ-GRV-2026"}
              </span>
            </div>
          </div>
        </section>

        {/* ── 3. Photographic Proof Stack ── */}
        {((problem.evidenceList && problem.evidenceList.length > 0) ||
          problem.evidencePhotos.length > 0) && (
          <section className="bento-card p-6 border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <div>
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                  {lang === "gu" ? "સત્તાવાર પુરાવા" : "Proof Stack"}
                </span>
                <h2 className="text-lg font-black text-slate-900">
                  {lang === "gu" ? "ફોટો પુરાવા અને ઓડિટ વિગત" : "Photographic Evidence & Site Audit"}
                </h2>
              </div>
              <span className="text-xs font-bold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">
                {problem.evidenceList && problem.evidenceList.length > 0
                  ? problem.evidenceList.length
                  : problem.evidencePhotos.length}{" "}
                Photos
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {problem.evidenceList && problem.evidenceList.length > 0
                ? problem.evidenceList.map((ev) => (
                    <div
                      key={ev.id}
                      className="bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 flex flex-col justify-between"
                    >
                      <div
                        className="aspect-16/10 bg-slate-200 cursor-pointer overflow-hidden relative"
                        onClick={() => setSelectedPhoto(ev.imageUrl)}
                      >
                        <img
                          src={ev.imageUrl}
                          alt={ev.caption[lang]}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                          loading="lazy"
                        />
                        <span className="absolute bottom-2 right-2 bg-slate-900/80 text-white text-[10px] px-2 py-0.5 rounded">
                          Tap to enlarge
                        </span>
                      </div>

                      <div className="p-3.5 space-y-1.5 text-xs">
                        <p className="font-bold text-slate-900">{ev.caption[lang]}</p>
                        <div className="text-[11px] text-slate-500 space-y-0.5">
                          <p>
                            <strong>{lang === "gu" ? "ફોટોગ્રાફર:" : "Inspector:"}</strong>{" "}
                            {ev.photographer} ({ev.photographerRole})
                          </p>
                          <p>
                            <strong>{lang === "gu" ? "તારીખ:" : "Date:"}</strong> {ev.date} •{" "}
                            {ev.location}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))
                : problem.evidencePhotos.map((photoUrl, idx) => (
                    <div
                      key={idx}
                      className="bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 flex flex-col justify-between"
                    >
                      <div
                        className="aspect-16/10 bg-slate-200 cursor-pointer overflow-hidden relative"
                        onClick={() => setSelectedPhoto(photoUrl)}
                      >
                        <img
                          src={photoUrl}
                          alt={problem.title[lang]}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                          loading="lazy"
                        />
                        <span className="absolute bottom-2 right-2 bg-slate-900/80 text-white text-[10px] px-2 py-0.5 rounded">
                          Tap to enlarge
                        </span>
                      </div>

                      <div className="p-3.5 space-y-1.5 text-xs">
                        <p className="font-bold text-slate-900">{problem.title[lang]}</p>
                        <div className="text-[11px] text-slate-500 space-y-0.5">
                          <p>
                            <strong>{lang === "gu" ? "તારીખ:" : "Date:"}</strong>{" "}
                            {problem.createdDate} • {problem.location.lat.toFixed(4)}° N,{" "}
                            {problem.location.lng.toFixed(4)}° E
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
            </div>
          </section>
        )}

        {/* ── 4. Geotagged Map Pin ── */}
        <section className="bento-card p-6 border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <div>
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                {lang === "gu" ? "ભૌગોલિક સ્થાન" : "Geotagged Location"}
              </span>
              <h2 className="text-lg font-black text-slate-900">
                {lang === "gu" ? "જીપીએસ સ્થાન અને સરનામું" : "GPS Coordinates & Map Pin"}
              </h2>
            </div>
            <span className="text-xs font-mono font-bold text-slate-600 bg-slate-100 px-3 py-1 rounded-full border border-slate-200">
              {problem.location.lat.toFixed(4)}° N, {problem.location.lng.toFixed(4)}° E
            </span>
          </div>

          <div className="h-64 rounded-2xl overflow-hidden border border-slate-200 relative z-0">
            <MapContainer
              center={[problem.location.lat, problem.location.lng]}
              zoom={15}
              scrollWheelZoom={false}
              className="h-full w-full"
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <Marker position={[problem.location.lat, problem.location.lng]}>
                <Popup>
                  <div className="text-xs p-1">
                    <strong>{problem.title[lang]}</strong>
                    <p>{problem.authority}</p>
                  </div>
                </Popup>
              </Marker>
            </MapContainer>
          </div>
        </section>

        {/* ── 5. Action Hub: Me Too, SWAGAT Sheet, Support ── */}
        <section className="bento-card p-6 sm:p-8 border border-slate-200 bg-gradient-to-br from-white to-orange-50/30">
          <h2 className="text-xl font-black text-slate-900 mb-2">
            {lang === "gu" ? "આ કેસમાં સહયોગ કરો" : "Take Action on this Problem"}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mb-6">
            {lang === "gu"
              ? "તમારો ટેકો ઉમેરો, ગ્રામ સ્વાગત આવેદન પત્ર તૈયાર કરો અથવા સહયોગી તરીકે ભંડોળ આપો."
              : "Endorse as an affected villager, generate a Gram SWAGAT petition, or back the capital project."}
          </p>

          {/* Action Hub Buttons (Von Restorff: Standout primary action; Fitts's Law: 44px+ tap target) */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Action 1: Me Too (Von Restorff Primary CTA) */}
            <button
              type="button"
              onClick={handleOpenMeTooDialog}
              aria-pressed={isAlreadyEndorsed}
              className={`von-restorff-primary text-xs sm:text-sm font-extrabold py-3.5 px-6 min-h-[48px] rounded-xl inline-flex items-center gap-2 ${
                isAlreadyEndorsed ? "!bg-emerald-700 !border-emerald-800 !shadow-none" : ""
              }`}
            >
              <Heart size={18} className={isAlreadyEndorsed ? "fill-white" : "fill-white/70"} />
              <span>
                {isAlreadyEndorsed
                  ? lang === "gu"
                    ? `ટેકો નોંધાયો છે (${currentCount} પરિવારો)`
                    : `Endorsement Recorded (${currentCount})`
                  : lang === "gu"
                  ? `મને પણ આ સમસ્યા છે (${currentCount} પરિવારો)`
                  : `Me Too Endorse (${currentCount} households)`}
              </span>
            </button>

            {/* Action 2: SWAGAT Petition Sheet */}
            <button
              type="button"
              onClick={() => setIsSwagatOpen(true)}
              className="btn-secondary text-xs sm:text-sm font-bold py-3.5 px-5 min-h-[48px] rounded-xl inline-flex items-center gap-2"
            >
              <FileText size={17} className="text-orange-700" />
              <span>{lang === "gu" ? "સ્વાગત આવેદન પત્ર જનરેટ કરો" : "Generate SWAGAT Sheet"}</span>
            </button>

            {/* Action 3: Support / Help */}
            <Link
              to="/help"
              className="btn-ghost text-xs sm:text-sm font-bold py-3.5 px-5 min-h-[48px] rounded-xl border border-slate-300 inline-flex items-center gap-2"
            >
              <Users size={17} className="text-slate-700" />
              <span>{lang === "gu" ? "પ્રોજેક્ટ સહાય જુઓ" : "Support this Project"}</span>
            </Link>
          </div>
        </section>

        {/* ── Relevant Next Step (Phase 4) ─────────────────────── */}
        <NextStepBanner
          title={
            lang === "gu"
              ? "આ સમસ્યાનો ઉકેલ કેવી રીતે લાવવામાં આવી રહ્યો છે તે જાણવું છે?"
              : "Want to see how problems like this get resolved?"
          }
          subtitle={
            lang === "gu"
              ? "સરકારી વિભાગોના SLA નિવારણ સમય, પૂર્ણ થયેલ કામો અને જાહેર પારદર્શિતા લેજર તપાસો."
              : "Review departmental resolution SLA metrics, completed works, and the public expenditure ledger."
          }
          primaryAction={{
            label: lang === "gu" ? "પારદર્શિતા લેજર અને ઉકેલો જુઓ" : "Inspect Resolution Ledger",
            to: "/impact",
          }}
          secondaryAction={{
            label: lang === "gu" ? "તમામ સમસ્યાઓની યાદી" : "All Open Problems",
            to: "/problems",
          }}
        />
      </div>

      {/* Mobile Sticky Endorsement Bar (Fitts's Law: Primary action pinned directly in mobile thumb zone) */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/98 backdrop-blur-md border-t border-slate-200 px-4 py-2.5 shadow-2xl flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={handleOpenMeTooDialog}
          aria-pressed={isAlreadyEndorsed}
          className={`flex-1 min-h-[46px] rounded-xl text-xs font-black inline-flex items-center justify-center gap-2 shadow-md transition ${
            isAlreadyEndorsed
              ? "bg-emerald-700 text-white"
              : "von-restorff-primary text-white"
          }`}
        >
          <Heart size={16} className={isAlreadyEndorsed ? "fill-white" : "fill-white/80"} />
          <span>
            {isAlreadyEndorsed
              ? lang === "gu"
                ? `ટેકો નોંધાયો (${currentCount})`
                : `Endorsed (${currentCount})`
              : lang === "gu"
              ? `મને પણ આ સમસ્યા છે (${currentCount})`
              : `Me Too (${currentCount})`}
          </span>
        </button>

        <button
          type="button"
          onClick={shareOnWhatsApp}
          className="btn-secondary min-h-[46px] px-3.5 text-xs font-bold shrink-0 inline-flex items-center gap-1.5"
          aria-label={lang === "gu" ? "WhatsApp પર શેર કરો" : "Share on WhatsApp"}
        >
          <Share2 size={16} className="text-emerald-700" />
          <span className="hidden sm:inline">WhatsApp</span>
        </button>
      </div>

      {/* SWAGAT Modal */}
      <SwagatModal
        problem={isSwagatOpen ? problem : null}
        onClose={() => setIsSwagatOpen(false)}
      />

      {/* Photo Enlarge Modal */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs"
          onClick={() => setSelectedPhoto(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="max-w-3xl w-full bg-white rounded-2xl overflow-hidden p-2">
            <img src={selectedPhoto} alt="Evidence preview" className="w-full max-h-[80vh] object-contain rounded-xl" loading="lazy" decoding="async" />
            <div className="p-3 text-right">
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                className="btn-secondary text-xs px-4 py-1.5"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Me Too Endorsement Modal */}
      {showMeTooDialog && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md bg-white rounded-3xl p-6 sm:p-7 shadow-2xl border border-slate-200 animate-toast-spring">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-orange-50 text-orange-700">
                <Heart size={22} className="fill-orange-600" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-slate-900">
                  {lang === "gu" ? "મને પણ આ સમસ્યા અસર કરે છે" : "Add Your Endorsement"}
                </h3>
                <p className="text-[11px] text-slate-500">
                  {lang === "gu" ? "વેજાગામ નાગરિક સમર્થન નોંધણી" : "Vejagam Resident Endorsement"}
                </p>
              </div>
            </div>

            <form onSubmit={handleMeTooSubmit} className="space-y-4">
              {meTooError && (
                <div
                  role="alert"
                  className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold"
                >
                  {meTooError}
                </div>
              )}

              <div>
                <label htmlFor="metoo-phone" className="block text-xs font-bold text-slate-700 mb-1">
                  {lang === "gu" ? "તમારો મોબાઈલ નંબર" : "Your Mobile Phone Number"}
                </label>
                <input
                  id="metoo-phone"
                  type="tel"
                  required
                  value={phoneInput}
                  onChange={(e) => {
                    setPhoneInput(e.target.value);
                    if (meTooError) setMeTooError(null);
                  }}
                  placeholder="98XXXXXXXX"
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-600 focus:outline-none bg-white font-mono"
                />
                <InlineHint
                  text={t("micro.whyPhone")}
                  className="mt-2 w-full"
                />
              </div>

              <div className="flex items-start gap-2 pt-1">
                <input
                  type="checkbox"
                  id="metoo-consent"
                  checked={consentChecked}
                  onChange={(e) => {
                    setConsentChecked(e.target.checked);
                    if (meTooError) setMeTooError(null);
                  }}
                  className="mt-1 w-4 h-4 text-orange-600 rounded"
                />
                <label htmlFor="metoo-consent" className="text-xs text-slate-600 leading-snug">
                  {lang === "gu"
                    ? "હું વેજાગામનો રહીશ છું અને આ રજૂઆત સાથે સંમત છું. (DPDP Act 2023 મુજબ મારો ડેટા સુરક્ષિત રહેશે)."
                    : "I am a local resident agreeing to this grievance. My data is protected under the DPDP Act 2023."}
                </label>
              </div>

              <div className="flex gap-2 pt-2 justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setMeTooError(null);
                    setShowMeTooDialog(false);
                  }}
                  className="btn-secondary text-xs px-4 py-2"
                >
                  {lang === "gu" ? "રદ કરો" : "Cancel"}
                </button>
                <button
                  type="submit"
                  disabled={!consentChecked || !phoneInput.trim()}
                  className="btn-primary text-xs px-5 py-2 disabled:opacity-50"
                >
                  {lang === "gu" ? "ટેકો નોંધાવો" : "Confirm Endorsement"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
