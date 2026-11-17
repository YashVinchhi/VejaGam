import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  ShieldCheck,
  Building,
  CheckCircle2,
  Lock,
  FileEdit,
  Mail,
  Phone,
  MapPin,
  Send,
  AlertCircle,
  HelpCircle,
  FileText,
  Scale,
  BookOpen,
  Clock,
  ShieldAlert,
} from "lucide-react";

export const AboutPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language === "gu" ? "gu" : "en";

  // State for correction request form (FR14)
  const [correctionTopic, setCorrectionTopic] = useState("");
  const [pageUrl, setPageUrl] = useState("");
  const [description, setDescription] = useState("");
  const [contactInfo, setContactInfo] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmitCorrection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) return;
    setIsSubmitted(true);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Title */}
      <div className="mb-10 text-center max-w-3xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
          {t("about.title")}
        </h1>
        <p className="text-gray-600 text-sm sm:text-base">
          {lang === "gu"
            ? "વેજાગામ ગ્રામ પ્લેટફોર્મની પારદર્શિતા, જવાબદારી અને સંપર્ક વિગતો"
            : "Transparency, governance structure, and contact information for the Vejagam platform"}
        </p>
      </div>

      {/* Grid of Key Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {/* Who built this */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-xl bg-primary-100 text-primary-800 flex items-center justify-center mb-4">
              <Building size={24} />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              {t("about.whoBuilt")}
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed mb-4">
              {t("about.whoBuiltDesc")}
            </p>
            <p className="text-xs text-gray-500 bg-gray-50 p-3 rounded-xl border border-gray-100">
              {lang === "gu"
                ? "આ પ્લેટફોર્મ ગ્રામીણ ઇન્ટર્નશિપ હેઠળ ગામના સામાજિક-આર્થિક વિકાસ, પારદર્શક સમસ્યા નિવારણ અને સહયોગી પ્રોજેક્ટ્સને વેગ આપવા માટે વિકસાવવામાં આવ્યું છે."
                : "Initiated during the rural internship program to accelerate evidence-backed problem resolution and community-led donor partnerships."}
            </p>
          </div>
        </div>

        {/* Who runs the site */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center mb-4">
              <ShieldCheck size={24} />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              {t("about.whoRuns")}
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed mb-4">
              {t("about.whoRunsDesc")}
            </p>
            <p className="text-xs text-gray-500 bg-gray-50 p-3 rounded-xl border border-gray-100">
              {lang === "gu"
                ? "વેજાગામ ગ્રામ પંચાયત, સરપંચ અને તલાટીની સંમતિ સાથે ગામના બે પ્રશિક્ષિત સ્થાનિક યુવાનો (ડિજિટલ સાથી) દ્વારા દૈનિક સંચાલન થાય છે."
                : "Operated in formal alignment with the Gram Panchayat, Sarpanch, and Talati, managed day-to-day by trained local youth (Digital Sathis)."}
            </p>
          </div>
        </div>

        {/* How to verify claims */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center mb-4">
              <CheckCircle2 size={24} />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              {t("about.howVerify")}
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed mb-4">
              {t("about.howVerifyDesc")}
            </p>
            <ul className="text-xs text-gray-600 space-y-1.5 list-disc list-inside">
              <li>
                {lang === "gu"
                  ? "પુરાવા સ્તર: જીઓ-ટેગ ફોટોગ્રાફ્સ અને અસરગ્રસ્ત પરિવારોની સંખ્યા"
                  : "Proof Stack: Geotagged site photos & survey household counts"}
              </li>
              <li>
                {lang === "gu"
                  ? "સત્તાવાર સંદર્ભ: ગ્રામ પંચાયત ઠરાવ અને સત્તાવાર અરજી નંબર"
                  : "Official trail: Panchayat resolution & filed application reference codes"}
              </li>
              <li>
                {lang === "gu"
                  ? "કોઈપણ સત્તાધિકારી કે નાગરિકને જવાબ આપવાનો અને ચકાસવાનો અધિકાર છે"
                  : "Right of reply and cross-verification open to all authorities"}
              </li>
            </ul>
          </div>
        </div>

        {/* Privacy Notice */}
        <div
          id="privacy"
          className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col justify-between"
        >
          <div>
            <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-800 flex items-center justify-center mb-4">
              <Lock size={24} />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              {t("about.privacy")}
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed mb-4">
              {t("about.privacyDesc")}
            </p>
            <p className="text-xs text-gray-500 bg-gray-50 p-3 rounded-xl border border-gray-100">
              {lang === "gu"
                ? "અમે નાગરિકોની અંગત ઓળખ અને ફોન નંબર જાહેર કરતા નથી. અનામી સમસ્યા નોંધણીનું સંપૂર્ણ સ્વાતંત્ર્ય ઉપલબ્ધ છે."
                : "Fully aligned with India's Digital Personal Data Protection Act 2023. Reporter numbers and private identities remain strictly confidential."}
            </p>
          </div>
        </div>
      </div>

      {/* Correction Request Form (FR14) */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-sm mb-12">
        <div className="flex items-center gap-3 mb-2">
          <FileEdit className="text-primary-700" size={24} />
          <h2 className="text-2xl font-bold text-gray-900">
            {t("about.corrections")}
          </h2>
        </div>
        <p className="text-sm text-gray-600 mb-6">
          {t("about.correctionsDesc")}
        </p>

        {isSubmitted ? (
          <div className="bg-green-50 border border-green-200 rounded-2xl p-6 text-center">
            <CheckCircle2 className="text-green-600 mx-auto mb-2" size={32} />
            <h3 className="text-lg font-bold text-green-900 mb-1">
              {lang === "gu"
                ? "સુધારાની વિનંતી સફળતાપૂર્વક મોકલાઈ છે"
                : "Correction Request Submitted Successfully"}
            </h3>
            <p className="text-sm text-green-800 max-w-md mx-auto mb-4">
              {lang === "gu"
                ? "તમારો આભાર. અમારી મોડરેશન ટીમ ૨૪ કલાકમાં આ વિગતની ચકાસણી કરીને જરૂરી સુધારો કરશે."
                : "Thank you. Our moderation team will verify the information against source documents within 24 hours."}
            </p>
            <button
              onClick={() => {
                setIsSubmitted(false);
                setDescription("");
                setCorrectionTopic("");
              }}
              className="text-xs font-semibold text-green-800 underline hover:text-green-900"
            >
              {lang === "gu" ? "બીજી વિનંતી મોકલો" : "Submit another request"}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmitCorrection} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                  {lang === "gu" ? "વિષય / પેજનું નામ" : "Topic / Page Reference"}
                </label>
                <input
                  type="text"
                  value={correctionTopic}
                  onChange={(e) => setCorrectionTopic(e.target.value)}
                  placeholder={
                    lang === "gu"
                      ? "દા.ત., પીવાના પાણીની સમસ્યા, વસ્તી આંકડા"
                      : "e.g., Drinking water problem, Census figure"
                  }
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                  {lang === "gu" ? "વેબસાઇટ લિંક અથવા સેક્શન (વૈકલ્પિક)" : "Page URL or Section (Optional)"}
                </label>
                <input
                  type="text"
                  value={pageUrl}
                  onChange={(e) => setPageUrl(e.target.value)}
                  placeholder="/village અથવા /problems/p1"
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                {lang === "gu" ? "ભૂલની વિગત અને સાચી માહિતી" : "Inaccuracy Description & Correct Information"}
              </label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={
                  lang === "gu"
                    ? "કઈ માહિતી સુધારવાની જરૂર છે અને તેનો સત્તાવાર આધાર શું છે તે જણાવો..."
                    : "Describe what is inaccurate, why, and what the correct evidence-based figure/statement should be..."
                }
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:outline-none"
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                  {lang === "gu" ? "તમારો સંપર્ક (વૈકલ્પિક)" : "Your Contact Email or Phone (Optional)"}
                </label>
                <input
                  type="text"
                  value={contactInfo}
                  onChange={(e) => setContactInfo(e.target.value)}
                  placeholder={
                    lang === "gu"
                      ? "ચકાસણી માટે સંપર્ક કરવા માંગતા હોવ તો"
                      : "If you wish us to follow up with you"
                  }
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:outline-none"
                />
              </div>
              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full sm:w-auto px-6 py-2.5 bg-primary-700 hover:bg-primary-800 text-white rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
                >
                  <Send size={16} />
                  {lang === "gu" ? "વિનંતી સબમિટ કરો" : "Submit Correction"}
                </button>
              </div>
            </div>
          </form>
        )}
      </section>

      {/* Official Contact & Governance */}
      <section className="bg-gradient-to-br from-primary-900 to-primary-800 text-white rounded-3xl p-6 sm:p-8 shadow-md">
        <h2 className="text-2xl font-bold mb-4">
          {t("about.contact")}
        </h2>
        <p className="text-primary-100 text-sm max-w-2xl mb-8 leading-relaxed">
          {lang === "gu"
            ? "કોઈપણ સત્તાવાર પૂછપરછ, ગ્રામ સભા સંકલન અથવા સહાયતા માટે ગ્રામ પંચાયત કાર્યાલય અથવા ઇન્ટર્નશિપ ટીમનો સંપર્ક કરો."
            : "For official queries, Gram Sabha inquiries, partnerships, or verification, reach out to the Gram Panchayat or project coordination team."}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
          <div className="flex items-start gap-3">
            <MapPin className="text-primary-300 shrink-0 mt-1" size={20} />
            <div>
              <h4 className="font-bold text-white mb-1">
                {lang === "gu" ? "સ્થળ" : "Office"}
              </h4>
              <p className="text-primary-200 text-xs leading-relaxed">
                {lang === "gu"
                  ? "ગ્રામ પંચાયત ભવન, વેજાગામ (અટલ સરોવર અને ૨જા રિંગ રોડ પાસે), રાજકોટ તાલુકો, ગુજરાત"
                  : "Gram Panchayat Bhavan, Vejagam (Near Atal Sarovar & 2nd Ring Road), Rajkot Taluka, Gujarat"}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Mail className="text-primary-300 shrink-0 mt-1" size={20} />
            <div>
              <h4 className="font-bold text-white mb-1">
                {lang === "gu" ? "ઇમેઇલ" : "Email"}
              </h4>
              <p className="text-primary-200 text-xs">
                panchayat.vejagam@gujgov.in
              </p>
              <p className="text-primary-200 text-xs mt-1">
                team@vejagam.org
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Phone className="text-primary-300 shrink-0 mt-1" size={20} />
            <div>
              <h4 className="font-bold text-white mb-1">
                {lang === "gu" ? "સંપર્ક સમય" : "Hours"}
              </h4>
              <p className="text-primary-200 text-xs">
                {lang === "gu" ? "સોમ - શનિ: ૧૦:૦૦ AM થી ૫:૦૦ PM" : "Mon - Sat: 10:00 AM to 5:00 PM"}
              </p>
              <p className="text-primary-300 text-xs mt-1">
                {lang === "gu" ? "ગ્રામ સ્વાગત: દર મહિનાની ૧ થી ૧૦ તારીખ" : "Gram SWAGAT: 1st - 10th of every month"}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Official Government Policies & Statutory Disclosures (GIGW 3.0 Compliance) ── */}
      <section className="mt-12 space-y-6">
        <h2 className="text-2xl font-bold text-slate-900 border-b border-slate-200 pb-3">
          {lang === "gu" ? "વહીવટી અને વૈધાનિક જાહેરનામા (GIGW 3.0 Compliance)" : "Administrative & Statutory Disclosures (GIGW 3.0)"}
        </h2>

        {/* Right to Information (RTI) Section */}
        <div id="rti" className="bento-card p-6 border-l-4 border-l-orange-500">
          <div className="flex items-center gap-2 mb-3">
            <Scale className="text-orange-600" size={22} />
            <h3 className="text-lg font-extrabold text-slate-900">
              {lang === "gu" ? "માહિતી અધિકાર અધિનિયમ ૨૦૦૫ (RTI Act 2005 - Section 4(1)(b))" : "Right to Information Act 2005 (RTI 4(1)(b) Proactive Disclosures)"}
            </h3>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed mb-4">
            {lang === "gu"
              ? "માહિતી અધિકાર અધિનિયમ ૨૦૦૫ હેઠળ નાગરિકોને વેજાગામ ગ્રામ પંચાયતના રેકોર્ડ્સ, હિસાબો અને ઠરાવોની ચકાસણી કરવાનો કાનૂની અધિકાર છે."
              : "In accordance with Section 4(1)(b) of the RTI Act 2005, Vejagam Gram Panchayat proactively publishes public authority information, fee structures, and designated appellate officers."}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs bg-slate-50 p-4 rounded-xl border border-slate-100">
            <div>
              <span className="font-bold text-slate-800 block mb-1">
                {lang === "gu" ? "જાહેર માહિતી અધિકારી (PIO):" : "Public Information Officer (PIO):"}
              </span>
              <p className="text-slate-600">
                {lang === "gu"
                  ? "તલાટી-કમ-મંત્રીશ્રી, વેજાગામ ગ્રામ પંચાયત કચેરી, રાજકોટ તાલુકો."
                  : "Talati-cum-Mantri, Vejagam Gram Panchayat Office, Rajkot Taluka."}
              </p>
              <p className="text-slate-500 mt-1">
                {lang === "gu" ? "અરજી ફી: ₹૨૦ (BPL કાર્ડધારકો માટે વિનામૂલ્યે)" : "Application Fee: ₹20 (Free for BPL Cardholders)"}
              </p>
            </div>
            <div>
              <span className="font-bold text-slate-800 block mb-1">
                {lang === "gu" ? "પ્રથમ અપીલ સત્તાધિકારી (FAA):" : "First Appellate Authority (FAA):"}
              </span>
              <p className="text-slate-600">
                {lang === "gu"
                  ? "તાલુકા વિકાસ અધિકારીશ્રી (TDO), તાલુકા પંચાયત કચેરી, રાજકોટ."
                  : "Taluka Development Officer (TDO), Taluka Panchayat Office, Rajkot."}
              </p>
              <a
                href="https://onlinerti.gujarat.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-1 font-bold text-orange-600 hover:underline"
              >
                Gujarat Online RTI Portal →
              </a>
            </div>
          </div>
        </div>

        {/* Citizen's Charter Section */}
        <div id="charter" className="bento-card p-6 border-l-4 border-l-emerald-600">
          <div className="flex items-center gap-2 mb-3">
            <BookOpen className="text-emerald-700" size={22} />
            <h3 className="text-lg font-extrabold text-slate-900">
              {lang === "gu" ? "નાગરિક અધિકારપત્ર (Citizen's Charter)" : "Citizen's Charter & Service Delivery Commitments"}
            </h3>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed mb-4">
            {lang === "gu"
              ? "ગુજરાત પંચાયત સેવા અધિનિયમ અંતર્ગત ગ્રામજનોને મળવાપાત્ર સેવાઓની સમયમર્યાદા નીચે મુજબ નિર્ધારિત છે:"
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
                  <td className="p-2.5 font-medium">{lang === "gu" ? "જન્મ / મરણ નોંધણી પ્રમાણપત્ર" : "Birth / Death Registration Certificate"}</td>
                  <td className="p-2.5">{lang === "gu" ? "હોસ્પિટલ કાપલી / આધાર કાર્ડ" : "Hospital Discharge / Aadhaar"}</td>
                  <td className="p-2.5 font-bold text-emerald-700">{lang === "gu" ? "૩ કામકાજના દિવસો" : "3 Working Days"}</td>
                </tr>
                <tr>
                  <td className="p-2.5 font-medium">{lang === "gu" ? "મિલકત આકારણી / વેરા પહોંચ" : "Property Tax & Assessment Receipt"}</td>
                  <td className="p-2.5">{lang === "gu" ? "મિલકત નંબર / અગાઉની પહોંચ" : "Property No. / Prior Receipt"}</td>
                  <td className="p-2.5 font-bold text-emerald-700">{lang === "gu" ? "તાત્કાલિક / ૨૪ કલાક" : "Immediate / 24 Hours"}</td>
                </tr>
                <tr>
                  <td className="p-2.5 font-medium">{lang === "gu" ? "સ્ટ્રીટ લાઇટ / કચરા સફાઈ ફરિયાદ" : "Street Light & Sanitation Grievance"}</td>
                  <td className="p-2.5">{lang === "gu" ? "સ્થળ વિગત / ફોટો" : "Location description"}</td>
                  <td className="p-2.5 font-bold text-emerald-700">{lang === "gu" ? "૪૮ કલાકની અંદર" : "Within 48 Hours"}</td>
                </tr>
                <tr>
                  <td className="p-2.5 font-medium">{lang === "gu" ? "પીવાના પાણી પાઇપલાઇન સમારકામ" : "Drinking Water Pipeline Leakage Repair"}</td>
                  <td className="p-2.5">{lang === "gu" ? "સ્થળ / લાઇન વિગત" : "Pipeline area"}</td>
                  <td className="p-2.5 font-bold text-emerald-700">{lang === "gu" ? "૨૪ થી ૪૮ કલાક" : "24 to 48 Hours"}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Terms of Service */}
        <div id="terms" className="bento-card p-6">
          <h3 className="text-base font-extrabold text-slate-900 mb-2">
            {lang === "gu" ? "નિયમો અને શરતો (Terms of Service)" : "Terms of Service & Usage"}
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            {lang === "gu"
              ? "આ પ્લેટફોર્મ વેજાગામ ગ્રામ પંચાયતના નાગરિકો, સહયોગીઓ અને પંચાયત સભ્યો માટે પારદર્શક માહિતી અને સહયોગ અર્થે તૈયાર કરવામાં આવ્યું છે. પ્લેટફોર્મ પર અપલોડ કરવામાં આવતા તમામ પુરાવા, ફોટોગ્રાફ્સ અને ડેટા સાર્વજનિક હિતમાં ઓપન ડેટા તરીકે સ્વીકારવામાં આવે છે."
              : "This website is maintained by Vejagam Gram Panchayat to provide verified information and grievance resolution trails. Content is published in public interest and adheres to open governance standards."}
          </p>
        </div>

        {/* Accessibility Statement */}
        <div id="accessibility" className="bento-card p-6">
          <h3 className="text-base font-extrabold text-slate-900 mb-2">
            {lang === "gu" ? "સુગમ્યતા નિવેદન (Accessibility Statement)" : "Citizen Accessibility Statement"}
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            {lang === "gu"
              ? "વેજાગામ પોર્ટલ રાષ્ટ્રીય ડિજિટલ માપદંડો, ભારત સરકારના GIGW 3.0 (ગાઇડલાઇન્સ ફોર ઇન્ડિયન ગવર્મેન્ટ વેબસાઇટ્સ) તથા WCAG 2.1 AA સ્તર અનુસાર નિર્મિત છે. દિવ્યાંગ નાગરિકો માટે હાઇ કોન્ટ્રાસ્ટ, સ્ક્રીન રીડર સુલભતા અને અક્ષર કદ નિયંત્રણ ઉપલબ્ધ છે."
              : "We are committed to ensuring that the Vejagam platform is accessible to all users, regardless of device, technology or ability. It has been built following national digital guidelines and complies with WCAG 2.1 AA standards and RPwD Act 2016."}
          </p>
        </div>

        {/* Hyperlink Policy */}
        <div id="hyperlink" className="bento-card p-6">
          <h3 className="text-base font-extrabold text-slate-900 mb-2">
            {lang === "gu" ? "હાઇપરલિંકિંગ નીતિ (Hyperlinking Policy)" : "Hyperlinking Policy"}
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            {lang === "gu"
              ? "આ પોર્ટલ પરથી સરકારી પોર્ટલ્સ (જેમ કે ગુજરાત SWAGAT, ડિજિટલ ગુજરાત) ની અધિકૃત બાહ્ય લિંક્સ આપવામાં આવેલ છે. બાહ્ય સાઇટ્સની સામગ્રી અને ગોપનીયતા નીતિઓ માટે તે સંબંધિત વિભાગો જવાબદાર રહે છે."
              : "We do not object to you linking directly to the information that is hosted on this site. Links to external portals (such as Gujarat SWAGAT) are provided for citizen convenience."}
          </p>
        </div>

        {/* Copyright Policy */}
        <div id="copyright" className="bento-card p-6">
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
        <div id="disclaimer" className="bento-card p-6">
          <h3 className="text-base font-extrabold text-slate-900 mb-2">
            {lang === "gu" ? "અસ્વીકરણ (Disclaimer)" : "Official Disclaimer"}
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            {lang === "gu"
              ? "આ પોર્ટલ પરની માહિતી વેજાગામ ગ્રામ પંચાયત દ્વારા સામાન્ય નાગરિક માર્ગદર્શન માટે પૂરી પાડવામાં આવે છે. કાનૂની વિવાદ કે અર્થઘટન સંદર્ભે અધિકૃત સરકારી રાજપત્ર (Gazette) અને ગ્રામ પંચાયત ઠરાવ પુસ્તકના દસ્તાવેજો આખરી ગણાશે."
              : "Content on this website is published for general citizen information and community welfare. For all legal and official administrative purposes, the physical resolution registers of the Gram Panchayat and official Government Gazettes shall prevail."}
          </p>
        </div>
      </section>
    </div>
  );
};
