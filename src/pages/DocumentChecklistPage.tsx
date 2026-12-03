import React from "react";
import { useTranslation } from "react-i18next";
import { ClipboardCheck } from "lucide-react";
import { Breadcrumb } from "../components/shared/Breadcrumb";
import { NextStepBanner } from "../components/shared/NextStepBanner";
import { DocumentChecklistSection } from "../components/citizen/DocumentChecklistSection";

export const DocumentChecklistPage: React.FC = () => {
  const { i18n } = useTranslation();
  const lang = i18n.language === "gu" ? "gu" : "en";

  return (
    <div className="min-h-screen bg-surface-bg pb-16">
      <header className="bg-obsidian-900 text-white py-12 px-4 border-b border-white/10">
        <div className="max-w-[1720px] mx-auto text-center px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              {
                label: lang === "gu" ? "નાગરિક સહાય અને માર્ગદર્શિકા" : "Citizen Help Hub",
                path: "/resources",
              },
              {
                label: lang === "gu" ? "દસ્તાવેજ ચેકલિસ્ટ" : "Document Checklist",
              },
            ]}
            className="text-slate-300! justify-center mb-2"
          />
          <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-3 border border-white/15">
            <ClipboardCheck className="w-6 h-6 text-amber-300" aria-hidden="true" />
          </div>
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight text-white">
            {lang === "gu" ? "દસ્તાવેજ અને પ્રમાણપત્ર ચેકલિસ્ટ" : "Certificate & Document Checklist"}
          </h1>
          <p className="text-xs sm:text-base text-slate-300 max-w-2xl mx-auto mt-2 leading-relaxed">
            {lang === "gu"
              ? "જન્મ-મરણ પ્રમાણપત્ર, આવકનો દાખલો, રેશન કાર્ડ અને અન્ય પંચાયત સેવાઓ માટે જરૂરી દસ્તાવેજોની યાદી."
              : "Required documents for birth/death certificates, income certificates, ration cards, and other Panchayat services."}
          </p>
        </div>
      </header>

      <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        <DocumentChecklistSection />

        <NextStepBanner
          title={
            lang === "gu"
              ? "તમારી સમસ્યા નોંધાવવા અથવા ઉકેલ ટ્રેક કરવા માંગો છો?"
              : "Ready to file or track a community grievance?"
          }
          subtitle={
            lang === "gu"
              ? "પુરાવા સાથે નવી ફરિયાદ નોંધાવો અથવા ગામના ચાલુ વિકાસ કાર્યો તપાસો."
              : "Submit a documented issue in 5 steps or review open village cases."
          }
          primaryAction={{
            label: lang === "gu" ? "નવી સમસ્યા નોંધાવો" : "Report a Problem",
            to: "/report",
          }}
          secondaryAction={{
            label: lang === "gu" ? "તમામ સંસાધનો જુઓ" : "All Citizen Resources",
            to: "/resources",
          }}
        />
      </div>
    </div>
  );
};
