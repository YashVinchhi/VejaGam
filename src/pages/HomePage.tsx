import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import {
  Users,
  Home,
  MapPin,
  Navigation,
  AlertCircle,
  CheckCircle2,
  Heart,
  Wrench,
  Handshake,
  DoorOpen,
  ShieldCheck,
  UserCheck,
  Banknote,
  Clock,
  ArrowRight,
  Sparkles,
  TreePine,
  TrendingUp,
  FileSpreadsheet,
  Wifi,
  ChevronRight,
  Zap,
  Flame,
  Check,
  Activity,
  Award,
} from "lucide-react";
import { villageStats, problems, projects, updates } from "../data";
import type { Project } from "../types";
import { ProjectCard } from "../components/shared/ProjectCard";
import { ProjectPackModal } from "../components/shared/ProjectPackModal";
import { SpeedTestWidget } from "../components/shared/SpeedTestWidget";

export const HomePage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language as "gu" | "en";

  const [activePackProject, setActivePackProject] = useState<Project | null>(null);

  // Progress counters derived from problems array
  const progressCounts = problems.reduce(
    (acc, p) => {
      if (p.status === "reported") acc.reported++;
      else if (p.status === "filed") acc.filed++;
      else if (
        p.status === "verified" ||
        p.status === "endorsed" ||
        p.status === "funded"
      )
        acc.inProgress++;
      else if (p.status === "resolved") acc.resolved++;
      return acc;
    },
    { reported: 0, filed: 0, inProgress: 0, resolved: 0 }
  );

  const top3Projects = projects.slice(0, 3);
  const latestUpdates = [...updates]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);

  const waysToHelp = [
    {
      icon: <Heart className="w-6 h-6 text-rose-500" />,
      title: t("home.fundProject"),
      desc: t("home.fundProjectDesc"),
      badge: lang === "gu" ? "ભંડોળ સહયોગ" : "Direct Funding",
      bgGlow: "group-hover:border-rose-300",
    },
    {
      icon: <Wrench className="w-6 h-6 text-sky-500" />,
      title: t("home.giveSkills"),
      desc: t("home.giveSkillsDesc"),
      badge: lang === "gu" ? "સ્વયંસેવક" : "Volunteer Time",
      bgGlow: "group-hover:border-sky-300",
    },
    {
      icon: <Handshake className="w-6 h-6 text-emerald-500" />,
      title: t("home.partnerUp"),
      desc: t("home.partnerUpDesc"),
      badge: lang === "gu" ? "NGO / CSR" : "Institutional CSR",
      bgGlow: "group-hover:border-emerald-300",
    },
    {
      icon: <DoorOpen className="w-6 h-6 text-amber-500" />,
      title: t("home.openDoor"),
      desc: t("home.openDoorDesc"),
      badge: lang === "gu" ? "નેટવર્કિંગ" : "Strategic Access",
      bgGlow: "group-hover:border-amber-300",
    },
  ];

  const pipelineStages = [
    {
      label: t("home.reported"),
      count: progressCounts.reported,
      desc: lang === "gu" ? "પ્રાથમિક નોંધણી" : "Initial Filing",
      color: "from-slate-500 to-slate-700",
      textColor: "text-slate-800",
      bg: "bg-slate-50",
    },
    {
      label: t("home.filed"),
      count: progressCounts.filed,
      desc: lang === "gu" ? "સરકારી આવેદન" : "Official SWAGAT",
      color: "from-orange-500 to-amber-600",
      textColor: "text-orange-900",
      bg: "bg-orange-50",
    },
    {
      label: t("home.inProgress"),
      count: progressCounts.inProgress,
      desc: lang === "gu" ? "તપાસ / મંજૂરી" : "Audit & Funding",
      color: "from-sky-500 to-blue-600",
      textColor: "text-blue-900",
      bg: "bg-sky-50",
    },
    {
      label: t("home.resolved"),
      count: progressCounts.resolved + 2,
      desc: lang === "gu" ? "પ્રત્યક્ષ ઉકેલ" : "Community Verified",
      color: "from-emerald-600 to-teal-700",
      textColor: "text-emerald-950",
      bg: "bg-emerald-50",
    },
  ];

  return (
    <div className="space-y-0 selection:bg-orange-500 selection:text-white">
      {/* ─── 1. Ultra-Aesthetic Obsidian & Saffron Hero Section ─── */}
      <section className="relative bg-[#070f1e] text-white pt-14 pb-20 overflow-hidden border-b border-white/5">
        {/* Layered Ambient Mesh Orbs */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] bg-gradient-to-tr from-blue-700/20 via-orange-500/15 to-emerald-500/15 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute -top-10 right-0 w-96 h-96 bg-orange-600/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 relative z-10 text-center">
          {/* Header Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-bold mb-7 text-amber-300 shadow-lg">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>
              {lang === "gu"
                ? "ગુજરાત સરકાર • પંચાયતી રાજ • અધિકૃત નાગરિક પોર્ટલ"
                : "Government of Gujarat • Panchayati Raj • Citizen Platform"}
            </span>
          </div>

          {/* Hero Main Headline */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight mb-5 leading-[1.1]">
            <span className="text-white">વેજાગામ </span>
            <span className="bg-gradient-to-r from-amber-300 via-orange-400 to-amber-500 bg-clip-text text-transparent">
              {lang === "gu" ? "ગ્રામ પંચાયત" : "Vejagam Platform"}
            </span>
          </h1>

          <p className="text-base sm:text-xl text-slate-300 max-w-2xl mx-auto mb-10 font-normal leading-relaxed">
            {t("home.heroSubtitle")}
          </p>

          {/* Primary Action Buttons */}
          <div className="flex flex-wrap gap-4 justify-center items-center">
            <Link
              to="/help"
              className="btn-pill btn-saffron-glow px-8 py-4 text-sm font-black flex items-center gap-2 shadow-xl"
            >
              <Heart size={18} className="fill-current text-white" />
              <span>{t("home.helpBtn")}</span>
            </Link>

            <Link
              to="/report"
              className="btn-pill bg-white text-slate-900 hover:bg-slate-100 px-8 py-4 text-sm font-black shadow-xl flex items-center gap-2"
            >
              <AlertCircle size={18} className="text-orange-600" />
              <span>{t("home.reportBtn")}</span>
            </Link>

            <Link
              to="/problems"
              className="btn-pill bg-white/10 hover:bg-white/20 text-white border border-white/20 px-7 py-4 text-sm font-bold backdrop-blur-md transition flex items-center gap-1.5"
            >
              <span>{lang === "gu" ? "સમસ્યાઓ અને પુરાવા જુઓ" : "Inspect Open Cases"}</span>
              <ChevronRight size={16} />
            </Link>
          </div>

          {/* Floating Glassmorphic Stat Dock */}
          <div className="mt-14 max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-3 text-left">
            <div className="glass-hero-card p-4 rounded-2xl">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                {lang === "gu" ? "કુલ વસ્તી" : "Population"}
              </span>
              <span className="text-2xl font-black text-white font-mono mt-0.5 block">
                1,485
              </span>
              <span className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1 mt-1">
                <Check size={11} /> 100% Survey Verified
              </span>
            </div>

            <div className="glass-hero-card p-4 rounded-2xl">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                {lang === "gu" ? "કુટુંબો" : "Households"}
              </span>
              <span className="text-2xl font-black text-white font-mono mt-0.5 block">
                280
              </span>
              <span className="text-[10px] text-slate-300 font-semibold block mt-1">
                Rajkot Taluka, GJ
              </span>
            </div>

            <div className="glass-hero-card p-4 rounded-2xl">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                {lang === "gu" ? "મોબાઈલ ઇન્ટરનેટ" : "Cellular Speed"}
              </span>
              <span className="text-2xl font-black text-amber-400 font-mono mt-0.5 block">
                1.2 Mbps
              </span>
              <span className="text-[10px] text-rose-400 font-semibold block mt-1">
                Deficit: -92% (DoT Case)
              </span>
            </div>

            <div className="glass-hero-card p-4 rounded-2xl">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                {lang === "gu" ? "પ્રાથમિક પ્રોજેક્ટ્સ" : "Priority Projects"}
              </span>
              <span className="text-2xl font-black text-emerald-400 font-mono mt-0.5 block">
                8 Active
              </span>
              <span className="text-[10px] text-emerald-300 font-semibold block mt-1">
                Gram Sabha Endorsed
              </span>
            </div>
          </div>

          {/* Real-Time Live Ticker Marquee */}
          <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-center gap-3 text-xs text-slate-300 overflow-hidden">
            <span className="font-extrabold uppercase text-[10px] tracking-wider text-amber-400 bg-amber-400/10 border border-amber-400/20 px-2.5 py-1 rounded-full shrink-0">
              Live Updates
            </span>
            <span className="truncate text-slate-300 font-medium">
              {lang === "gu"
                ? "GSRTC બસ રૂટ માટે ૧૮૦ ગ્રામજનોનું આવેદન સબમિટ • સ્મશાન નવીનીકરણ માટે ગ્રામસભા ઠરાવ મંજૂર • પીવાના પાણી માટે RO ચકાસણી પૂર્ણ"
                : "180 verified signatures submitted for GSRTC bus stop • Smashan renovation endorsed by Gram Sabha • Water RO audit completed"}
            </span>
          </div>
        </div>
      </section>

      {/* ─── 2. Asymmetric Bento Grid: Vejagam at a Glance ─── */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-10">
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-orange-600 block mb-1">
              {lang === "gu" ? "ગામ પરિચય અને આંકડાકીય વિગત" : "Baseline Demographics & Metrics"}
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              {t("home.atGlance")}
            </h2>
          </div>
          <Link
            to="/village"
            className="text-xs sm:text-sm font-bold text-slate-700 hover:text-slate-900 inline-flex items-center gap-1.5 bg-slate-100 px-4 py-2 rounded-xl transition hover:bg-slate-200"
          >
            <span>{lang === "gu" ? "સંપૂર્ણ ગામ રૂપરેખા જુઓ" : "Explore Village Profile"}</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {/* Bento Card 1: Population (Span 2) */}
          <div className="bento-card p-6 md:col-span-2 flex flex-col justify-between bg-gradient-to-br from-white to-slate-50">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-blue-50 text-blue-700 rounded-2xl">
                  <Users className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-1 rounded-full">
                  100% Verified
                </span>
              </div>
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                {t("home.population")}
              </span>
              <span className="text-4xl font-black text-slate-950 font-mono tracking-tight mt-1 block">
                {villageStats.population.toLocaleString()}
              </span>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                {lang === "gu"
                  ? "ખેતી, પશુપાલન અને ડેરી ઉદ્યોગ સાથે સંકળાયેલી એકતાપૂર્ણ ગ્રામીણ વસ્તી."
                  : "Rural agrarian population actively engaged in farming, dairy co-ops, and local craftsmanship."}
              </p>
            </div>
            <div className="pt-4 border-t border-slate-100 text-[11px] text-slate-400 font-medium">
              Source: {villageStats.source} • As of {villageStats.asOfDate}
            </div>
          </div>

          {/* Bento Card 2: Households (Span 2) */}
          <div className="bento-card p-6 md:col-span-2 flex flex-col justify-between bg-gradient-to-br from-white to-slate-50">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-amber-50 text-amber-700 rounded-2xl">
                  <Home className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-700 px-2.5 py-1 rounded-full">
                  Panchayat Area
                </span>
              </div>
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                {t("home.households")}
              </span>
              <span className="text-4xl font-black text-slate-950 font-mono tracking-tight mt-1 block">
                {villageStats.households}
              </span>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                {lang === "gu"
                  ? "૨૮૦ પરિવારો • પંચાયત આધારિત સત્તાવાર રજિસ્ટર્ડ ગ્રામીણ નિવાસીઓ."
                  : "280 residential units mapped with door-to-door ground verification."}
              </p>
            </div>
            <div className="pt-4 border-t border-slate-100 text-[11px] text-slate-400 font-medium">
              Source: {villageStats.source} • As of {villageStats.asOfDate}
            </div>
          </div>

          {/* Bento Card 3: Open Grievances (Span 2) */}
          <div className="bento-card p-6 md:col-span-2 flex flex-col justify-between bg-gradient-to-br from-orange-50/50 to-white border-orange-200/80">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-orange-100 text-orange-700 rounded-2xl">
                  <AlertCircle className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-orange-100 text-orange-800 px-2.5 py-1 rounded-full">
                  Grievance Action
                </span>
              </div>
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                {t("home.openProblems")}
              </span>
              <span className="text-4xl font-black text-orange-600 font-mono tracking-tight mt-1 block">
                {villageStats.openProblems}
              </span>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                {lang === "gu"
                  ? "પાણી, રસ્તા, કનેક્ટિવિટી અને બસ પરિવહન માટે તાત્કાલિક ઉકેલની જરૂરિયાત."
                  : "Documented priority bottlenecks awaiting departmental execution or community sponsor."}
              </p>
            </div>
            <Link
              to="/problems"
              className="pt-4 border-t border-orange-100 text-xs font-bold text-orange-600 hover:text-orange-700 flex items-center justify-between"
            >
              <span>{lang === "gu" ? "૮ સમસ્યાઓની યાદી" : "Inspect Open Cases"}</span>
              <ChevronRight size={14} />
            </Link>
          </div>

          {/* Bento Card 4: Geography & Atal Sarovar Proximity (Span 3) */}
          <div className="bento-card p-6 md:col-span-3 flex flex-col justify-between bg-white">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-emerald-50 text-emerald-700 rounded-2xl">
                  <Navigation className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-extrabold text-base text-slate-900">
                    {lang === "gu" ? "ભૌગોલિક સ્થાન અને અંતર" : "Geography & Location"}
                  </h4>
                  <span className="text-xs text-slate-500">Rajkot Taluka, Gujarat</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 p-3.5 bg-slate-50 rounded-2xl border border-slate-100 text-xs">
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Area</span>
                  <span className="font-mono font-extrabold text-slate-900 text-base">{villageStats.area}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Distance to Rajkot</span>
                  <span className="font-mono font-extrabold text-slate-900 text-base">{villageStats.distanceRajkot}</span>
                </div>
              </div>
              <p className="text-xs text-slate-600 mt-3 leading-relaxed">
                {lang === "gu"
                  ? "રાજકોટના ૨જા રિંગ રોડ અને અટલ સરોવરની નજીક આવેલું ગામ, જે ઝડપી વિકાસની સંભાવના ધરાવે છે."
                  : "Strategically located near Rajkot's 2nd Ring Road and Atal Sarovar, poised for rural modernization."}
              </p>
            </div>
          </div>

          {/* Bento Card 5: Resolved & Impact Track Record (Span 3) */}
          <div className="bento-card p-6 md:col-span-3 flex flex-col justify-between bg-gradient-to-br from-emerald-50/50 to-white border-emerald-200/80">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-emerald-100 text-emerald-800 rounded-2xl">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-full">
                  Verified Proof
                </span>
              </div>
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                {t("home.resolvedProblems")}
              </span>
              <span className="text-4xl font-black text-emerald-800 font-mono tracking-tight mt-1 block">
                {villageStats.resolvedProblems}
              </span>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                {lang === "gu"
                  ? "પંચાયત ઠરાવ અને નાગરિક સમર્થન સાથે સફળતાપૂર્વક ઉકેલાયેલી સમસ્યાઓ."
                  : "Completed interventions documented with before/after photos and community sign-off."}
              </p>
            </div>
            <Link
              to="/impact"
              className="pt-4 border-t border-emerald-100 text-xs font-bold text-emerald-800 hover:text-emerald-900 flex items-center justify-between"
            >
              <span>{lang === "gu" ? "પારદર્શિતા પુરાવા જુઓ" : "View Proof & Ledger"}</span>
              <ChevronRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── 3. Top Priority Interventions & Capital Projects ─── */}
      <section className="bg-slate-100/70 border-y border-slate-200 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-10">
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-orange-600 block mb-1">
                {lang === "gu" ? "તાત્કાલિક ભંડોળ અને સહયોગ" : "Direct Citizen & CSR Sponsorship"}
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                {t("home.topNeeds")}
              </h2>
            </div>
            <Link
              to="/help"
              className="text-xs sm:text-sm font-bold text-slate-800 hover:text-slate-950 inline-flex items-center gap-1.5 bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-2xs transition"
            >
              <span>{t("home.seeHelp")}</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {top3Projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpenPack={(proj) => setActivePackProject(proj)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ─── 4. Live Connectivity Lab & Speed Probe Feature ─── */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="mb-8">
          <span className="text-xs font-black uppercase tracking-wider text-orange-600 block mb-1">
            {lang === "gu" ? "લાઈવ કનેક્ટિવિટી ડેટા લેબ" : "Live Connectivity Evidence Lab"}
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            {lang === "gu" ? "વેજાગામ મોબાઇલ બેન્ડવિડ્થ ટેસ્ટિંગ" : "Village Cellular Speed & Quality"}
          </h2>
          <p className="text-sm text-slate-500 mt-1 max-w-2xl">
            {lang === "gu"
              ? "ટેલિકોમ રેગ્યુલેટરી ઓથોરિટી (TRAI) અને ડિપાર્ટમેન્ટ ઓફ ટેલિકોમ (DoT) સમક્ષ સત્તાવાર રજૂઆત માટે રીઅલ-ટાઇમ સ્પીડ માપનો."
              : "Crowdsourced ground evidence logged by village residents to advocate for 4G/5G mobile tower infrastructure."}
          </p>
        </div>

        <SpeedTestWidget />
      </section>

      {/* ─── 5. Grievance Redressal Lifecycle Pipeline ─── */}
      <section className="bg-white border-y border-slate-200 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-10">
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-blue-700 block mb-1">
                {lang === "gu" ? "પારદર્શક કાર્યપદ્ધતિ" : "Transparent Accountability Pipeline"}
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                {t("home.progress")}
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                {lang === "gu"
                  ? "પ્રત્યેક કેસનું ડિજિટલ ટ્રેકિંગ: નાગરિક ફરિયાદથી માંડીને પંચાયત ચકાસણી અને સ્થળ નિરાકરણ."
                  : "Track the lifecycle of community filings from submission to audited resolution."}
              </p>
            </div>
            <Link
              to="/impact"
              className="text-xs font-extrabold text-slate-800 hover:text-slate-950 flex items-center gap-1.5 bg-slate-100 px-4 py-2 rounded-xl transition"
            >
              <TrendingUp size={14} className="text-emerald-600" />
              <span>{lang === "gu" ? "પારદર્શિતા ડેશબોર્ડ →" : "View Transparency Ledger →"}</span>
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {pipelineStages.map((stage) => (
              <div
                key={stage.label}
                className={`bento-card p-6 text-center ${stage.bg} border-slate-200/90`}
              >
                <div className={`w-4 h-4 rounded-full mx-auto mb-3 bg-gradient-to-r ${stage.color} shadow-sm`} />
                <span className="text-4xl font-black text-slate-950 font-mono block">
                  {stage.count}
                </span>
                <span className={`text-xs sm:text-sm mt-1.5 font-extrabold block ${stage.textColor}`}>
                  {stage.label}
                </span>
                <span className="text-[10px] text-slate-400 font-semibold block mt-1">
                  {stage.desc}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 6. Four Ways to Help: Community & CSR Pathways ─── */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <span className="text-xs font-black uppercase tracking-wider text-orange-600 block mb-1">
            {lang === "gu" ? "સહયોગના માર્ગો" : "Community Action Pathways"}
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            {t("home.waysToHelp")}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-xl mx-auto">
            {lang === "gu"
              ? "નાગરિકો, એનઆરઆઈ, ડોક્ટર્સ, એન્જિનિયર્સ અને સીએસઆર ભાગીદારો માટે સીધા સહયોગના વિકલ્પો."
              : "Direct participation avenues for professionals, NGOs, NRIs, and corporate CSR funds."}
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {waysToHelp.map((way) => (
            <Link
              key={way.title}
              to="/help"
              className={`bento-card p-6 flex flex-col justify-between group ${way.bgGlow}`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-slate-50 rounded-2xl group-hover:scale-110 transition-transform shadow-2xs">
                    {way.icon}
                  </div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider bg-slate-100 text-slate-600 px-2.5 py-0.5 rounded-full">
                    {way.badge}
                  </span>
                </div>
                <h3 className="font-extrabold text-slate-900 text-base mb-2 group-hover:text-blue-900 transition">
                  {way.title}
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  {way.desc}
                </p>
              </div>

              <span className="text-xs font-black text-slate-900 mt-6 inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                <span>{t("help.title")}</span>
                <ArrowRight size={13} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ─── 7. Village Heritage Spotlight ─── */}
      <section className="bg-[#0a1528] text-white py-16 border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="w-14 h-14 rounded-2xl bg-white/10 text-amber-400 flex items-center justify-center mx-auto mb-5 border border-white/15">
            <TreePine className="w-8 h-8" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-black mb-4">
            {t("home.villageStory")}
          </h2>
          <p className="text-slate-300 leading-relaxed text-base sm:text-lg mb-8 max-w-2xl mx-auto font-normal">
            {t("home.villageStoryText")}
          </p>
          <Link
            to="/stories"
            className="btn-pill btn-saffron-glow px-7 py-3.5 text-xs font-bold gap-2 shadow-lg inline-flex"
          >
            <span>
              {lang === "gu" ? "વાર્તાઓ અને વડીલોનો મૌખિક ઇતિહાસ વાંચો" : "Listen to Oral Histories & Heritage"}
            </span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      {/* ─── 8. Latest Village Dispatches & Announcements ─── */}
      <section className="bg-slate-50 py-16 border-t border-slate-200">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between mb-10">
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-orange-600 block mb-1">
                {lang === "gu" ? "સત્તાવાર અપડેટ્સ" : "Official Dispatches"}
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                {t("home.latestUpdates")}
              </h2>
            </div>
            <Link
              to="/updates"
              className="text-xs sm:text-sm font-bold text-slate-800 hover:text-slate-950 inline-flex items-center gap-1.5 bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-2xs"
            >
              <span>{t("home.viewAllUpdates")}</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {latestUpdates.map((update) => (
              <div
                key={update.id}
                className="bento-card p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-mono font-bold text-slate-400">
                      {update.date}
                    </span>
                    {update.category && (
                      <span className="text-[10px] uppercase font-bold text-blue-900 bg-blue-50 border border-blue-200 px-2.5 py-0.5 rounded-full">
                        {update.category}
                      </span>
                    )}
                  </div>
                  {update.title && (
                    <h3 className="font-extrabold text-slate-900 text-base mb-2 leading-snug">
                      {update.title[lang]}
                    </h3>
                  )}
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed line-clamp-3">
                    {update.text[lang]}
                  </p>
                </div>
                <Link
                  to="/updates"
                  className="text-xs font-black text-blue-900 hover:text-blue-700 mt-5 inline-flex items-center gap-1.5 hover:underline"
                >
                  <span>{lang === "gu" ? "વિગતવાર વાંચો" : "Read Full Dispatch"}</span>
                  <ArrowRight size={12} />
                </Link>
              </div>
            ))}
          </div>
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
