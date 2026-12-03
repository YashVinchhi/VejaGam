import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import {
  MapPin,
  AlertCircle,
  CheckCircle2,
  Heart,
  Wrench,
  Handshake,
  DoorOpen,
  ShieldCheck,
  ArrowRight,
  TrendingUp,
  ChevronRight,
  CheckCheck,
} from "lucide-react";
import { villageStats, projects, updates, beforeAfterItems } from "../data";
import {
  getGrievanceStatistics,
  subscribeToGrievanceUpdates,
} from "../data/grievanceService";
import { useOnlineStatus } from "../hooks/useOnlineStatus";
import type { Project } from "../types";
import { ProjectCard } from "../components/shared/ProjectCard";
import { ProjectPackModal } from "../components/shared/ProjectPackModal";
import { TextToSpeechButton } from "../components/shared/TextToSpeechButton";
import { PageHelpButton } from "../components/shared/PageHelpButton";
import { TrackComplaintBar } from "../components/shared/TrackComplaintBar";

export const HomePage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language as "gu" | "en";

  const isOnline = useOnlineStatus();
  const [activePackProject, setActivePackProject] = useState<Project | null>(null);
  const [stats, setStats] = useState(() => getGrievanceStatistics());

  useEffect(() => {
    const syncStats = () => setStats(getGrievanceStatistics());
    syncStats();
    return subscribeToGrievanceUpdates(syncStats);
  }, []);

  const progressCounts = {
    reported: stats.statusCounts.reported,
    filed: stats.statusCounts.filed,
    inProgress: stats.inProgressCases,
    resolved: stats.resolvedCases,
  };

  const top3Projects = projects.slice(0, 3);
  const showcaseBeforeAfter = beforeAfterItems[0];
  const latestUpdates = [...updates]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);

  const waysToHelp = [
    {
      icon: <Heart className="w-5 h-5 text-rose-600" />,
      title: t("home.fundProject"),
      desc: t("home.fundProjectDesc"),
      badge: lang === "gu" ? "ભંડોળ સહયોગ" : "Direct Funding",
      link: "/help",
    },
    {
      icon: <Wrench className="w-5 h-5 text-sky-600" />,
      title: t("home.giveSkills"),
      desc: t("home.giveSkillsDesc"),
      badge: lang === "gu" ? "સ્વયંસેવક" : "Volunteer Skills",
      link: "/help",
    },
    {
      icon: <Handshake className="w-5 h-5 text-emerald-700" />,
      title: t("home.partnerUp"),
      desc: t("home.partnerUpDesc"),
      badge: lang === "gu" ? "NGO / CSR" : "Institutional CSR",
      link: "/help",
    },
    {
      icon: <DoorOpen className="w-5 h-5 text-amber-700" />,
      title: t("home.openDoor"),
      desc: t("home.openDoorDesc"),
      badge: lang === "gu" ? "નેટવર્કિંગ" : "Strategic Access",
      link: "/help",
    },
  ];

  const heroIntroText =
    lang === "gu"
      ? "વેજાગામ (રાજકોટ તાલુકો) નું સામુદાયિક નાગરિક પોર્ટલ. પુરાવા સાથે સમસ્યા નોંધાવો, તલાટી અને પંચાયતની કાર્યવાહી તપાસો, અને ગામ વિકાસમાં સહયોગી બનો."
      : "Community citizen platform for Vejagam (Rajkot Taluka). Report community issues with photo evidence, track official Panchayat progress, and back local projects.";

  return (
    <div className="space-y-0">
      {/* ─── 1. PM Surya Ghar Style Scheme Banner & Quick Action Hero ─── */}
      <section className="bg-gradient-to-b from-[#0b2545] via-[#0d315d] to-[#07192f] text-white pt-8 pb-12 px-4 border-b-4 border-amber-500 relative">
        {/* Subtle background solar-pattern texture overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

        <div className="max-w-[1720px] mx-auto relative z-10 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-8">
            {/* Left 7 Cols: Official Scheme Title & Mission Promise */}
            <div className="lg:col-span-7 space-y-4 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-amber-500/20 text-amber-300 text-xs font-bold border border-amber-400/30">
                <MapPin size={13} className="text-amber-400 shrink-0" />
                <span>
                  {lang === "gu"
                    ? "રાજકોટ તાલુકો, ગુજરાત • અટલ સરોવર અને ૨જા રિંગ રોડ પાસે"
                    : "Rajkot Taluka, Gujarat • Adjacent to Atal Sarovar & 2nd Ring Road"}
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight text-white">
                {lang === "gu" ? (
                  <>
                    વેજાગામ ગ્રામ પંચાયત <br />
                    <span className="text-amber-400">ડિજિટલ નાગરિક સેવા પોર્ટલ</span>
                  </>
                ) : (
                  <>
                    Vejagam Gram Panchayat <br />
                    <span className="text-amber-400">Digital Citizen Portal</span>
                  </>
                )}
              </h1>

              <p className="text-sm sm:text-base text-slate-200 max-w-2xl font-normal leading-relaxed">
                {heroIntroText}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                {/* Von Restorff: Standout primary action */}
                <Link
                  to="/report"
                  className="von-restorff-primary text-xs sm:text-sm font-extrabold py-3.5 px-7 rounded-xl shadow-lg inline-flex items-center gap-2"
                >
                  <AlertCircle size={17} />
                  <span>{t("home.reportBtn")}</span>
                </Link>

                <Link
                  to="/problems"
                  className="bg-white hover:bg-slate-100 text-[#0b2545] text-xs sm:text-sm font-extrabold py-3.5 px-6 rounded-xl border border-white shadow-sm inline-flex items-center gap-2 transition"
                >
                  <span>{lang === "gu" ? "સમસ્યાઓની સ્થિતિ તપાસો" : "Track Grievances"}</span>
                  <ArrowRight size={15} />
                </Link>

                <Link
                  to="/help"
                  className="bg-transparent hover:bg-white/10 text-white text-xs sm:text-sm font-bold py-3.5 px-5 rounded-xl border border-white/30 inline-flex items-center gap-2 transition"
                >
                  <Heart size={15} className="text-rose-400" />
                  <span>{t("home.helpBtn")}</span>
                </Link>

                <TextToSpeechButton text={heroIntroText} lang={lang} size="sm" />
              </div>
            </div>

            {/* Right 5 Cols: Quick Citizen Service Action Box (Like PM Surya Ghar Consumer/Vendor Desk) */}
            <div className="lg:col-span-5 bg-white text-slate-900 rounded-xl p-5 sm:p-6 shadow-xl border-t-4 border-amber-500">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3 mb-4">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-orange-700 block">
                    {lang === "gu" ? "નાગરિક સેવા ડેસ્ક" : "Citizen Service Desk"}
                  </span>
                  <h2 className="text-base sm:text-lg font-black text-[#0b2545]">
                    {lang === "gu" ? "ઝડપી નાગરિક સેવાઓ" : "Quick Citizen Services"}
                  </h2>
                </div>
                <span
                  className={`text-xs font-mono font-bold px-2.5 py-1 rounded border ${
                    isOnline
                      ? "text-emerald-800 bg-emerald-50 border-emerald-200"
                      : "text-amber-900 bg-amber-50 border-amber-300"
                  }`}
                >
                  {isOnline
                    ? lang === "gu"
                      ? "ઓનલાઇન પોર્ટલ"
                      : "Online Portal"
                    : lang === "gu"
                    ? "ઑફલાઇન મોડ"
                    : "Offline Mode"}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4">
                {/* Von Restorff: The primary citizen action is visually isolated from secondary actions */}
                <Link
                  to="/report"
                  className="p-3.5 bg-gradient-to-br from-orange-50 to-amber-50/50 border-2 border-orange-500 rounded-xl text-left transition group shadow-sm ring-1 ring-orange-200 relative"
                >
                  <span className="absolute top-2 right-2 px-1.5 py-0.5 rounded text-[9px] font-black uppercase tracking-wider bg-orange-600 text-white">
                    {lang === "gu" ? "મુખ્ય સેવા" : "Primary"}
                  </span>
                  <div className="w-9 h-9 rounded-lg bg-orange-600 text-white flex items-center justify-center font-bold mb-2 group-hover:scale-105 transition-transform shadow-xs">
                    <AlertCircle size={20} />
                  </div>
                  <span className="text-xs font-black text-slate-900 block group-hover:text-orange-700">
                    {lang === "gu" ? "નવી ફરિયાદ નોંધાવો" : "New Grievance"}
                  </span>
                  <span className="text-[11px] text-slate-600 font-medium">
                    {lang === "gu" ? "ફોટો/જીપીએસ સાથે" : "With Photo & GPS"}
                  </span>
                </Link>

                <Link
                  to="/problems"
                  className="p-3.5 bg-slate-50 hover:bg-sky-50 border border-slate-200 hover:border-sky-300 rounded-xl text-left transition group"
                >
                  <div className="w-9 h-9 rounded-lg bg-sky-100 text-sky-700 flex items-center justify-center font-bold mb-2 group-hover:scale-105 transition-transform">
                    <TrendingUp size={20} />
                  </div>
                  <span className="text-xs font-extrabold text-[#0b2545] block group-hover:text-sky-700">
                    {lang === "gu" ? "કેસ ટ્રેકર" : "Track Status"}
                  </span>
                  <span className="text-[11px] text-slate-500 font-medium">
                    {lang === "gu" ? "૬-તબક્કાની સ્થિતિ" : "6-Stage Pipeline"}
                  </span>
                </Link>

                <Link
                  to="/help"
                  className="p-3 bg-slate-50 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-300 rounded-lg text-left transition group"
                >
                  <div className="w-8 h-8 rounded bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold mb-2 group-hover:scale-105 transition-transform">
                    <Handshake size={18} />
                  </div>
                  <span className="text-xs font-extrabold text-[#0b2545] block group-hover:text-emerald-700">
                    {lang === "gu" ? "CSR / સહયોગ" : "CSR Partner"}
                  </span>
                  <span className="text-[11px] text-slate-500">
                    {lang === "gu" ? "ગામના પ્રોજેક્ટ્સ" : "Capital Projects"}
                  </span>
                </Link>

                <Link
                  to="/about#charter"
                  className="p-3 bg-slate-50 hover:bg-purple-50 border border-slate-200 hover:border-purple-300 rounded-lg text-left transition group"
                >
                  <div className="w-8 h-8 rounded bg-purple-100 text-purple-700 flex items-center justify-center font-bold mb-2 group-hover:scale-105 transition-transform">
                    <ShieldCheck size={18} />
                  </div>
                  <span className="text-xs font-extrabold text-[#0b2545] block group-hover:text-purple-700">
                    {lang === "gu" ? "અધિકારપત્ર" : "Citizen Charter"}
                  </span>
                  <span className="text-[11px] text-slate-500">
                    {lang === "gu" ? "SLA સમયમર્યાદા" : "Service Timelines"}
                  </span>
                </Link>
              </div>

              <div className="mb-4 p-3 bg-slate-50 rounded-lg border border-slate-200">
                <TrackComplaintBar compact />
              </div>

              <div className="p-2.5 bg-amber-50 rounded border border-amber-200 flex items-center justify-between text-xs text-amber-950 font-medium">
                <span>{lang === "gu" ? "તાલાટી કચેરી સમય: ૧૦:૦૦ AM - ૫:૦૦ PM" : "Panchayat Hours: 10:00 AM - 5:00 PM"}</span>
                <Link to="/about" className="font-bold text-orange-700 hover:underline">
                  {lang === "gu" ? "સંપર્ક →" : "Contact →"}
                </Link>
              </div>
            </div>
          </div>

          {/* Grievance Statistics (Dynamic) & Estimated Village Profile Baseline */}
          <div className="bg-[#07192f] border border-white/10 rounded-xl p-4 sm:p-5 text-left">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3 mb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400" aria-hidden="true" />
                {lang === "gu"
                  ? "સ્થાનિક પોર્ટલ આંકડા અને ગામ બેઝલાઇન"
                  : "Portal Grievance Metrics & Estimated Village Baseline"}
              </span>
              <span className="text-[11px] font-mono text-slate-300">
                {lang === "gu"
                  ? `ગામ પ્રોફાઇલ: અંદાજિત બેઝલાઇન (${villageStats.asOfDate}) • કેસ ગણતરી: લાઇવ સ્થાનિક લોગ`
                  : `Village profile: estimated baseline (${villageStats.asOfDate}) • Case counts: live local log`}
              </span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-3 bg-white/5 rounded-lg border border-white/10">
                <span className="text-[11px] font-semibold text-slate-300 uppercase block">
                  {lang === "gu" ? "અંદાજિત વસ્તી / પરિવારો" : "Est. Population / HH (Baseline)"}
                </span>
                <span className="text-2xl sm:text-3xl font-black text-white font-mono mt-1 block">
                  ~{villageStats.population.toLocaleString()}
                </span>
                <span className="text-[11px] text-slate-300 mt-0.5 block">
                  ~{villageStats.households} {lang === "gu" ? "અંદાજિત પરિવારો (વસ્તી ગણતરી/સર્વે)" : "Est. Households (Baseline Survey)"}
                </span>
              </div>

              <div className="p-3 bg-white/5 rounded-lg border border-white/10">
                <span className="text-[11px] font-semibold text-slate-300 uppercase block">
                  {lang === "gu" ? "ખુલ્લી સમસ્યાઓ" : "Open Grievances"}
                </span>
                <span className="text-2xl sm:text-3xl font-black text-amber-400 font-mono mt-1 block">
                  {stats.openCases}
                </span>
                <span className="text-[11px] text-amber-200/90 mt-0.5 block">
                  {lang === "gu" ? `કુલ ${stats.totalCases} નોંધાયેલા કેસમાંથી` : `Out of ${stats.totalCases} logged cases`}
                </span>
              </div>

              <div className="p-3 bg-white/5 rounded-lg border border-white/10">
                <span className="text-[11px] font-semibold text-slate-300 uppercase block">
                  {lang === "gu" ? "ઉકેલાયેલ કેસ (લોગ)" : "Marked Resolved (Portal Log)"}
                </span>
                <span className="text-2xl sm:text-3xl font-black text-emerald-400 font-mono mt-1 block">
                  {stats.resolvedCases}
                </span>
                <span className="text-[11px] text-emerald-200/90 mt-0.5 block">
                  {lang === "gu" ? "સ્થાનિક કેસ સ્થિતિ મુજબ (બિન-પ્રમાણિત)" : "From local portal log (unverified externally)"}
                </span>
              </div>

              <div className="p-3 bg-white/5 rounded-lg border border-white/10">
                <span className="text-[11px] font-semibold text-slate-300 uppercase block">
                  {lang === "gu" ? "કુલ નાગરિક ટેકો ('મને પણ')" : "Total Community Support"}
                </span>
                <span className="text-2xl sm:text-3xl font-black text-white font-mono mt-1 block">
                  {stats.totalEndorsements}
                </span>
                <span className="text-[11px] text-slate-300 mt-0.5 block">
                  {lang === "gu" ? "તમામ કેસમાં કુલ 'મને પણ' નોંધણી" : "Aggregate 'Me Too' counts across cases"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2. Top 3 Priority Needs Strip ─── */}
      <section className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-black uppercase tracking-wider text-saffron-700">
                {lang === "gu" ? "તાત્કાલિક સહાય પ્રોજેક્ટ્સ" : "Top 3 Priority Capital Needs"}
              </span>
              <PageHelpButton
                title={lang === "gu" ? "પ્રોજેક્ટ માહિતી" : "Project Packs Explained"}
                description={
                  lang === "gu"
                    ? "આ પ્રોજેક્ટ પેક નમૂનારૂપ અંદાજિત બજેટ અને લાભાર્થી સંખ્યાના આધારે તૈયાર કરેલ છે."
                    : "Illustrative project templates complete with estimated budgets and beneficiary estimates (unverified sample data)."
                }
              />
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
              {t("home.topNeeds")}
            </h2>
          </div>
          <Link
            to="/help"
            className="text-xs sm:text-sm font-bold text-saffron-700 hover:text-saffron-800 inline-flex items-center gap-1"
          >
            <span>{t("home.seeHelp")}</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {top3Projects.map((p) => (
            <ProjectCard
              key={p.id}
              project={p}
              onOpenPack={(proj) => setActivePackProject(proj)}
            />
          ))}
        </div>
      </section>

      {/* ─── 3. Six-Stage Grievance Pipeline & Public Ledger Strip ─── */}
      <section className="bg-slate-100/70 border-y border-slate-200/80 py-12 px-4">
        <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-slate-600 block">
                {lang === "gu" ? "પારદર્શક નિવારણ પ્રક્રિયા" : "Public Redressal Lifecycle"}
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                {lang === "gu" ? "૬-તબક્કાની સમસ્યા ટ્રેકિંગ પ્રણાલી" : "6-Stage Transparent Resolution Pipeline"}
              </h2>
            </div>
            <Link
              to="/problems"
              className="text-xs font-bold text-slate-700 hover:text-slate-900 hidden sm:inline-flex items-center gap-1"
            >
              <span>{lang === "gu" ? "બધા કેસ જુઓ" : "All Cases"}</span>
              <ArrowRight size={13} />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bento-card p-4 text-center">
              <span className="text-[11px] font-bold text-slate-500 uppercase block">{t("home.reported")}</span>
              <span className="text-2xl font-black text-slate-800 font-mono mt-1 block">
                {progressCounts.reported}
              </span>
              <span className="text-[11px] text-slate-500 mt-1 block">
                {lang === "gu" ? "નાગરિક નોંધણી" : "Initial Filing"}
              </span>
            </div>

            <div className="bento-card p-4 text-center">
              <span className="text-[11px] font-bold text-slate-500 uppercase block">{t("home.inProgress")}</span>
              <span className="text-2xl font-black text-sky-800 font-mono mt-1 block">
                {progressCounts.inProgress}
              </span>
              <span className="text-[11px] text-sky-700 mt-1 block">
                {lang === "gu" ? "ચકાસણી / મંજૂરી" : "Audit & Funding"}
              </span>
            </div>

            <div className="bento-card p-4 text-center">
              <span className="text-[11px] font-bold text-slate-500 uppercase block">{t("home.filed")}</span>
              <span className="text-2xl font-black text-orange-800 font-mono mt-1 block">
                {progressCounts.filed}
              </span>
              <span className="text-[11px] text-orange-700 mt-1 block">
                {lang === "gu" ? "સરકારી આવેદન" : "Govt Filing"}
              </span>
            </div>

            <div className="bento-card p-4 text-center">
              <span className="text-[11px] font-bold text-slate-600 uppercase block">{t("home.resolved")}</span>
              <span className="text-2xl font-black text-emerald-800 font-mono mt-1 block">
                {progressCounts.resolved}
              </span>
              <span className="text-[11px] text-emerald-700 mt-1 block">
                {lang === "gu" ? "પોર્ટલ લોગ મુજબ ઉકેલ" : "Marked Resolved"}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 4. Resolved-This-Month / Before-After Showcase ─── */}
      {showcaseBeforeAfter && (
        <section className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="bento-card overflow-hidden border border-slate-200">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200 mb-3">
                    <CheckCheck size={14} className="text-emerald-700" />
                    <span>
                      {lang === "gu"
                        ? "નમૂનારૂપ ઉકેલિત કેસ દૃષ્ટાંત (બેઝલાઇન)"
                        : "Sample Resolution Showcase (Baseline Illustrative)"}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 mb-3">
                    {showcaseBeforeAfter.title[lang]}
                  </h3>
                  <div className="space-y-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                      <span className="font-bold text-rose-700 block mb-0.5">
                        {lang === "gu" ? "પહેલાંની સ્થિતિ:" : "Before:"}
                      </span>
                      <p>{showcaseBeforeAfter.beforeDesc[lang]}</p>
                    </div>
                    <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200">
                      <span className="font-bold text-emerald-800 block mb-0.5">
                        {lang === "gu" ? "પછીનો સુધારો:" : "After:"}
                      </span>
                      <p>{showcaseBeforeAfter.afterDesc[lang]}</p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-medium">
                  <span>{lang === "gu" ? `લાભાર્થી: ${showcaseBeforeAfter.beneficiaries} ગ્રામજનો` : `Beneficiaries: ${showcaseBeforeAfter.beneficiaries} residents`}</span>
                  <Link to="/impact" className="font-bold text-orange-700 hover:underline">
                    {lang === "gu" ? "પારદર્શિતા લેજર જુઓ →" : "View Transparency Ledger →"}
                  </Link>
                </div>
              </div>

              {/* Photos Comparison */}
              <div className="grid grid-cols-2 bg-slate-100 p-4 gap-2">
                <div className="relative rounded-xl overflow-hidden aspect-4/3 bg-slate-200">
                  <img
                    src={showcaseBeforeAfter.beforeImage}
                    alt="Before condition"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <span className="absolute top-2 left-2 bg-slate-900/80 text-white text-[10px] font-bold px-2 py-0.5 rounded">
                    {t("impact.before")}
                  </span>
                </div>
                <div className="relative rounded-xl overflow-hidden aspect-4/3 bg-slate-200">
                  <img
                    src={showcaseBeforeAfter.afterImage}
                    alt="After condition resolved"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <span className="absolute top-2 left-2 bg-emerald-700 text-white text-[10px] font-bold px-2 py-0.5 rounded">
                    {t("impact.after")}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ─── 5. Village in 60 Seconds Story Block ─── */}
      <section className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bento-card p-6 sm:p-8 bg-gradient-to-br from-white to-amber-50/30 border border-slate-200">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-xs font-black uppercase tracking-wider text-saffron-700 block mb-1">
                {lang === "gu" ? "૬૦ સેકન્ડમાં વેજાગામ" : "Village in 60 Seconds"}
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 mb-3">
                {t("home.villageStory")}
              </h2>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
                {t("home.villageStoryText")}
              </p>
              <div className="mt-4 flex items-center gap-3">
                <TextToSpeechButton text={t("home.villageStoryText")} lang={lang} size="sm" />
                <Link
                  to="/village"
                  className="text-xs font-bold text-slate-800 hover:text-orange-700 hover:underline"
                >
                  {lang === "gu" ? "સંપૂર્ણ પરિચય વાંચો →" : "Read full history →"}
                </Link>
              </div>
            </div>

            <div className="shrink-0 p-5 bg-white rounded-2xl border border-slate-200 text-center max-w-xs shadow-2xs">
              <span className="text-[11px] font-bold text-slate-500 uppercase block mb-1">
                {lang === "gu" ? "વિશ્વાસ અને પારદર્શિતા" : "Trust Signals"}
              </span>
              <div className="space-y-2 text-xs font-medium text-slate-700 text-left">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-emerald-600 shrink-0" />
                  <span>{t("home.panchayatEndorsed")}</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-emerald-600 shrink-0" />
                  <span>{t("home.runBy")}</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-emerald-600 shrink-0" />
                  <span>{t("home.fundsHandled")}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 6. 4 Ways to Help Grid ─── */}
      <section className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-xs font-black uppercase tracking-wider text-saffron-700 block mb-1">
            {lang === "gu" ? "સહભાગિતાના માર્ગો" : "Actionable Civic Support"}
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
            {t("home.waysToHelp")}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {waysToHelp.map((w, idx) => (
            <Link
              key={idx}
              to={w.link}
              className="bento-card p-5 sm:p-6 flex flex-col justify-between hover:border-orange-300 transition group text-left"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2.5 bg-slate-100 rounded-xl group-hover:bg-orange-50 transition">
                    {w.icon}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-700 px-2 py-0.5 rounded-full">
                    {w.badge}
                  </span>
                </div>
                <h3 className="text-sm sm:text-base font-extrabold text-slate-900 group-hover:text-orange-700 transition mb-1">
                  {w.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  {w.desc}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 text-xs font-bold text-saffron-700 flex items-center justify-between">
                <span>{lang === "gu" ? "વિગતો જુઓ" : "Explore"}</span>
                <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ─── 7. Latest Updates Strip ─── */}
      <section className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl sm:text-2xl font-black text-slate-900">
            {t("home.latestUpdates")}
          </h2>
          <Link
            to="/updates"
            className="text-xs font-bold text-saffron-700 hover:underline flex items-center gap-1"
          >
            <span>{t("home.viewAllUpdates")}</span>
            <ArrowRight size={13} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {latestUpdates.map((u) => (
            <div key={u.id} className="bento-card p-5 border border-slate-200">
              <span className="text-[10px] font-bold text-slate-500 uppercase block mb-1">
                {u.date}
              </span>
              <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
                {u.text[lang]}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Project Pack Modal */}
      <ProjectPackModal
        project={activePackProject}
        onClose={() => setActivePackProject(null)}
      />
    </div>
  );
};
