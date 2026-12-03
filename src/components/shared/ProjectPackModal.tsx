import React from "react";
import { useTranslation } from "react-i18next";
import { X, Printer, Download, Building, Calendar, Users, Shield } from "lucide-react";
import type { Project } from "../../types";
import { getGrievanceById } from "../../data/grievanceService";

interface ProjectPackModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectPackModal: React.FC<ProjectPackModalProps> = ({ project, onClose }) => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language === "gu" ? "gu" : "en";

  React.useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const problem = getGrievanceById(project.problemId);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-100 flex flex-col">
        {/* Modal Header */}
        <div className="p-6 border-b border-gray-100 flex items-center justify-between sticky top-0 bg-white z-10">
          <div>
            <span className="text-xs uppercase tracking-wider font-bold text-primary-700 bg-primary-50 px-2.5 py-1 rounded-full">
              {lang === "gu" ? "સત્તાવાર પ્રોજેક્ટ પેક (PRD FR9)" : "Official Project Pack (PRD FR9)"}
            </span>
            <h2 className="text-xl font-bold text-gray-900 mt-1">
              {project.title[lang]}
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="p-2 text-slate-700 hover:text-primary-700 hover:bg-gray-100 rounded-xl transition-colors"
              title={lang === "gu" ? "PDF સાચવો / પ્રિન્ટ" : "Print / Save PDF"}
              aria-label={lang === "gu" ? "પ્રોજેક્ટ પેક પ્રિન્ટ કરો" : "Print / Save PDF"}
            >
              <Printer size={20} />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 text-slate-600 hover:text-slate-900 hover:bg-gray-100 rounded-xl transition-colors"
              aria-label={lang === "gu" ? "બંધ કરો" : "Close"}
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Modal Printable Content */}
        <div className="p-6 sm:p-8 space-y-6 text-sm text-gray-800" id="project-pack-content">
          {/* Section 1: Project Name & Outcome */}
          <div className="bg-primary-900 text-white p-5 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <p className="text-xs text-primary-300 uppercase font-semibold">
                {lang === "gu" ? "લક્ષ્ય પરિણામ" : "Targeted Outcome"}
              </p>
              <h3 className="text-lg font-bold text-white mt-0.5">
                {project.outcome[lang]}
              </h3>
            </div>
            <div className="text-right shrink-0">
              <span className="text-xs text-primary-200 block">
                {lang === "gu" ? "અંદાજિત ખર્ચ" : "Estimated Cost"}
              </span>
              <span className="text-xl font-extrabold text-amber-300">
                {project.costRange}
              </span>
            </div>
          </div>

          {/* Section 2: The Problem Context */}
          {problem && (
            <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
              <h4 className="font-bold text-gray-900 text-xs uppercase mb-1">
                {lang === "gu" ? "સમસ્યા સારાંશ" : "Problem Context & Urgency"}
              </h4>
              <p className="text-gray-700 leading-relaxed text-xs sm:text-sm">
                {problem.description[lang]}
              </p>
            </div>
          )}

          {/* Section 3: Key Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 bg-white border border-gray-200 rounded-xl">
              <Users size={16} className="text-primary-600 mb-1" />
              <span className="text-[11px] text-gray-500 block">
                {lang === "gu" ? "લાભાર્થીઓ" : "Beneficiaries"}
              </span>
              <span className="font-bold text-gray-900">
                {project.beneficiaries.toLocaleString()} {lang === "gu" ? "નાગરિકો" : "people"}
              </span>
            </div>

            <div className="p-3 bg-white border border-gray-200 rounded-xl">
              <Calendar size={16} className="text-primary-600 mb-1" />
              <span className="text-[11px] text-gray-500 block">
                {lang === "gu" ? "સમયરેખા" : "Timeline"}
              </span>
              <span className="font-bold text-gray-900">{project.timeline}</span>
            </div>

            <div className="p-3 bg-white border border-gray-200 rounded-xl">
              <Building size={16} className="text-primary-600 mb-1" />
              <span className="text-[11px] text-gray-500 block">
                {lang === "gu" ? "ભાગીદાર" : "Partner"}
              </span>
              <span className="font-bold text-gray-900 truncate block">
                {project.implementingPartner}
              </span>
            </div>

            <div className="p-3 bg-white border border-gray-200 rounded-xl">
              <Shield size={16} className="text-primary-600 mb-1" />
              <span className="text-[11px] text-gray-500 block">
                {lang === "gu" ? "પોર્ટલ સ્થિતિ (ડેમો)" : "Portal Status (Demo)"}
              </span>
              <span className="font-bold text-emerald-700 capitalize block">
                {t(`problems.${project.status}`)}
              </span>
            </div>
          </div>

          {/* Section 4: Itemised Cost Breakdown */}
          <div>
            <h4 className="font-bold text-gray-900 text-xs uppercase mb-2">
              {lang === "gu"
                ? "અંદાજિત ખર્ચ અને કામગીરીની યોજના (નમૂનારૂપ)"
                : "Estimated Cost Breakdown & Work Plan (Illustrative Sample)"}
            </h4>
            <div className="border border-gray-200 rounded-xl overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-gray-50 border-b border-gray-200 text-gray-600">
                  <tr>
                    <th className="p-2.5">{lang === "gu" ? "વિગત" : "Component"}</th>
                    <th className="p-2.5">{lang === "gu" ? "આધાર / દર" : "Basis / Rate"}</th>
                    <th className="p-2.5 text-right">{lang === "gu" ? "અંદાજ" : "Estimate"}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <tr>
                    <td className="p-2.5 font-medium">
                      {lang === "gu" ? "મૂળભૂત બાંધકામ / નવીનીકરણ" : "Core Civil Works & Material"}
                    </td>
                    <td className="p-2.5 text-gray-600">
                      {lang === "gu"
                        ? "SOR / R&B ગુજરાત અંદાજિત દર"
                        : "SOR / R&B Gujarat Indicative Rates"}
                    </td>
                    <td className="p-2.5 text-right font-semibold">65%</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-medium">
                      {lang === "gu" ? "જળ/વિદ્યુત અને આનુષંગિક સુવિધા" : "Plumbing, Electrical & Approach"}
                    </td>
                    <td className="p-2.5 text-gray-600">
                      {lang === "gu"
                        ? "સ્થાનિક અંદાજિત બજાર ભાવ (બિન-પ્રમાણિત)"
                        : "Estimated Local Vendor Quote (Unverified)"}
                    </td>
                    <td className="p-2.5 text-right font-semibold">25%</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-medium">
                      {lang === "gu" ? "ગુણવત્તા ચકાસણી અને મોનિટરિંગ" : "Supervision & Community Audit"}
                    </td>
                    <td className="p-2.5 text-gray-600">
                      {lang === "gu"
                        ? "ગ્રામસભા નિરીક્ષણ સમિતિ મોડેલ"
                        : "Gram Sabha Oversight Committee Model"}
                    </td>
                    <td className="p-2.5 text-right font-semibold">10%</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Section 5: Legal & Fund Route Transparency */}
          <div className="bg-amber-50 p-4 rounded-xl border border-amber-200 text-xs text-amber-900 leading-relaxed">
            <h5 className="font-bold mb-1 flex items-center gap-1.5">
              <Shield size={14} className="text-amber-700" />
              {lang === "gu" ? "નાણાકીય અને કાનૂની માર્ગદર્શન (PRD સેક્શન ૧૨)" : "Funds & Compliance Route (PRD Section 12)"}
            </h5>
            <p>
              {lang === "gu"
                ? "આ પ્રોજેક્ટ માટે કોઈપણ વ્યક્તિગત ખાતામાં દાન સ્વીકારાતું નથી. ભંડોળ સીધું ગ્રામ પંચાયતના સત્તાવાર વિકાસ ખાતા અથવા રજિસ્ટર્ડ CSR પાર્ટનર મારફત 80G / CSR પહોંચ સાથે રૂટ કરવામાં આવે છે."
                : "No personal donations are accepted. Contributions route strictly through the official Gram Panchayat development account or registered CSR partner entity with formal 80G receipts."}
            </p>
          </div>

          {/* Section 6: Official Verification & Contact */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pt-4 border-t border-gray-100 text-xs text-slate-600 gap-2">
            <div>
              <p className="font-semibold text-gray-800">
                {lang === "gu" ? "વેજાગામ ગ્રામ પંચાયત સમર્થિત" : "Endorsed by Vejagam Gram Panchayat"}
              </p>
              <p>
                {lang === "gu"
                  ? "ગ્રામ પંચાયત ભવન, વેજાગામ, રાજકોટ તાલુકો"
                  : "Gram Panchayat Bhavan, Vejagam, Rajkot Taluka"}
              </p>
            </div>
            <div className="sm:text-right">
              <p className="font-semibold text-gray-800">
                {lang === "gu" ? "સંપર્ક: team@vejagam.org" : "Contact: team@vejagam.org"}
              </p>
              <p>
                {lang === "gu"
                  ? "નમૂનારૂપ આધાર તારીખ: ૧૬ નવેમ્બર ૨૦૨૬ (અંદાજિત)"
                  : "Sample Baseline Date: 16 Nov 2026 (Indicative)"}
              </p>
            </div>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3 rounded-b-3xl">
          <button
            onClick={onClose}
            className="px-5 py-2 text-xs font-semibold text-gray-600 hover:text-gray-900"
          >
            {lang === "gu" ? "બંધ કરો" : "Close"}
          </button>
          <button
            onClick={handlePrint}
            className="px-5 py-2 bg-primary-700 hover:bg-primary-800 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <Download size={14} />
            {lang === "gu" ? "PDF સાચવો / પ્રિન્ટ કરો" : "Save PDF / Print Pack"}
          </button>
        </div>
      </div>
    </div>
  );
};
