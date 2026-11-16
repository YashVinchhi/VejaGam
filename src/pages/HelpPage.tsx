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
} from "lucide-react";
import { projects, problems } from "../data";
import type { Problem } from "../types";
import { ProjectCard } from "../components/shared/ProjectCard";
import { StatusBadge } from "../components/shared/StatusBadge";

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

const orgTypes = ["NGO", "CSR Team", "Individual", "Government", "Other"];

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

  const [form, setForm] = useState<PartnerFormState>(initialFormState);
  const [submitted, setSubmitted] = useState(false);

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
  };

  const waysToHelp = [
    {
      icon: Heart,
      titleKey: "help.fundNamed",
      color: "text-red-500",
      bg: "bg-red-50",
    },
    {
      icon: HandHeart,
      titleKey: "help.giveSkills",
      color: "text-primary-600",
      bg: "bg-primary-50",
      skills: [
        { icon: Stethoscope, label: lang === "gu" ? "ડૉક્ટર" : "Doctor" },
        { icon: Wrench, label: lang === "gu" ? "એન્જિનિયર" : "Engineer" },
        { icon: GraduationCap, label: lang === "gu" ? "શિક્ષક" : "Teacher" },
        { icon: Scale, label: lang === "gu" ? "વકીલ" : "Lawyer" },
        { icon: Stethoscope, label: lang === "gu" ? "પાણી ટેસ્ટર" : "Water Tester" },
        { icon: Wrench, label: lang === "gu" ? "સોલાર ઇન્સ્ટોલર" : "Solar Installer" },
        { icon: Users, label: lang === "gu" ? "ડિજિટલ ટ્રેનર" : "Digital Trainer" },
      ],
    },
    {
      icon: Package,
      titleKey: "help.donateMaterials",
      color: "text-earth-600",
      bg: "bg-earth-50",
    },
    {
      icon: Building2,
      titleKey: "help.partnerNGO",
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      icon: DoorOpen,
      titleKey: "help.openDoor",
      color: "text-amber-600",
      bg: "bg-amber-50",
    },
  ];

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-700 to-primary-900 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Megaphone className="w-12 h-12 mx-auto mb-4 opacity-90" />
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            {t("help.title")}
          </h1>
          <p className="text-lg text-primary-100 max-w-2xl mx-auto">
            {t("help.subtitle")}
          </p>
        </div>
      </section>

      {/* Ways to Help */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-2 text-center">
          {t("help.waysToHelp")}
        </h2>
        <p className="text-gray-600 text-center mb-8 max-w-2xl mx-auto">
          {t("help.waysToHelpDesc")}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {waysToHelp.map((way) => (
            <div
              key={way.titleKey}
              className={`${way.bg} rounded-xl p-6 border border-gray-100 hover:shadow-md transition-shadow`}
            >
              <way.icon className={`w-8 h-8 ${way.color} mb-3`} />
              <h3 className="font-semibold text-gray-900 text-lg mb-2">
                {t(way.titleKey)}
              </h3>
              {way.skills && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {way.skills.map((skill) => (
                    <span
                      key={skill.label}
                      className="inline-flex items-center gap-1 bg-white/70 text-sm text-gray-700 px-2.5 py-1 rounded-full border border-primary-200"
                    >
                      <skill.icon className="w-3.5 h-3.5 text-primary-500" />
                      {skill.label}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Fundable Projects */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          {t("help.fundableProjects")}
        </h2>
        <p className="text-gray-600 mb-8">{t("help.fundableDesc")}</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              showActions={false}
            />
          ))}
        </div>
      </section>

      {/* Advocacy Cases */}
      <section className="max-w-6xl mx-auto px-4 py-12 bg-earth-50/50">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          {t("help.advocacyCases")}
        </h2>
        <p className="text-gray-600 mb-8">{t("help.advocacyDesc")}</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {advocacyCases.map((problem: Problem) => (
            <div
              key={problem.id}
              className="bg-white rounded-xl shadow-md border border-gray-100 p-5 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-lg font-semibold text-gray-900">
                  {problem.title[lang]}
                </h3>
                <StatusBadge status={problem.status} size="sm" />
              </div>
              <p className="text-gray-600 text-sm mb-3">
                {problem.description[lang]}
              </p>
              <div className="bg-primary-50 rounded-lg p-3 mb-3">
                <span className="text-xs font-medium text-primary-700 uppercase tracking-wide">
                  {t("help.whatNeeded")}
                </span>
                <p className="text-sm text-primary-900 mt-1">
                  {problem.whatNeeded[lang]}
                </p>
              </div>
              <div className="flex items-center gap-4 text-xs text-gray-500">
                <span className="flex items-center gap-1">
                  <Users className="w-3.5 h-3.5" />
                  {problem.affectedPeople.toLocaleString()} {t("help.affected")}
                </span>
                <span>{problem.authority}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Partner Inquiry Form */}
      <section className="max-w-3xl mx-auto px-4 py-12">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 md:p-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-2 text-center">
            {t("help.partnerInquiry")}
          </h2>
          <p className="text-gray-600 text-center mb-8">
            {t("help.partnerInquiryDesc")}
          </p>

          {submitted ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {t("help.thankYou")}
              </h3>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Organisation Name */}
              <div>
                <label
                  htmlFor="orgName"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  {t("help.orgName")}
                </label>
                <input
                  type="text"
                  id="orgName"
                  name="orgName"
                  value={form.orgName}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition"
                />
              </div>

              {/* Organisation Type */}
              <div>
                <label
                  htmlFor="orgType"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  {t("help.orgType")}
                </label>
                <select
                  id="orgType"
                  name="orgType"
                  value={form.orgType}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 bg-white focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition"
                >
                  <option value="" disabled>
                    —
                  </option>
                  {orgTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              {/* Area of Interest */}
              <div>
                <label
                  htmlFor="areaOfInterest"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  {t("help.areaOfInterest")}
                </label>
                <select
                  id="areaOfInterest"
                  name="areaOfInterest"
                  value={form.areaOfInterest}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 bg-white focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition"
                >
                  <option value="" disabled>
                    —
                  </option>
                  {problemCategories.map((cat) => (
                    <option key={cat} value={cat}>
                      {t(`problems.${cat}`)}
                    </option>
                  ))}
                </select>
              </div>

              {/* Budget Range (optional) */}
              <div>
                <label
                  htmlFor="budgetRange"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  {t("help.budgetRange")}{" "}
                  <span className="text-gray-400 font-normal">
                    ({t("help.optional")})
                  </span>
                </label>
                <input
                  type="text"
                  id="budgetRange"
                  name="budgetRange"
                  value={form.budgetRange}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition"
                />
              </div>

              {/* Timeline */}
              <div>
                <label
                  htmlFor="timeline"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  {t("help.timelineField")}
                </label>
                <input
                  type="text"
                  id="timeline"
                  name="timeline"
                  value={form.timeline}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition"
                />
              </div>

              {/* Contact Name */}
              <div>
                <label
                  htmlFor="contactName"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  {t("help.contactName")}
                </label>
                <input
                  type="text"
                  id="contactName"
                  name="contactName"
                  value={form.contactName}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="contactEmail"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  {t("help.contactEmail")}
                </label>
                <input
                  type="email"
                  id="contactEmail"
                  name="contactEmail"
                  value={form.contactEmail}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition"
                />
              </div>

              {/* Phone */}
              <div>
                <label
                  htmlFor="contactPhone"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  {t("help.contactPhone")}
                </label>
                <input
                  type="tel"
                  id="contactPhone"
                  name="contactPhone"
                  value={form.contactPhone}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-primary-700 text-white font-semibold py-3 px-6 rounded-lg hover:bg-primary-800 active:bg-primary-900 transition-colors"
              >
                <Send className="w-4 h-4" />
                {t("help.submit")}
              </button>
            </form>
          )}
        </div>
      </section>
    </main>
  );
};
