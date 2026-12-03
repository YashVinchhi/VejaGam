import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Heart,
  Wrench,
  Building2,
  DoorOpen,
  Send,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { projects } from "../data";
import {
  CSR_BUDGET_RANGES,
  CSR_ORG_TYPES,
  registerCsrRequest,
} from "../data/requestService";
import type { CsrPartnershipRequest, Project } from "../types";
import { ProjectCard } from "../components/shared/ProjectCard";
import { ProjectPackModal } from "../components/shared/ProjectPackModal";
import { VolunteerModal } from "../components/shared/VolunteerModal";
import { Breadcrumb } from "../components/shared/Breadcrumb";
import { FormFieldError } from "../components/shared/FormFieldError";
import { NextStepBanner } from "../components/shared/NextStepBanner";
import { useToast } from "../context/ToastContext";

interface PartnerFormState {
  orgName: string;
  orgType: string;
  areaOfInterest: string;
  budgetRange: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
}

const initialFormState: PartnerFormState = {
  orgName: "",
  orgType: "CSR Team",
  areaOfInterest: "water",
  budgetRange: "₹2–5 Lakhs",
  contactName: "",
  contactEmail: "",
  contactPhone: "",
};

export const HelpPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language as "gu" | "en";
  const { showToast } = useToast();

  const [form, setForm] = useState<PartnerFormState>(initialFormState);
  const [submittedRequest, setSubmittedRequest] =
    useState<CsrPartnershipRequest | null>(null);
  const [csrError, setCsrError] = useState<string | null>(null);
  const [csrSuggestion, setCsrSuggestion] = useState<string | null>(null);
  const [activePackProject, setActivePackProject] = useState<Project | null>(null);
  const [isVolunteerModalOpen, setIsVolunteerModalOpen] = useState(false);
  const [selectedVolunteerSkill, setSelectedVolunteerSkill] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (csrError) setCsrError(null);
    if (csrSuggestion) setCsrSuggestion(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCsrError(null);
    setCsrSuggestion(null);

    const result = registerCsrRequest(form);
    if (!result.ok || !result.record) {
      const msg =
        result.error?.[lang] ??
        (lang === "gu"
          ? "ભાગીદારી પ્રસ્તાવ મોકલી શકાયો નથી."
          : "Could not submit partnership inquiry.");
      setCsrError(msg);
      setCsrSuggestion(result.suggestion?.[lang] ?? null);
      showToast(msg, result.status === "duplicate" ? "warning" : "error");
      return;
    }

    setSubmittedRequest(result.record);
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

  const fourWaysCards = [
    {
      id: "fund",
      icon: <Heart size={24} className="text-rose-600" />,
      title: lang === "gu" ? "૧. મૂડીગત પ્રોજેક્ટ ભંડોળ" : "1. Fund a Capital Project",
      expected: lang === "gu" ? "અપેક્ષિત રકમ: ₹૫૦,૦૦૦ થી ₹૮ લાખ" : "Expected: ₹50,000 to ₹8 Lakhs",
      timeline: lang === "gu" ? "સમયગાળો: ૧ થી ૩ મહિના" : "Timeline: 1 to 3 months",
      returns:
        lang === "gu"
          ? "તમને શું મળે: જીઓ-ટેગ કરેલા ફોટો પુરાવા, સત્તાવાર રસીદ અને ઓનલાઇન લેજરમાં કાયમી નોંધણી."
          : "What you get in return: Geotagged photographic progress reports, formal audit trail, and entry in public ledger.",
      actionLabel: lang === "gu" ? "પ્રોજેક્ટ્સ જુઓ" : "View Capital Projects",
      onClick: () => {
        document.getElementById("capital-projects")?.scrollIntoView({ behavior: "smooth" });
      },
    },
    {
      id: "skills",
      icon: <Wrench size={24} className="text-sky-600" />,
      title: lang === "gu" ? "૨. વ્યાવસાયિક કૌશલ્ય સ્વયંસેવા" : "2. Volunteer Professional Skills",
      expected: lang === "gu" ? "અપેક્ષિત સમય: મહિને ૨ થી ૪ કલાક" : "Expected: 2 to 4 hours per month",
      timeline: lang === "gu" ? "કેમ્પ / વીકેન્ડ સત્રો" : "Weekend & Monthly Camps",
      returns:
        lang === "gu"
          ? "તમને શું મળે: પંચાયત દ્વારા અધિકૃત સ્વયંસેવક પ્રમાણપત્ર અને ૨૮૦ પરિવારો પર સીધી પ્રત્યક્ષ અસર."
          : "What you get in return: Official Village Volunteer Certificate and direct impact with 280 households.",
      actionLabel: lang === "gu" ? "સ્વયંસેવક નોંધણી" : "Pledge Your Skills",
      onClick: () => openVolunteer(),
    },
    {
      id: "csr",
      icon: <Building2 size={24} className="text-emerald-700" />,
      title: lang === "gu" ? "૩. સંસ્થાકીય CSR ભાગીદારી" : "3. Institutional CSR Partnership",
      expected: lang === "gu" ? "અપેક્ષિત ગ્રાન્ટ: લવચીક CSR બજેટ" : "Expected: Grant as per Section 135",
      timeline: lang === "gu" ? "MoU આધારિત (૩ થી ૬ મહિના)" : "MoU Milestone Driven (3-6 mo)",
      returns:
        lang === "gu"
          ? "તમને શું મળે: સેક્શન ૧૩૫ CSR અનુપાલન ઓડિટ રિપોર્ટ, પંચાયત ઠરાવ અને અસરકારકતા સમીક્ષા."
          : "What you get in return: Section 135 compliance report, Panchayat resolution acknowledgment, and third-party audit.",
      actionLabel: lang === "gu" ? "CSR ફોર્મ ભરો" : "Open CSR Inquiry",
      onClick: () => {
        document.getElementById("csr-inquiry-section")?.scrollIntoView({ behavior: "smooth" });
      },
    },
    {
      id: "doors",
      icon: <DoorOpen size={24} className="text-amber-700" />,
      title: lang === "gu" ? "૪. માર્ગદર્શન અને નેટવર્કિંગ" : "4. Open a Strategic Door",
      expected: lang === "gu" ? "અપેક્ષિત રોકાણ: ૧૫ મિનિટનો કૉલ" : "Expected: 15-minute phone intro",
      timeline: lang === "gu" ? "ઝીરો આર્થિક ખર્ચ" : "Zero Financial Obligation",
      returns:
        lang === "gu"
          ? "તમને શું મળે: GSRTC બસ કે GWSSB પાણી પાઇપલાઇન કેસમાં સરપંચ દ્વારા સીધો આભાર અને પ્રગતિ અપડેટ."
          : "What you get in return: Personal update on resolution from Gram Panchayat Sarpanch and quarterly briefings.",
      actionLabel: lang === "gu" ? "સંપર્ક કરો" : "Introduce Us",
      onClick: () => {
        document.getElementById("csr-inquiry-section")?.scrollIntoView({ behavior: "smooth" });
      },
    },
  ];

  return (
    <div className="min-h-screen bg-[#fafaf8] pb-16">
      {/* ── Header ── */}
      <div className="bg-[#0a1528] text-white border-b border-white/10 py-12 px-4">
        <div className="max-w-[1720px] mx-auto text-center px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[{ label: t("nav.help") }]}
            className="!text-slate-300 justify-center mb-2"
          />
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-300 bg-white/10 px-3 py-1 rounded-full border border-white/10 mb-3 inline-block">
            {lang === "gu" ? "સામુદાયિક સહયોગ અને ભાગીદારી" : "Civic Partnership & Support Gateway"}
          </span>
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
            {t("help.title")}
          </h1>
          <p className="text-slate-300 text-xs sm:text-base max-w-2xl mx-auto mt-2 leading-relaxed">
            {t("help.subtitle")}
          </p>
        </div>
      </div>

      <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
        {/* ── 1. The 4 Clear Ways to Help ── */}
        <section>
          <div className="text-center max-w-3xl mx-auto mb-8">
            <h2 className="text-2xl font-black text-slate-900 mb-1">
              {t("help.waysToHelp")}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              {lang === "gu"
                ? "દરેક વિકલ્પમાં અપેક્ષિત સમય/રકમ અને નમૂનારૂપ અહેવાલ માળખું સ્પષ્ટ દર્શાવેલ છે (ડેમો)."
                : "Each option outlines indicative commitments and sample reporting formats (illustrative baseline)."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {fourWaysCards.map((card) => (
              <div
                key={card.id}
                className="bento-card p-6 flex flex-col justify-between border border-slate-200 hover:border-orange-300 transition"
              >
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-3 rounded-2xl bg-slate-100">{card.icon}</div>
                    <h3 className="text-base font-extrabold text-slate-900">{card.title}</h3>
                  </div>

                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs space-y-1 mb-3 font-medium">
                    <p className="text-slate-700">
                      <strong>{card.expected}</strong>
                    </p>
                    <p className="text-slate-500">{card.timeline}</p>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    {card.returns}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={card.onClick}
                  className="btn-secondary text-xs font-bold py-2.5 px-4 inline-flex items-center justify-between w-full"
                >
                  <span>{card.actionLabel}</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* ── 2. Capital Works Priority Projects Strip ── */}
        <section id="capital-projects" className="pt-4">
          <div id="projects" className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-2">
            <div>
              <span className="text-xs uppercase tracking-wider font-extrabold text-orange-700">
                {lang === "gu" ? "મૂડીગત વિકાસ કામો" : "Capital Projects"}
              </span>
              <h2 className="text-2xl font-black text-slate-900 mt-1">
                {t("help.fundableProjects")}
              </h2>
            </div>
            <span className="text-xs text-slate-600 bg-white p-2 rounded-xl border border-slate-200">
              {lang === "gu"
                ? "નમૂનારૂપ ગ્રામસભા પ્રાથમિક યાદી (અંદાજિત)"
                : "Illustrative Priority List (Estimated Baseline)"}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projects.map((proj) => (
              <ProjectCard
                key={proj.id}
                project={proj}
                onOpenPack={(p) => setActivePackProject(p)}
              />
            ))}
          </div>
        </section>

        {/* ── 3. Short CSR Partnership Form ── */}
        <section
          id="csr-inquiry-section"
          className="bento-card p-6 sm:p-10 border border-slate-200 bg-gradient-to-br from-white to-slate-50"
        >
          <div className="max-w-4xl xl:max-w-5xl mx-auto">
            <div className="text-center mb-8">
              <span className="text-xs uppercase tracking-wider font-extrabold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 mb-2 inline-block">
                {lang === "gu" ? "સંસ્થાકીય સંકલન ફોર્મ" : "Institutional Inquiry Form"}
              </span>
              <h2 className="text-2xl font-black text-slate-900">
                {lang === "gu" ? "CSR / NGO ભાગીદારી સંપર્ક" : "CSR & Donor Partnership Inquiry"}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                {lang === "gu"
                  ? "પંચાયત સાથે ઔપચારિક કામગીરી માટે ટૂંકી વિગતો મોકલો. ૨૪ કલાકમાં જવાબ મળશે."
                  : "Submit a brief inquiry. Our village coordination desk responds within 24 hours."}
              </p>
            </div>

            {submittedRequest ? (
              <div className="p-8 bg-emerald-50 rounded-2xl border border-emerald-200 text-center animate-toast-spring">
                <CheckCircle2 size={36} className="text-emerald-700 mx-auto mb-3" />
                <h3 className="text-lg font-black text-emerald-950 mb-1">
                  {lang === "gu" ? "પ્રસ્તાવ સફળતાપૂર્વક મળ્યો છે!" : "Inquiry Received Successfully!"}
                </h3>
                <p className="text-xs text-emerald-800 leading-relaxed max-w-md mx-auto mb-4">
                  {lang === "gu"
                    ? `${submittedRequest.orgName} વતી તમારો પ્રસ્તાવ નોંધાયો છે. વેજાગામ ગ્રામ પંચાયત ટીમ ૨૪ કલાકમાં સંપર્ક કરશે.`
                    : `Thank you. Inquiry for ${submittedRequest.orgName} is recorded. Our Panchayat coordination desk will follow up within 24 hours.`}
                </p>
                <div className="text-[11px] font-mono font-bold text-emerald-900 bg-white/80 inline-block px-3 py-1 rounded-full border border-emerald-200 mb-4">
                  {lang === "gu" ? "સંદર્ભ નંબર:" : "Reference ID:"} {submittedRequest.id}
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRequest(null);
                      setForm(initialFormState);
                      setCsrError(null);
                      setCsrSuggestion(null);
                    }}
                    className="btn-secondary text-xs px-5 py-2"
                  >
                    {lang === "gu" ? "બીજો પ્રસ્તાવ મોકલો" : "Send another inquiry"}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {csrError && (
                  <FormFieldError error={csrError} suggestion={csrSuggestion} />
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="csr-orgName" className="block text-xs font-bold text-slate-800 uppercase mb-1">
                      {lang === "gu" ? "સંસ્થા / કંપનીનું નામ" : "Organization / Company Name"}
                    </label>
                    <input
                      id="csr-orgName"
                      type="text"
                      name="orgName"
                      required
                      value={form.orgName}
                      onChange={handleChange}
                      placeholder="e.g. Tata Trust / Reliance CSR"
                      className="w-full px-3.5 py-2.5 text-xs sm:text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-600 focus:outline-none bg-white font-medium"
                    />
                  </div>

                  <div>
                    <label htmlFor="csr-orgType" className="block text-xs font-bold text-slate-800 uppercase mb-1">
                      {lang === "gu" ? "સંસ્થાનો પ્રકાર" : "Organization Type"}
                    </label>
                    <select
                      id="csr-orgType"
                      name="orgType"
                      value={form.orgType}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 text-xs sm:text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-600 focus:outline-none bg-white font-medium min-h-[44px]"
                    >
                      {CSR_ORG_TYPES.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt[lang]}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="csr-contactName" className="block text-xs font-bold text-slate-800 uppercase mb-1">
                      {lang === "gu" ? "સંપર્ક વ્યક્તિનું નામ" : "Contact Person Name"}
                    </label>
                    <input
                      id="csr-contactName"
                      type="text"
                      name="contactName"
                      required
                      value={form.contactName}
                      onChange={handleChange}
                      placeholder="e.g. Amitbhai Patel"
                      className="w-full px-3.5 py-2.5 text-xs sm:text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-600 focus:outline-none bg-white font-medium"
                    />
                  </div>

                  <div>
                    <label htmlFor="csr-contactPhone" className="block text-xs font-bold text-slate-800 uppercase mb-1">
                      {lang === "gu" ? "મોબાઈલ નંબર" : "Mobile Phone"}
                    </label>
                    <input
                      id="csr-contactPhone"
                      type="tel"
                      name="contactPhone"
                      required
                      value={form.contactPhone}
                      onChange={handleChange}
                      placeholder="98XXXXXXXX"
                      className="w-full px-3.5 py-2.5 text-xs sm:text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-600 focus:outline-none bg-white font-mono font-medium"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="csr-budgetRange" className="block text-xs font-bold text-slate-800 uppercase mb-1">
                      {lang === "gu" ? "સંભવિત ભંડોળ શ્રેણી" : "Expected Budget Range"}
                    </label>
                    <select
                      id="csr-budgetRange"
                      name="budgetRange"
                      value={form.budgetRange}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 text-xs sm:text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-600 focus:outline-none bg-white font-medium min-h-[44px]"
                    >
                      {CSR_BUDGET_RANGES.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt[lang]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="csr-contactEmail" className="block text-xs font-bold text-slate-800 uppercase mb-1">
                      {lang === "gu" ? "સત્તાવાર ઇમેઇલ (વૈકલ્પિક)" : "Official Email (Optional)"}
                    </label>
                    <input
                      id="csr-contactEmail"
                      type="email"
                      name="contactEmail"
                      value={form.contactEmail}
                      onChange={handleChange}
                      placeholder="csr@company.org"
                      className="w-full px-3.5 py-2.5 text-xs sm:text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-600 focus:outline-none bg-white font-medium"
                    />
                  </div>
                </div>

                {/* What Happens After Submit Explainer */}
                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-700 space-y-1">
                  <span className="font-extrabold text-slate-900 block mb-0.5">
                    {lang === "gu" ? "સબમિટ કર્યા પછી શું થશે?" : "What happens after submitting?"}
                  </span>
                  <p>• {lang === "gu" ? "૧. ૨૪ કલાકમાં પંચાયત ટીમ સંપર્ક કરશે." : "1. Panchayat desk follows up within 24 hours."}</p>
                  <p>• {lang === "gu" ? "૨. વિગતવાર એન્જિનિયરિંગ એસ્ટીમેટ અને DPR મોકલાશે." : "2. Engineering estimates & DPR documents shared."}</p>
                  <p>• {lang === "gu" ? "૩. ગ્રામસભા ઠરાવ સાથે ઔપચારિક MoU થશે." : "3. Formal milestone MoU signed with Gram Sabha."}</p>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="btn-primary w-full text-xs font-bold py-3 shadow-md flex items-center justify-center gap-2"
                  >
                    <Send size={15} />
                    <span>{lang === "gu" ? "ભાગીદારી પ્રસ્તાવ મોકલો" : "Submit Partnership Inquiry"}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </section>

        {/* ── Relevant Next Step (Phase 4) ─────────────────────── */}
        <NextStepBanner
          title={
            lang === "gu"
              ? "અગાઉ ફંડ થયેલા પ્રોજેક્ટ્સ અને ખર્ચ લેજર તપાસવું છે?"
              : "Want to inspect past funding allocations & impact?"
          }
          subtitle={
            lang === "gu"
              ? "વેજાગામ પંચાયતના પારદર્શિતા લેજરમાં દરેક ખર્ચ, વાઉચર અને પરિણામો જાહેર જનતા માટે ઉપલબ્ધ છે."
              : "Review itemized vouchers, contractor milestones, and before-and-after proof on our open ledger."
          }
          primaryAction={{
            label: lang === "gu" ? "જાહેર પારદર્શિતા લેજર જુઓ" : "Inspect Open Ledger",
            to: "/impact",
          }}
          secondaryAction={{
            label: lang === "gu" ? "ગામના લોકો અને પ્રોફાઇલ્સ" : "Stories & People",
            to: "/stories",
          }}
        />
      </div>

      {/* Project Pack Modal */}
      <ProjectPackModal
        project={activePackProject}
        onClose={() => setActivePackProject(null)}
      />

      {/* Volunteer Registration Modal */}
      <VolunteerModal
        isOpen={isVolunteerModalOpen}
        onClose={() => setIsVolunteerModalOpen(false)}
        preselectedSkill={selectedVolunteerSkill}
      />
    </div>
  );
};
