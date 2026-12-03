import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { BookOpenCheck, HelpCircle, PhoneCall, Landmark, BookA, Compass, ClipboardCheck, CalendarDays } from "lucide-react";
import { Breadcrumb } from "../components/shared/Breadcrumb";
import { NextStepBanner } from "../components/shared/NextStepBanner";
import { EmergencyDirectorySection } from "../components/citizen/EmergencyDirectorySection";
import { WelfareSchemesSection } from "../components/citizen/WelfareSchemesSection";
import { PanchayatGlossarySection } from "../components/citizen/PanchayatGlossarySection";
import { PortalUsageGuideSection } from "../components/citizen/PortalUsageGuideSection";
import { DocumentChecklistSection } from "../components/citizen/DocumentChecklistSection";
import { GramSabhaCalendarSection } from "../components/citizen/GramSabhaCalendarSection";

export const CitizenResourcesPage: React.FC = () => {
  const { i18n } = useTranslation();
  const lang = i18n.language === "gu" ? "gu" : "en";

  const quickNavLinks = [
    {
      href: "/resources/faq",
      label: { gu: "વારંવાર પૂછાતા પ્રશ્નો (FAQ)", en: "Bilingual FAQ" },
      icon: HelpCircle,
    },
    {
      href: "#emergency",
      label: { gu: "કટોકટી સંપર્ક ડિરેક્ટરી", en: "Emergency Directory" },
      icon: PhoneCall,
    },
    {
      href: "#schemes",
      label: { gu: "સરકારી યોજનાઓ", en: "Welfare Schemes" },
      icon: Landmark,
    },
    {
      href: "#glossary",
      label: { gu: "પંચાયત શબ્દકોશ", en: "Glossary" },
      icon: BookA,
    },
    {
      href: "#portal-guide",
      label: { gu: "પોર્ટલ ઉપયોગ માર્ગદર્શિકા", en: "Portal Guide" },
      icon: Compass,
    },
    {
      href: "#documents",
      label: { gu: "દસ્તાવેજ ચેકલિસ્ટ", en: "Document Checklist" },
      icon: ClipboardCheck,
    },
    {
      href: "#gram-sabha",
      label: { gu: "ગ્રામ સભા કેલેન્ડર", en: "Gram Sabha Calendar" },
      icon: CalendarDays,
    },
  ];

  return (
    <div className="min-h-screen bg-surface-bg pb-16">
      {/* ── Header ── */}
      <header className="bg-obsidian-900 text-white py-12 px-4 border-b border-white/10">
        <div className="max-w-[1720px] mx-auto text-center px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              {
                label: lang === "gu" ? "નાગરિક સહાય અને માર્ગદર્શિકા" : "Citizen Help Hub",
              },
            ]}
            className="text-slate-300! justify-center mb-2"
          />
          <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-3 border border-white/15">
            <BookOpenCheck className="w-6 h-6 text-amber-300" aria-hidden="true" />
          </div>
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight text-white">
            {lang === "gu"
              ? "નાગરિક સહાય, પ્રશ્નોત્તરી અને માહિતી કેન્દ્ર"
              : "Citizen Information & Help Hub"}
          </h1>
          <p className="text-xs sm:text-base text-slate-300 max-w-2xl mx-auto mt-2 leading-relaxed">
            {lang === "gu"
              ? "વેજાગામ ગ્રામ પંચાયત પોર્ટલ, દ્વિભાષી પ્રશ્નોત્તરી અને નાગરિક સેવાઓ માટેની સંપૂર્ણ માર્ગદર્શિકા."
              : "Bilingual citizen reference for Vejagam Gram Panchayat services, frequently asked questions, and village resources."}
          </p>

          <nav
            aria-label={lang === "gu" ? "વિભાગ ઝડપી લિંક્સ" : "Section quick jump links"}
            className="flex flex-wrap items-center justify-center gap-2 mt-6"
          >
            {quickNavLinks.map((item) => {
              const Icon = item.icon;
              if (item.href.startsWith("/")) {
                return (
                  <Link
                    key={item.href}
                    to={item.href}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-amber-400 hover:text-slate-950 text-xs font-bold text-white border border-white/15 transition min-h-11"
                  >
                    <Icon size={14} aria-hidden="true" />
                    <span>{item.label[lang]}</span>
                  </Link>
                );
              }
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-amber-400 hover:text-slate-950 text-xs font-bold text-white border border-white/15 transition min-h-11"
                >
                  <Icon size={14} aria-hidden="true" />
                  <span>{item.label[lang]}</span>
                </a>
              );
            })}
          </nav>
        </div>
      </header>

      <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        <EmergencyDirectorySection />
        <WelfareSchemesSection />
        <PanchayatGlossarySection />
        <PortalUsageGuideSection />
        <DocumentChecklistSection />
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
            label: lang === "gu" ? "તમામ સમસ્યાઓ જુઓ" : "Explore All Issues",
            to: "/problems",
          }}
        />
      </div>
    </div>
  );
};
