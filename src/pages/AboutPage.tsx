import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  ShieldCheck,
  Building,
  CheckCircle2,
  FileEdit,
  Send,
  Scale,
  BookOpen,
} from "lucide-react";
import { Breadcrumb } from "../components/shared/Breadcrumb";
import { FormFieldError } from "../components/shared/FormFieldError";
import { NextStepBanner } from "../components/shared/NextStepBanner";
import { registerCorrectionRequest } from "../data/requestService";
import { useToast } from "../context/ToastContext";
import type { CorrectionRequest } from "../types";

export const AboutPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language as "gu" | "en";
  const { showToast } = useToast();

  // State for correction request form
  const [correctionTopic, setCorrectionTopic] = useState("");
  const [pageUrl, setPageUrl] = useState("");
  const [description, setDescription] = useState("");
  const [contactInfo, setContactInfo] = useState("");
  const [submittedCorrection, setSubmittedCorrection] =
    useState<CorrectionRequest | null>(null);
  const [correctionError, setCorrectionError] = useState<string | null>(null);
  const [correctionSuggestion, setCorrectionSuggestion] = useState<string | null>(
    null
  );

  const clearCorrectionError = () => {
    if (correctionError) setCorrectionError(null);
    if (correctionSuggestion) setCorrectionSuggestion(null);
  };

  const handleSubmitCorrection = (e: React.FormEvent) => {
    e.preventDefault();
    setCorrectionError(null);
    setCorrectionSuggestion(null);

    const result = registerCorrectionRequest({
      topic: correctionTopic,
      pageUrl,
      description,
      contactInfo,
    });

    if (!result.ok || !result.record) {
      const msg =
        result.error?.[lang] ??
        (lang === "gu"
          ? "સુધારા વિનંતી સબમિટ થઈ શકી નથી."
          : "Could not submit correction request.");
      setCorrectionError(msg);
      setCorrectionSuggestion(result.suggestion?.[lang] ?? null);
      showToast(msg, result.status === "duplicate" ? "warning" : "error");
      return;
    }

    setSubmittedCorrection(result.record);
    showToast(
      lang === "gu"
        ? "માહિતી સુધારા વિનંતી સફળતાપૂર્વક મોકલાઈ છે!"
        : "Correction request submitted successfully!",
      "success"
    );
  };

  return (
    <div className="min-h-screen bg-[#fafaf8] pb-16">
      {/* ── Header ── */}
      <section className="bg-[#0a1528] text-white py-12 px-4 border-b border-white/10">
        <div className="max-w-[1720px] mx-auto text-center px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[{ label: t("nav.about") }]}
            className="!text-slate-300 justify-center mb-2"
          />
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-black mb-2 tracking-tight text-white">
            {t("about.title")}
          </h1>
          <p className="text-xs sm:text-base text-slate-300 max-w-xl mx-auto leading-relaxed">
            {lang === "gu"
              ? "વેજાગામ ગ્રામ પ્લેટફોર્મની પારદર્શિતા, જવાબદારી અને સંપર્ક વિગતો."
              : "Transparency, governance structure, and contact information for the Vejagam platform."}
          </p>
        </div>
      </section>

      <main className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        {/* Governance / Organization Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Who built this */}
          <div className="bento-card p-6 border border-slate-200 bg-white flex flex-col justify-between">
            <div>
              <div className="w-11 h-11 rounded-2xl bg-orange-50 text-orange-700 flex items-center justify-center mb-3 border border-orange-200">
                <Building size={22} />
              </div>
              <h2 className="text-base sm:text-lg font-black text-slate-900 mb-2">
                {t("about.whoBuilt")}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                {t("about.whoBuiltDesc")}
              </p>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs text-slate-600">
              {lang === "gu"
                ? "આ પ્લેટફોર્મ ગ્રામીણ ઇન્ટર્નશિપ હેઠળ ગામના સામાજિક-આર્થિક વિકાસ, પારદર્શક સમસ્યા નિવારણ અને સહયોગી પ્રોજેક્ટ્સને વેગ આપવા માટે વિકસાવવામાં આવ્યું છે."
                : "Initiated during the rural internship program to accelerate evidence-backed problem resolution and community-led donor partnerships."}
            </div>
          </div>

          {/* Who runs the site */}
          <div className="bento-card p-6 border border-slate-200 bg-white flex flex-col justify-between">
            <div>
              <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-3 border border-emerald-200">
                <ShieldCheck size={22} />
              </div>
              <h2 className="text-base sm:text-lg font-black text-slate-900 mb-2">
                {t("about.whoRuns")}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                {t("about.whoRunsDesc")}
              </p>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs text-slate-600">
              {lang === "gu"
                ? "વેજાગામ ગ્રામ પંચાયત, સરપંચ અને તલાટીની સંમતિ સાથે ગામના બે પ્રશિક્ષિત સ્થાનિક યુવાનો (ડિજિટલ સાથી) દ્વારા દૈનિક સંચાલન થાય છે."
                : "Operated in formal alignment with the Gram Panchayat, Sarpanch, and Talati, managed day-to-day by trained local youth (Digital Sathis)."}
            </div>
          </div>
        </div>

        {/* Correction & Feedback Request Form */}
        <section id="feedback" className="bento-card p-6 sm:p-8 border border-slate-200 bg-white">
          <div className="flex items-center gap-2 mb-2">
            <FileEdit className="text-orange-700" size={22} />
            <h2 className="text-xl font-black text-slate-900">
              {t("about.corrections")}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 mb-6">
            {t("about.correctionsDesc")}
          </p>

          {submittedCorrection ? (
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center animate-toast-spring">
              <CheckCircle2 className="text-emerald-700 mx-auto mb-2" size={32} />
              <h3 className="text-base font-black text-emerald-950 mb-1">
                {lang === "gu" ? "સુધારાની વિનંતી સફળતાપૂર્વક મોકલાઈ છે" : "Correction Request Submitted Successfully"}
              </h3>
              <p className="text-xs text-emerald-800 max-w-md mx-auto mb-3">
                {lang === "gu"
                  ? "અમારી મોડરેશન ટીમ ૨૪ કલાકમાં આ વિગતની ચકાસણી કરીને જરૂરી સુધારો કરશે."
                  : "Thank you. Our moderation team will verify the information against source documents within 24 hours."}
              </p>
              <div className="text-[11px] font-mono font-bold text-emerald-900 bg-white/80 inline-block px-3 py-1 rounded-full border border-emerald-200 mb-4">
                {lang === "gu" ? "સંદર્ભ નંબર:" : "Reference ID:"} {submittedCorrection.id}
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedCorrection(null);
                    setDescription("");
                    setCorrectionTopic("");
                    setPageUrl("");
                    setContactInfo("");
                    setCorrectionError(null);
                    setCorrectionSuggestion(null);
                  }}
                  className="btn-secondary text-xs px-4 py-1.5"
                >
                  {lang === "gu" ? "બીજી વિનંતી મોકલો" : "Submit another request"}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmitCorrection} noValidate className="space-y-4">
              {correctionError && (
                <FormFieldError
                  error={correctionError}
                  suggestion={correctionSuggestion}
                />
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="corr-topic" className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    {lang === "gu" ? "વિષય / પેજનું નામ" : "Topic / Page Reference"}
                  </label>
                  <input
                    id="corr-topic"
                    type="text"
                    required
                    value={correctionTopic}
                    onChange={(e) => {
                      setCorrectionTopic(e.target.value);
                      clearCorrectionError();
                    }}
                    placeholder={lang === "gu" ? "દા.ત. વસ્તી આંકડા, પાણીની સમસ્યા" : "e.g. Census figure, water case"}
                    className="w-full px-3.5 py-2.5 text-xs sm:text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-600 focus:outline-none bg-white font-medium"
                  />
                </div>
                <div>
                  <label htmlFor="corr-url" className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    {lang === "gu" ? "વેબસાઇટ લિંક અથવા સેક્શન (વૈકલ્પિક)" : "Page URL or Section (Optional)"}
                  </label>
                  <input
                    id="corr-url"
                    type="text"
                    value={pageUrl}
                    onChange={(e) => {
                      setPageUrl(e.target.value);
                      clearCorrectionError();
                    }}
                    placeholder="/village અથવા /problems/p1"
                    className="w-full px-3.5 py-2.5 text-xs sm:text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-600 focus:outline-none bg-white font-medium"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="corr-desc" className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  {lang === "gu" ? "ભૂલની વિગત અને સાચી માહિતી" : "Inaccuracy Description & Correct Evidence"}
                </label>
                <textarea
                  id="corr-desc"
                  rows={3}
                  required
                  value={description}
                  onChange={(e) => {
                    setDescription(e.target.value);
                    clearCorrectionError();
                  }}
                  placeholder={
                    lang === "gu"
                      ? "કઈ માહિતી સુધારવાની જરૂર છે અને તેનો સત્તાવાર આધાર શું છે તે જણાવો..."
                      : "Describe what is inaccurate, why, and what the correct evidence-based figure should be..."
                  }
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-600 focus:outline-none bg-white font-medium"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="corr-contact" className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    {lang === "gu" ? "તમારો સંપર્ક (વૈકલ્પિક)" : "Your Contact Email or Phone (Optional)"}
                  </label>
                  <input
                    id="corr-contact"
                    type="text"
                    value={contactInfo}
                    onChange={(e) => {
                      setContactInfo(e.target.value);
                      clearCorrectionError();
                    }}
                    placeholder={lang === "gu" ? "ચકાસણી માટે સંપર્ક કરવા માંગતા હોવ તો" : "If you wish us to follow up"}
                    className="w-full px-3.5 py-2.5 text-xs sm:text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-600 focus:outline-none bg-white font-medium"
                  />
                </div>
                <div className="flex items-end">
                  <button
                    type="submit"
                    className="btn-primary w-full sm:w-auto text-xs font-bold py-2.5 px-6 inline-flex items-center justify-center gap-2"
                  >
                    <Send size={15} />
                    <span>{lang === "gu" ? "વિનંતી સબમિટ કરો" : "Submit Correction"}</span>
                  </button>
                </div>
              </div>
            </form>
          )}
        </section>

        {/* ── Official Statutory Disclosures (GIGW 3.0 Compliance) ── */}
        <section className="space-y-6">
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 border-b border-slate-200 pb-3">
            {lang === "gu" ? "વહીવટી અને વૈધાનિક જાહેરનામા (GIGW 3.0 Compliance)" : "Administrative & Statutory Disclosures (GIGW 3.0)"}
          </h2>

          {/* Right to Information (RTI) */}
          <div id="rti" className="bento-card p-6 border-l-4 border-l-orange-600 bg-white">
            <div className="flex items-center gap-2 mb-2">
              <Scale className="text-orange-700" size={20} />
              <h3 className="text-base font-extrabold text-slate-900">
                {lang === "gu" ? "માહિતી અધિકાર અધિનિયમ ૨૦૦૫ (RTI Act 2005 - Section 4(1)(b))" : "Right to Information Act 2005 (RTI 4(1)(b) Proactive Disclosures)"}
              </h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed mb-4">
              {lang === "gu"
                ? "માહિતી અધિકાર અધિનિયમ ૨૦૦૫ હેઠળ નાગરિકોને વેજાગામ ગ્રામ પંચાયતના રેકોર્ડ્સ, હિસાબો અને ઠરાવોની ચકાસણી કરવાનો કાનૂની અધિકાર છે."
                : "In accordance with Section 4(1)(b) of the RTI Act 2005, public authority information, fee structures, and designated appellate officers are proactively disclosed."}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs bg-slate-50 p-4 rounded-xl border border-slate-200">
              <div>
                <strong className="block text-slate-800 mb-1">
                  {lang === "gu" ? "જાહેર માહિતી અધિકારી (PIO):" : "Public Information Officer (PIO):"}
                </strong>
                <p className="text-slate-600">
                  {lang === "gu"
                    ? "તલાટી-કમ-મંત્રીશ્રી, વેજાગામ ગ્રામ પંચાયત કચેરી, રાજકોટ તાલુકો."
                    : "Talati-cum-Mantri, Vejagam Gram Panchayat Office, Rajkot Taluka."}
                </p>
              </div>
              <div>
                <strong className="block text-slate-800 mb-1">
                  {lang === "gu" ? "પ્રથમ અપીલ સત્તાધિકારી (FAA):" : "First Appellate Authority (FAA):"}
                </strong>
                <p className="text-slate-600">
                  {lang === "gu"
                    ? "તાલુકા વિકાસ અધિકારીશ્રી (TDO), તાલુકા પંચાયત કચેરી, રાજકોટ."
                    : "Taluka Development Officer (TDO), Taluka Panchayat Office, Rajkot."}
                </p>
              </div>
            </div>
          </div>

          {/* Citizen's Charter */}
          <div id="charter" className="bento-card p-6 border-l-4 border-l-emerald-600 bg-white">
            <div className="flex items-center gap-2 mb-2">
              <BookOpen className="text-emerald-700" size={20} />
              <h3 className="text-base font-extrabold text-slate-900">
                {lang === "gu" ? "નાગરિક અધિકારપત્ર (Citizen's Charter)" : "Citizen's Charter & Service Delivery Commitments"}
              </h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed mb-4">
              {lang === "gu"
                ? "ગુજરાત પંચાયત સેવા અધિનિયમ અંતર્ગત ગ્રામજનોને મળવાપાત્ર સેવાઓની સમયમર્યાદા:"
                : "Standard service guarantee timelines committed by the Gram Panchayat for transparent citizen services:"}
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-100 text-slate-800 font-bold border-b border-slate-200">
                    <th className="p-2.5">{lang === "gu" ? "સેવાનું નામ" : "Service Name"}</th>
                    <th className="p-2.5">{lang === "gu" ? "જરૂરી પુરાવા" : "Required Proofs"}</th>
                    <th className="p-2.5">{lang === "gu" ? "મહત્તમ સમયમર્યાદા" : "Guaranteed SLA"}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  <tr>
                    <td className="p-2.5 font-medium">{lang === "gu" ? "જન્મ / મરણ નોંધણી પ્રમાણપત્ર" : "Birth / Death Registration"}</td>
                    <td className="p-2.5">{lang === "gu" ? "હોસ્પિટલ કાપલી / આધાર કાર્ડ" : "Hospital Discharge / Aadhaar"}</td>
                    <td className="p-2.5 font-bold text-emerald-800">{lang === "gu" ? "૩ કામકાજના દિવસો" : "3 Working Days"}</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-medium">{lang === "gu" ? "મિલકત આકારણી / વેરા પહોંચ" : "Property Tax & Assessment Receipt"}</td>
                    <td className="p-2.5">{lang === "gu" ? "મિલકત નંબર / અગાઉની પહોંચ" : "Property No. / Prior Receipt"}</td>
                    <td className="p-2.5 font-bold text-emerald-800">{lang === "gu" ? "તાત્કાલિક / ૨૪ કલાક" : "Immediate / 24 Hours"}</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-medium">{lang === "gu" ? "સ્ટ્રીટ લાઇટ / કચરા સફાઈ ફરિયાદ" : "Street Light & Sanitation Grievance"}</td>
                    <td className="p-2.5">{lang === "gu" ? "સ્થળ વિગત / ફોટો" : "Location description"}</td>
                    <td className="p-2.5 font-bold text-emerald-800">{lang === "gu" ? "૪૮ કલાકની અંદર" : "Within 48 Hours"}</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-medium">{lang === "gu" ? "પીવાના પાણી પાઇપલાઇન સમારકામ" : "Drinking Water Pipeline Leakage Repair"}</td>
                    <td className="p-2.5">{lang === "gu" ? "સ્થળ / લાઇન વિગત" : "Pipeline area"}</td>
                    <td className="p-2.5 font-bold text-emerald-800">{lang === "gu" ? "૨૪ થી ૪૮ કલાક" : "24 to 48 Hours"}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Privacy Policy */}
          <div id="privacy" className="bento-card p-6 border border-slate-200 bg-white">
            <h3 className="text-base font-extrabold text-slate-900 mb-2">
              {lang === "gu" ? "ગોપનીયતા નીતિ (Privacy Policy & DPDP Act 2023)" : "Privacy Policy (DPDP Act 2023)"}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              {lang === "gu"
                ? "અમે નાગરિકોની અંગત ઓળખ અને ફોન નંબર જાહેર કરતા નથી. અનામી સમસ્યા નોંધણીનું સંપૂર્ણ સ્વાતંત્ર્ય ઉપલબ્ધ છે. ડિજિટલ પર્સનલ ડેટા પ્રોટેક્શન એક્ટ ૨૦૨૩ હેઠળ તમામ ડેટા સુરક્ષિત રાખવામાં આવે છે."
                : "Fully aligned with India's Digital Personal Data Protection Act 2023. Reporter numbers and private identities remain strictly confidential and are not published in public case logs."}
            </p>
          </div>

          {/* Terms of Service */}
          <div id="terms" className="bento-card p-6 border border-slate-200 bg-white">
            <h3 className="text-base font-extrabold text-slate-900 mb-2">
              {lang === "gu" ? "નિયમો અને શરતો (Terms of Service)" : "Terms of Service & Usage"}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              {lang === "gu"
                ? "આ પ્લેટફોર્મ વેજાગામ ગ્રામ પંચાયતના નાગરિકો, સહયોગીઓ અને પંચાયત સભ્યો માટે પારદર્શક માહિતી અને સહયોગ અર્થે તૈયાર કરવામાં આવ્યું છે."
                : "This website is maintained by community volunteers in support of Vejagam Gram Panchayat to provide verified information and grievance resolution trails."}
            </p>
          </div>

          {/* Accessibility Statement */}
          <div id="accessibility" className="bento-card p-6 border border-slate-200 bg-white">
            <h3 className="text-base font-extrabold text-slate-900 mb-2">
              {lang === "gu" ? "સુગમ્યતા નિવેદન (Accessibility Statement)" : "Citizen Accessibility Statement"}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              {lang === "gu"
                ? "વેજાગામ પોર્ટલ રાષ્ટ્રીય ડિજિટલ માપદંડો, ભારત સરકારના GIGW 3.0 તથા WCAG 2.1 AA સ્તર અનુસાર નિર્મિત છે. દિવ્યાંગ નાગરિકો માટે હાઇ કોન્ટ્રાસ્ટ, સ્ક્રીન રીડર સુલભતા અને અક્ષર કદ નિયંત્રણ ઉપલબ્ધ છે."
                : "Built following WCAG 2.1 AA and GIGW 3.0 guidelines. High contrast modes, dyslexia readable font, text-to-speech, and keyboard navigation are supported throughout."}
            </p>
          </div>

          {/* Screen Reader Access Guide (GIGW 3.0 Mandate) */}
          <div id="screen-reader" className="bento-card p-6 border border-slate-200 bg-white space-y-4">
            <h3 className="text-base font-extrabold text-slate-900 mb-1">
              {lang === "gu" ? "સ્ક્રીન રીડર સુલભતા માહિતી (Screen Reader Access)" : "Screen Reader Access Information"}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              {lang === "gu"
                ? "દ્રષ્ટિહીન અથવા ઓછી દ્રષ્ટિ ધરાવતા નાગરિકો પોર્ટલ સરળતાથી ઍક્સેસ કરી શકે તે માટે નીચેના સહાયક સ્ક્રીન રીડર સૉફ્ટવેર સાથે પોર્ટલ સંપૂર્ણપણે સુસંગત છે:"
                : "This portal complies with Indian Government Web Guidelines (GIGW 3.0) and works smoothly with major screen reader technologies:"}
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border border-slate-200 rounded-xl overflow-hidden">
                <thead className="bg-slate-100 text-slate-700 font-bold">
                  <tr>
                    <th className="p-2.5 border-b border-slate-200">Screen Reader</th>
                    <th className="p-2.5 border-b border-slate-200">Platform / Website</th>
                    <th className="p-2.5 border-b border-slate-200">Cost / Type</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-600">
                  <tr>
                    <td className="p-2.5 font-bold text-slate-900">NVDA (NonVisual Desktop Access)</td>
                    <td className="p-2.5"><a href="https://www.nvaccess.org/" target="_blank" rel="noopener noreferrer" className="text-orange-700 hover:underline">nvaccess.org</a></td>
                    <td className="p-2.5 text-emerald-700 font-medium">Free / Open Source</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-bold text-slate-900">JAWS (Job Access With Speech)</td>
                    <td className="p-2.5"><a href="https://www.freedomscientific.com/" target="_blank" rel="noopener noreferrer" className="text-orange-700 hover:underline">freedomscientific.com</a></td>
                    <td className="p-2.5">Commercial</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-bold text-slate-900">TalkBack</td>
                    <td className="p-2.5">Android OS Settings &gt; Accessibility</td>
                    <td className="p-2.5 text-emerald-700 font-medium">Built-in (Android)</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-bold text-slate-900">VoiceOver</td>
                    <td className="p-2.5">Apple iOS / macOS Settings &gt; Accessibility</td>
                    <td className="p-2.5 text-emerald-700 font-medium">Built-in (Apple)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Hyperlink Policy */}
          <div id="hyperlink" className="bento-card p-6 border border-slate-200 bg-white">
            <h3 className="text-base font-extrabold text-slate-900 mb-2">
              {lang === "gu" ? "હાઇપરલિંકિંગ નીતિ (Hyperlinking Policy)" : "Hyperlinking Policy"}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              {lang === "gu"
                ? "આ પોર્ટલ પરથી સરકારી પોર્ટલ્સ (જેમ કે ગુજરાત SWAGAT, ડિજિટલ ગુજરાત) ની અધિકૃત બાહ્ય લિંક્સ આપવામાં આવેલ છે. બાહ્ય સાઇટ્સની સામગ્રી અને ગોપનીયતા નીતિઓ માટે તે સંબંધિત વિભાગો જવાબદાર રહે છે."
                : "External links to Government portals are provided for citizen convenience. Users visiting external sites are subject to their respective terms and privacy policies."}
            </p>
          </div>

          {/* Copyright Policy */}
          <div id="copyright" className="bento-card p-6 border border-slate-200 bg-white">
            <h3 className="text-base font-extrabold text-slate-900 mb-2">
              {lang === "gu" ? "કૉપિરાઇટ નીતિ (Copyright Policy)" : "Copyright & Attribution Policy"}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              {lang === "gu"
                ? "આ પોર્ટલ પર પ્રદર્શિત સામગ્રી કોઈપણ યોગ્ય માધ્યમમાં વેજાગામ ગ્રામ પંચાયતનો સ્પષ્ટ સંદર્ભ આપીને સાર્વજનિક ઉપયોગમાં લઈ શકાશે."
                : "Material featured on this portal may be reproduced free of charge in any format or media with explicit attribution to Vejagam Gram Panchayat."}
            </p>
          </div>

          {/* Official Disclaimer */}
          <div id="disclaimer" className="bento-card p-6 border border-slate-200 bg-white">
            <h3 className="text-base font-extrabold text-slate-900 mb-2">
              {lang === "gu" ? "અસ્વીકરણ (Disclaimer)" : "Official Disclaimer"}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              {lang === "gu"
                ? "આ પોર્ટલ વેજાગામ ગ્રામ પંચાયતના સહયોગમાં સંચાલિત સામુદાયિક પહેલ છે. કાનૂની વિવાદ કે અર્થઘટન સંદર્ભે અધિકૃત સરકારી રાજપત્ર (Gazette) અને ગ્રામ પંચાયત ઠરાવ પુસ્તકના ભૌતિક દસ્તાવેજો આખરી ગણાશે."
                : "This portal is a community digital initiative operated in support of Vejagam Gram Panchayat. For all legal and statutory administrative interpretations, physical resolution registers and Government Gazettes shall prevail."}
            </p>
          </div>
        </section>

        {/* ── Relevant Next Step (Phase 4) ─────────────────────── */}
        <NextStepBanner
          title={
            lang === "gu"
              ? "વેજાગામ પોર્ટલ પર આપનું યોગદાન આપવા માંગો છો?"
              : "Ready to get involved with Vejagam?"
          }
          subtitle={
            lang === "gu"
              ? "ગામની સક્રિય સમસ્યાઓ જુઓ, અથવા પંચાયતના વિકાસ પ્રોજેક્ટ્સમાં સહયોગ કરો."
              : "Explore open community grievances or partner with us on priority rural development works."
          }
          primaryAction={{
            label: lang === "gu" ? "ગામની સમસ્યાઓ જુઓ" : "Explore Open Grievances",
            to: "/problems",
          }}
          secondaryAction={{
            label: lang === "gu" ? "પ્રોજેક્ટ્સમાં સહાય કરો" : "Support Village Projects",
            to: "/help",
          }}
        />
      </main>
    </div>
  );
};
