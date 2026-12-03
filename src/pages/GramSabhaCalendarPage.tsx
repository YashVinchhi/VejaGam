import React from "react";
import { useTranslation } from "react-i18next";
import { CalendarDays } from "lucide-react";
import { Breadcrumb } from "../components/shared/Breadcrumb";
import { NextStepBanner } from "../components/shared/NextStepBanner";
import { GramSabhaCalendarSection } from "../components/citizen/GramSabhaCalendarSection";

export const GramSabhaCalendarPage: React.FC = () => {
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
                label: lang === "gu" ? "ગ્રામ સભા કેલેન્ડર" : "Gram Sabha Calendar",
              },
            ]}
            className="text-slate-300! justify-center mb-2"
          />
          <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-3 border border-white/15">
            <CalendarDays className="w-6 h-6 text-amber-300" aria-hidden="true" />
          </div>
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight text-white">
            {lang === "gu" ? "ગ્રામ સભા અને નાગરિક કેલેન્ડર" : "Gram Sabha & Civic Calendar"}
          </h1>
          <p className="text-xs sm:text-base text-slate-300 max-w-2xl mx-auto mt-2 leading-relaxed">
            {lang === "gu"
              ? "ગામની આગામી ગ્રામ સભાની તારીખો, જાહેર સુનાવણીઓ અને મહત્વપૂર્ણ નાગરિક કાર્યક્રમો."
              : "Upcoming Gram Sabha dates, public hearings, and important civic events in Vejagam."}
          </p>
        </div>
      </header>

      <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        <GramSabhaCalendarSection />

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
