import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import {
  Heart,
  HandHeart,
  Users,
  DoorOpen,
  Stethoscope,
  Wrench,
  GraduationCap,
  Scale,
  Send,
  Package,
  Building2,
  Megaphone,
  FileText,
  Download,
  CheckCircle2,
} from "lucide-react";
import { projects, problems } from "../data";
import type { Problem, Project } from "../types";
import { ProjectCard } from "../components/shared/ProjectCard";
import { StatusBadge } from "../components/shared/StatusBadge";
import { ProjectPackModal } from "../components/shared/ProjectPackModal";
import { VolunteerModal } from "../components/shared/VolunteerModal";
import { useToast } from "../context/ToastContext";

interface PartnerFormState {
  orgName: string;
  orgType: string;
  areaOfInterest: string;
  budgetRange: string;
  timeline: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
}

const initialFormState: PartnerFormState = {
  orgName: "",
  orgType: "",
  areaOfInterest: "",
  budgetRange: "",
  timeline: "",
  contactName: "",
  contactEmail: "",
  contactPhone: "",
};

const orgTypes = ["NGO", "CSR Team", "Individual Philanthropist / HNI", "NRI Supporter", "Government Agency", "Other"];

const problemCategories = [
  "water",
  "sanitation",
  "roads",
  "health",
  "education",
  "transport",
  "infrastructure",
  "connectivity",
  "other",
] as const;

