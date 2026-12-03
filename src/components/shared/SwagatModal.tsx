import React from "react";
import { useTranslation } from "react-i18next";
import { X, Printer, Download } from "lucide-react";
import type { Problem } from "../../types";

interface SwagatModalProps {
  problem: Problem | null;
  onClose: () => void;
}

export const SwagatModal: React.FC<SwagatModalProps> = ({ problem, onClose }) => {
  const { i18n } = useTranslation();
  const lang = i18n.language === "gu" ? "gu" : "en";

  React.useEffect(() => {
    if (!problem) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [problem, onClose]);

  if (!problem) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-100 flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-gray-100 flex items-center justify-between sticky top-0 bg-white z-10">
          <div>
            <span className="text-xs uppercase tracking-wider font-bold text-orange-700 bg-orange-50 px-2.5 py-1 rounded-full">
              ગુજરાત સરકાર • ગ્રામ સ્વાગત કાર્યક્રમ (FR11)
            </span>
            <h2 className="text-lg font-bold text-gray-900 mt-1">
              {lang === "gu" ? "તૈયાર ગ્રામ સ્વાગત અરજી પત્રક" : "Ready-to-File Gram SWAGAT Application"}
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="p-2 text-slate-700 hover:text-orange-700 hover:bg-gray-100 rounded-xl transition-colors"
              title={lang === "gu" ? "પ્રિન્ટ કરો" : "Print Application"}
              aria-label={lang === "gu" ? "અરજી પ્રિન્ટ કરો" : "Print Application"}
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

        {/* Printable Official Application Letter */}
        <div className="p-8 text-sm text-gray-900 font-serif leading-relaxed space-y-4" id="swagat-application">
          <div className="text-center border-b border-gray-300 pb-4 mb-4">
            <h3 className="text-base font-bold text-gray-900">
              ગ્રામ સ્વાગત ફરિયાદ / રજૂઆત અરજી પત્રક
            </h3>
            <p className="text-xs text-gray-600">
              (દર મહિનાની ૧ થી ૧૦ તારીખ દરમિયાન રજૂ કરવા માટેનું સત્તાવાર પ્રપત્ર)
            </p>
          </div>

          <div className="space-y-1 text-xs sm:text-sm">
            <p><strong>પ્રતિ,</strong></p>
            <p>માનનીય તલાટી-કમ-મંત્રીશ્રી / સરપંચશ્રી,</p>
            <p>વેજાગામ ગ્રામ પંચાયત,</p>
            <p>તાલુકો: રાજકોટ, જિલ્લો: રાજકોટ, ગુજરાત.</p>
          </div>

          <div className="bg-gray-50 p-3 rounded-lg border border-gray-200 text-xs sm:text-sm font-semibold">
            વિષય: {problem.title.gu} ના તાત્કાલિક નિરાકરણ બાબત.
          </div>

          <div className="space-y-3 text-xs sm:text-sm text-justify">
            <p>
              સવિનય ઉપરોક્ત વિષય અન્વયે વેજાગામના રહીશો તરફથી જણાવવાનું કે અમારા ગામમાં <strong>"{problem.title.gu}"</strong> ની સમસ્યા લાંબા સમયથી પ્રવર્તે છે.
            </p>

            <div className="p-3 bg-gray-50 rounded-lg text-xs space-y-1.5 font-sans">
              <p><strong>• સમસ્યાનો પ્રકાર:</strong> {problem.category}</p>
              <p>
                <strong>• અસરગ્રસ્ત પરિવારો:</strong>{" "}
                {problem.affectedHouseholds !== null
                  ? `આશરે ${problem.affectedHouseholds} ઘરો`
                  : "અજ્ઞાત ઘરો"}{" "}
                (
                {problem.affectedPeople !== null
                  ? `${problem.affectedPeople} નાગરિકો`
                  : "નાગરિકોની સંખ્યા અજ્ઞાત"}
                )
              </p>
              <p><strong>• સ્થળ (જીપીએસ):</strong> અક્ષાંશ {problem.location.lat}, રેખાંશ {problem.location.lng} (વેજાગામ)</p>
              <p><strong>• જરૂરી કામગીરી:</strong> {problem.whatNeeded.gu}</p>
            </div>

            <p>
              આ સમસ્યાના કારણે ગ્રામજનોના દૈનિક જીવન તથા સ્વાસ્થ્ય/સુવિધા પર ગંભીર અસર પડી રહી છે. ગામના {problem.meTooCount} થી વધુ પરિવારોએ આ અંગે સંમતિ દર્શાવી છે.
            </p>

            <p>
              આથી નમ્ર વિનંતી કે ગ્રામ સ્વાગત કાર્યક્રમ હેઠળ આ પ્રશ્નને પ્રાથમિકતા આપી સંબંધિત વિભાગ સાથે સંકલન સાધી ઘટતી કાર્યવાહી કરવા કૃપા કરશો.
            </p>
          </div>

          <div className="pt-8 flex justify-between items-end text-xs">
            <div>
              <p><strong>તારીખ:</strong> ____ / ____ / ૨૦૨૬</p>
              <p><strong>સ્થળ:</strong> વેજાગામ (રાજકોટ)</p>
            </div>
            <div className="text-center">
              <div className="w-36 border-b border-gray-400 mb-1" />
              <p><strong>અરજદાર(ઓ) ની સહી / અંગૂઠો</strong></p>
              <p className="text-[11px] text-gray-500">વેજાગામ ગ્રામજનો વતી</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3 rounded-b-3xl">
          <button
            onClick={onClose}
            className="px-5 py-2 text-xs font-semibold text-gray-600 hover:text-gray-900"
          >
            {lang === "gu" ? "બંધ કરો" : "Close"}
          </button>
          <button
            onClick={handlePrint}
            className="px-5 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <Download size={14} />
            {lang === "gu" ? "અરજી ડાઉનલોડ / પ્રિન્ટ કરો" : "Download / Print Application"}
          </button>
        </div>
      </div>
    </div>
  );
};
