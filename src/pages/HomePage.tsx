import React from "react";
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
  FileText,
  Loader2,
  CalendarDays,
  TreePine,
} from "lucide-react";
import { villageStats, problems, projects, updates } from "../data";
import type { BadgeLevel } from "../types";
import { StatCard } from "../components/shared/StatCard";
import { ProjectCard } from "../components/shared/ProjectCard";

export const HomePage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language as "gu" | "en";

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
    { reported: 0, filed: 0, inProgress: 0, resolved: 0 },
  );

  const top3Projects = projects.slice(0, 3);
  const latestUpdates = [...updates]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);

  const waysToHelp = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: t("home.fundProject"),
      desc: t("home.fundProjectDesc"),
    },
    {
      icon: <Wrench className="w-8 h-8" />,
      title: t("home.giveSkills"),
      desc: t("home.giveSkillsDesc"),
    },
    {
      icon: <Handshake className="w-8 h-8" />,
      title: t("home.partnerUp"),
      desc: t("home.partnerUpDesc"),
    },
    {
      icon: <DoorOpen className="w-8 h-8" />,
      title: t("home.openDoor"),
      desc: t("home.openDoorDesc"),
    },
  ];

  const progressItems: { label: string; count: number; color: string }[] = [
    {
      label: t("home.reported"),
      count: progressCounts.reported,
      color: "bg-gray-500",
    },
    {
      label: t("home.filed"),
      count: progressCounts.filed,
      color: "bg-orange-500",
    },
    {
      label: t("home.inProgress"),
      count: progressCounts.inProgress,
      color: "bg-blue-500",
    },
    {
      label: t("home.resolved"),
      count: progressCounts.resolved,
      color: "bg-primary-700",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* ─── 1. Hero ─── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-800 via-primary-700 to-earth-700 text-white">
        {/* Decorative circles */}
        <div className="absolute -top-20 -right-20 w-72 h-72 bg-white/5 rounded-full" />
        <div className="absolute -bottom-16 -left-16 w-56 h-56 bg-white/5 rounded-full" />

        <div className="relative max-w-5xl mx-auto px-4 py-20 sm:py-28 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-1.5 mb-6 text-sm font-medium">
            <TreePine className="w-4 h-4" />
            <span>Rajkot Taluka, Gujarat</span>
          </div>

          <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight mb-4">
            {t("home.heroTitle")}
          </h1>
          <p className="text-lg sm:text-xl text-white/90 max-w-xl mx-auto mb-10 leading-relaxed">
            {t("home.heroSubtitle")}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/help"
              className="inline-flex items-center justify-center gap-2 bg-white text-primary-800 font-semibold text-lg px-8 py-4 rounded-xl shadow-lg hover:bg-primary-50 transition-colors active:scale-95"
            >
              <Heart className="w-5 h-5" />
              {t("home.helpBtn")}
            </Link>
            <Link
              to="/report"
              className="inline-flex items-center justify-center gap-2 bg-white/15 backdrop-blur-sm text-white border border-white/30 font-semibold text-lg px-8 py-4 rounded-xl hover:bg-white/25 transition-colors active:scale-95"
            >
              <AlertCircle className="w-5 h-5" />
              {t("home.reportBtn")}
            </Link>
          </div>
        </div>
      </section>

      {/* ─── 2. At a Glance ─── */}
      <section className="max-w-5xl mx-auto px-4 py-14">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 text-center mb-8">
          {t("home.atGlance")}
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          <StatCard
            label={t("home.population")}
            value={villageStats.population.toLocaleString()}
            icon={<Users className="w-6 h-6" />}
            source={villageStats.source}
            asOf={villageStats.asOfDate}
            sourceLabel={t("home.sourceLabel")}
            asOfLabel={t("home.asOf")}
          />
          <StatCard
            label={t("home.households")}
            value={villageStats.households}
            icon={<Home className="w-6 h-6" />}
            source={villageStats.source}
            asOf={villageStats.asOfDate}
            sourceLabel={t("home.sourceLabel")}
            asOfLabel={t("home.asOf")}
          />
          <StatCard
            label={t("home.area")}
            value={villageStats.area}
            icon={<MapPin className="w-6 h-6" />}
            source={villageStats.source}
            asOf={villageStats.asOfDate}
            sourceLabel={t("home.sourceLabel")}
            asOfLabel={t("home.asOf")}
          />
          <StatCard
            label={t("home.distanceRajkot")}
            value={villageStats.distanceRajkot}
            icon={<Navigation className="w-6 h-6" />}
            source={villageStats.source}
            asOf={villageStats.asOfDate}
            sourceLabel={t("home.sourceLabel")}
            asOfLabel={t("home.asOf")}
          />
          <StatCard
            label={t("home.openProblems")}
            value={villageStats.openProblems}
            icon={<AlertCircle className="w-6 h-6" />}
            source={villageStats.source}
            asOf={villageStats.asOfDate}
            sourceLabel={t("home.sourceLabel")}
            asOfLabel={t("home.asOf")}
          />
          <StatCard
            label={t("home.resolvedProblems")}
            value={villageStats.resolvedProblems}
            icon={<CheckCircle2 className="w-6 h-6" />}
            source={villageStats.source}
            asOf={villageStats.asOfDate}
            sourceLabel={t("home.sourceLabel")}
            asOfLabel={t("home.asOf")}
          />
        </div>
      </section>

      {/* ─── 3. Top 3 Priority Needs ─── */}
      <section className="bg-primary-50 py-14">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 text-center mb-2">
            {t("home.topNeeds")}
          </h2>
          <p className="text-center text-gray-500 mb-8">
            <Link
              to="/help"
              className="text-primary-700 font-medium hover:underline"
            >
              {t("home.seeHelp")} →
            </Link>
          </p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {top3Projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── 4. Progress Counter ─── */}
      <section className="max-w-5xl mx-auto px-4 py-14">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 text-center mb-8">
          {t("home.progress")}
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {progressItems.map((item) => (
            <div
              key={item.label}
              className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 text-center hover:shadow-md transition-shadow"
            >
              <div
                className={`inline-flex items-center justify-center w-12 h-12 ${item.color} text-white rounded-full mb-3`}
              >
                <span className="text-xl font-bold">{item.count}</span>
              </div>
              <div className="text-sm font-medium text-gray-600">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── 5. Village Story ─── */}
      <section className="bg-earth-50 py-14">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-earth-800 mb-6">
            {t("home.villageStory")}
          </h2>
          <p className="text-earth-700 text-base sm:text-lg leading-relaxed">
            {t("home.villageStoryText")}
          </p>
        </div>
      </section>

      {/* ─── 6. 4 Ways to Help ─── */}
      <section className="max-w-5xl mx-auto px-4 py-14">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 text-center mb-8">
          {t("home.waysToHelp")}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {waysToHelp.map((way) => (
            <Link
              key={way.title}
              to="/help"
              className="group bg-white rounded-xl shadow-sm border border-gray-100 p-6 text-center hover:shadow-lg hover:border-primary-200 transition-all"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 text-primary-700 rounded-2xl mb-4 group-hover:bg-primary-200 transition-colors">
                {way.icon}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {way.title}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                {way.desc}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* ─── 7. Trust Strip ─── */}
      <section className="bg-primary-800 text-white py-10">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-xl font-bold text-center mb-6">
            {t("home.trustStrip")}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center text-sm">
            <div className="flex flex-col items-center gap-2">
              <ShieldCheck className="w-8 h-8 text-primary-300" />
              <span className="text-white/90">{t("home.panchayatEndorsed")}</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <UserCheck className="w-8 h-8 text-primary-300" />
              <span className="text-white/90">{t("home.runBy")}</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Banknote className="w-8 h-8 text-primary-300" />
              <span className="text-white/90">{t("home.fundsHandled")}</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Clock className="w-8 h-8 text-primary-300" />
              <span className="text-white/90">
                {t("home.lastUpdated")}: {villageStats.asOfDate}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 8. Latest Updates ─── */}
      <section className="max-w-5xl mx-auto px-4 py-14">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 text-center mb-8">
          {t("home.latestUpdates")}
        </h2>
        {latestUpdates.length === 0 ? (
          <p className="text-center text-gray-500">{t("home.noUpdates")}</p>
        ) : (
          <div className="space-y-4 max-w-2xl mx-auto">
            {latestUpdates.map((update) => (
              <div
                key={update.id}
                className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-3 mb-2">
                  <CalendarDays className="w-4 h-4 text-primary-600 shrink-0" />
                  <span className="text-xs font-medium text-primary-700 bg-primary-50 px-2 py-0.5 rounded-full">
                    {update.date}
                  </span>
                </div>
                <p className="text-gray-700 text-sm leading-relaxed">
                  {update.text[lang]}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