export const HelpPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language as "gu" | "en";
  const { showToast } = useToast();

  const [form, setForm] = useState<PartnerFormState>(initialFormState);
  const [submitted, setSubmitted] = useState(false);
  const [activePackProject, setActivePackProject] = useState<Project | null>(null);
  const [isVolunteerModalOpen, setIsVolunteerModalOpen] = useState(false);
  const [selectedVolunteerSkill, setSelectedVolunteerSkill] = useState("");

  const advocacyCases = problems.filter(
    (p: Problem) => p.type === "advocacy"
  );

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    showToast(
      lang === "gu"
        ? "તમારો ભાગીદારી પ્રસ્તાવ સફળતાપૂર્વક મોકલવામાં આવ્યો છે!"
        : "Partnership inquiry submitted successfully!",
      "success"
    );
  };

  const openVolunteer = (skill?: string) => {
    setSelectedVolunteerSkill(skill || "");
    setIsVolunteerModalOpen(true);
  };

  const waysToHelp = [
    {
      icon: Heart,
      titleKey: "help.fundNamed",
      color: "text-red-500",
      bg: "bg-red-50",
      action: () => {
        const el = document.getElementById("fundable-projects");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      },
    },
    {
      icon: HandHeart,
      titleKey: "help.giveSkills",
      color: "text-primary-600",
      bg: "bg-primary-50",
      action: () => openVolunteer(),
      skills: [
        { icon: Stethoscope, label: lang === "gu" ? "ડૉક્ટર" : "Doctor", key: "doctor" },
        { icon: Wrench, label: lang === "gu" ? "એન્જિનિયર" : "Engineer", key: "engineer" },
        { icon: GraduationCap, label: lang === "gu" ? "શિક્ષક" : "Teacher", key: "teacher" },
        { icon: Scale, label: lang === "gu" ? "વકીલ" : "Lawyer", key: "lawyer" },
        { icon: Stethoscope, label: lang === "gu" ? "પાણી ટેસ્ટર" : "Water Tester", key: "water" },
        { icon: Wrench, label: lang === "gu" ? "સોલાર ટેકનિશિયન" : "Solar Tech", key: "solar" },
        { icon: Users, label: lang === "gu" ? "ડિજિટલ ટ્રેનર" : "Digital Trainer", key: "digital" },
      ],
    },
    {
      icon: Package,
      titleKey: "help.donateMaterials",
      color: "text-emerald-600",
      bg: "bg-emerald-50",
      action: () => {
        const el = document.getElementById("partner-inquiry-section");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      },
    },
    {
      icon: Building2,
      titleKey: "help.partnerNGO",
      color: "text-blue-600",
      bg: "bg-blue-50",
      action: () => {
        const el = document.getElementById("partner-inquiry-section");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      },
    },
    {
      icon: DoorOpen,
      titleKey: "help.openDoor",
      color: "text-amber-600",
      bg: "bg-amber-50",
      action: () => {
        const el = document.getElementById("partner-inquiry-section");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      },
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50 pb-16">
      {/* Hero */}
      <section className="bg-[#070f1e] text-white py-16 px-4 border-b border-white/5">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-4 backdrop-blur-md border border-white/15">
            <Megaphone className="w-7 h-7 text-amber-400" />
          </div>
          <h1 className="text-3xl md:text-5xl font-black mb-3 tracking-tight">
            {t("help.title")}
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            {t("help.subtitle")}
          </p>
        </div>
      </section>

      {/* Ways to Help */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            {t("help.waysToHelp")}
          </h2>
          <p className="text-gray-600 text-sm max-w-2xl mx-auto">
            {t("help.waysToHelpDesc")}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {waysToHelp.map((way) => (
            <div
              key={way.titleKey}
              onClick={way.action}
              className={`${way.bg} rounded-2xl p-6 border border-gray-100 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between`}
            >
              <div>
                <way.icon className={`w-8 h-8 ${way.color} mb-3`} />
                <h3 className="font-bold text-gray-900 text-base mb-2">
                  {t(way.titleKey)}
                </h3>
                {way.skills && (
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {way.skills.map((skill) => (
                      <button
                        key={skill.label}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openVolunteer(skill.key);
                        }}
                        className="inline-flex items-center gap-1 bg-white text-xs text-gray-700 px-2.5 py-1 rounded-full border border-primary-200 hover:bg-primary-50 transition"
                      >
                        <skill.icon className="w-3 h-3 text-primary-600" />
                        {skill.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <span className="text-xs font-semibold text-primary-700 mt-4 inline-flex items-center gap-1">
                {lang === "gu" ? "વિગતવાર જુઓ →" : "Explore option →"}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Fundable Projects (PRD 6.4 & FR8 & FR9) */}
      <section id="fundable-projects" className="max-w-6xl mx-auto px-4 py-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-3">
          <div>
            <span className="text-xs uppercase tracking-wider font-bold text-primary-700 bg-primary-50 px-2.5 py-1 rounded-full">
              {lang === "gu" ? "મૂડીગત વિકાસ કામો" : "Capital Works"}
            </span>
            <h2 className="text-2xl font-bold text-gray-900 mt-2">
              {t("help.fundableProjects")}
            </h2>
            <p className="text-gray-600 text-sm mt-1">{t("help.fundableDesc")}</p>
          </div>
          <div className="text-xs text-gray-500 bg-white p-2.5 rounded-xl border border-gray-100 self-start sm:self-auto">
            {lang === "gu" ? "✓ પ્રત્યેક પ્રોજેક્ટ 1-Page PDF પેક સાથે ઉપલબ્ધ" : "✓ Every project has a standalone 1-Page PDF pack"}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              showActions={false}
              onOpenPack={(proj) => setActivePackProject(proj)}
            />
          ))}
        </div>
      </section>

      {/* Advocacy Cases */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <div className="mb-8">
          <span className="text-xs uppercase tracking-wider font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full">
            {lang === "gu" ? "વહીવટી અને ઓળખાણ દ્વારા ઉકેલ" : "Door Opening & Advocacy"}
          </span>
          <h2 className="text-2xl font-bold text-gray-900 mt-2">
            {t("help.advocacyCases")}
          </h2>
          <p className="text-gray-600 text-sm mt-1">{t("help.advocacyDesc")}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {advocacyCases.map((problem: Problem) => (
            <div
              key={problem.id}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 sm:p-6 hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-3">
                  <h3 className="text-lg font-bold text-gray-900">
                    {problem.title[lang]}
                  </h3>
                  <StatusBadge status={problem.status} size="sm" />
                </div>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  {problem.description[lang]}
                </p>
                <div className="bg-primary-50/70 rounded-xl p-3.5 mb-4 border border-primary-100">
                  <span className="text-[11px] font-bold text-primary-800 uppercase tracking-wide block mb-1">
                    {t("problems.whatNeeded")}
                  </span>
                  <p className="text-xs sm:text-sm text-primary-950">
                    {problem.whatNeeded[lang]}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-gray-500 pt-3 border-t border-gray-100">
                <span className="flex items-center gap-1 font-medium">
                  <Users className="w-3.5 h-3.5 text-primary-600" />
                  {problem.affectedPeople.toLocaleString()} {t("problems.peopleAffected")}
                </span>
                <span className="font-semibold text-gray-700 truncate max-w-[180px]">
                  {problem.authority}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Partner Inquiry Form (PRD 6.4) */}
      <section id="partner-inquiry-section" className="max-w-3xl mx-auto px-4 py-8">
        <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-6 sm:p-10">
          <div className="text-center mb-6">
            <span className="text-xs uppercase tracking-wider font-bold text-primary-700 bg-primary-50 px-2.5 py-1 rounded-full">
              {lang === "gu" ? "ભાગીદારી સેલ" : "CSR / NGO Channel"}
            </span>
            <h2 className="text-2xl font-bold text-gray-900 mt-2">
              {t("help.partnerInquiry")}
            </h2>
            <p className="text-gray-600 text-xs sm:text-sm mt-1">
              {t("help.partnerInquiryDesc")}
            </p>
          </div>

          {submitted ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 size={36} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {t("help.thankYou")}
              </h3>
              <p className="text-sm text-gray-600 mb-6 max-w-md mx-auto">
                {lang === "gu"
                  ? "અમારી ટીમે તમારી પૂછપરછ નોંધી લીધી છે અને સંબંધિત પ્રોજેક્ટ પેક જનરેટ કર્યું છે. તમે નીચેથી પ્રોજેક્ટ પેક જોઈ શકો છો."
                  : "We have received your requirements. Based on your interest area, a verified project pack has been queued."}
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <button
                  onClick={() => setActivePackProject(projects[0])}
                  className="px-5 py-2.5 rounded-xl bg-primary-700 text-white font-semibold text-xs sm:text-sm hover:bg-primary-800 transition flex items-center gap-2"
                >
                  <FileText size={16} />
                  {t("help.viewProjectPack")}
                </button>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setForm(initialFormState);
                  }}
                  className="px-5 py-2.5 rounded-xl bg-gray-100 text-gray-700 font-semibold text-xs sm:text-sm hover:bg-gray-200 transition"
                >
                  {lang === "gu" ? "બીજી પૂછપરછ મોકલો" : "Submit Another Inquiry"}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="orgName" className="block font-semibold text-gray-700 mb-1">
                    {t("help.orgName")} *
                  </label>
                  <input
                    type="text"
                    id="orgName"
                    name="orgName"
                    value={form.orgName}
                    onChange={handleChange}
                    required
                    placeholder={lang === "gu" ? "સંસ્થા અથવા દાતાનું નામ" : "e.g. Reliance CSR / Tata Trust"}
                    className="w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-gray-900 focus:ring-2 focus:ring-primary-500 outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="orgType" className="block font-semibold text-gray-700 mb-1">
                    {t("help.orgType")} *
                  </label>
                  <select
                    id="orgType"
                    name="orgType"
                    value={form.orgType}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-gray-900 bg-white focus:ring-2 focus:ring-primary-500 outline-none"
                  >
                    <option value="" disabled>—</option>
                    {orgTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="areaOfInterest" className="block font-semibold text-gray-700 mb-1">
                    {t("help.areaOfInterest")} *
                  </label>
                  <select
                    id="areaOfInterest"
                    name="areaOfInterest"
                    value={form.areaOfInterest}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-gray-900 bg-white focus:ring-2 focus:ring-primary-500 outline-none"
                  >
                    <option value="" disabled>—</option>
                    {problemCategories.map((cat) => (
                      <option key={cat} value={cat}>
                        {t(`report.categories.${cat}`)}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="budgetRange" className="block font-semibold text-gray-700 mb-1">
                    {t("help.budgetRange")}
                  </label>
                  <input
                    type="text"
                    id="budgetRange"
                    name="budgetRange"
                    value={form.budgetRange}
                    onChange={handleChange}
                    placeholder="₹2–10 Lakh / In-Kind"
                    className="w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-gray-900 focus:ring-2 focus:ring-primary-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="timeline" className="block font-semibold text-gray-700 mb-1">
                  {t("help.timelineField")} *
                </label>
                <input
                  type="text"
                  id="timeline"
                  name="timeline"
                  value={form.timeline}
                  onChange={handleChange}
                  required
                  placeholder={lang === "gu" ? "દા.ત. ૧ થી ૩ મહિનાની અંદર" : "e.g. Within Q1 / Immediate"}
                  className="w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-gray-900 focus:ring-2 focus:ring-primary-500 outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="contactName" className="block font-semibold text-gray-700 mb-1">
                    {t("help.contactName")} *
                  </label>
                  <input
                    type="text"
                    id="contactName"
                    name="contactName"
                    value={form.contactName}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-gray-900 focus:ring-2 focus:ring-primary-500 outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contactEmail" className="block font-semibold text-gray-700 mb-1">
                    {t("help.contactEmail")} *
                  </label>
                  <input
                    type="email"
                    id="contactEmail"
                    name="contactEmail"
                    value={form.contactEmail}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-gray-900 focus:ring-2 focus:ring-primary-500 outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contactPhone" className="block font-semibold text-gray-700 mb-1">
                    {t("help.contactPhone")} *
                  </label>
                  <input
                    type="tel"
                    id="contactPhone"
                    name="contactPhone"
                    value={form.contactPhone}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-gray-900 focus:ring-2 focus:ring-primary-500 outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-2 flex items-center justify-center gap-2 bg-primary-700 text-white font-semibold py-3 px-6 rounded-xl hover:bg-primary-800 transition-colors shadow-sm"
              >
                <Send className="w-4 h-4" />
                {t("help.submit")}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Project Pack Modal */}
      <ProjectPackModal
        project={activePackProject}
        onClose={() => setActivePackProject(null)}
      />

      {/* Volunteer Modal */}
      <VolunteerModal
        isOpen={isVolunteerModalOpen}
        onClose={() => setIsVolunteerModalOpen(false)}
        preselectedSkill={selectedVolunteerSkill}
      />
    </main>
  );
};
