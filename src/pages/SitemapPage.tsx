import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  Home,
  AlertCircle,
  Heart,
  ShieldCheck,
  BookOpenCheck,
} from "lucide-react";
import { Breadcrumb } from "../components/shared/Breadcrumb";
import { NextStepBanner } from "../components/shared/NextStepBanner";

export const SitemapPage: React.FC = () => {
  const { i18n } = useTranslation();
  const lang = i18n.language as "gu" | "en";

  const sections = [
    {
      title: { gu: "નાગરિક સેવાઓ અને સમસ્યા નિવારણ", en: "Citizen Services & Grievances" },
      icon: AlertCircle,
      links: [
        { label: { gu: "મુખ્ય પૃષ્ઠ", en: "Home Portal" }, path: "/" },
        { label: { gu: "ગામની તમામ સમસ્યાઓ અને નકશો", en: "All Village Grievances & Map" }, path: "/problems" },
        { label: { gu: "નવી સમસ્યા નોંધાવો (૫-પગલાંનું વિઝાર્ડ)", en: "Report a Grievance (5-Step Wizard)" }, path: "/report" },
        { label: { gu: "જાહેર પારદર્શિતા લેજર અને ઇમ્પેક્ટ", en: "Public Transparency Ledger & Impact" }, path: "/impact" },
        { label: { gu: "દૈનિક પ્રગતિ અને પંચાયત અપડેટ્સ", en: "Daily Dispatches & Panchayat Updates" }, path: "/updates" },
      ],
    },
    {
      title: { gu: "ગામનો પરિચય અને સંસ્કૃતિ", en: "Village Profile & Culture" },
      icon: Home,
      links: [
        { label: { gu: "વેજાગામ પરિચય અને વસ્તીવિષયક આંકડા", en: "Village Profile & Demographics" }, path: "/village" },
        { label: { gu: "ઈન્ફ્રાસ્ટ્રક્ચર સરવૈયું (ઉપલબ્ધ વિ. જરૂરિયાત)", en: "Infrastructure Balance Sheet" }, path: "/village#infrastructure" },
        { label: { gu: "લોકો અને મૌખિક ઇતિહાસની વાર્તાઓ", en: "People & Oral History Audio Transcripts" }, path: "/stories" },
        { label: { gu: "સાંસ્કૃતિક ઉત્સવ કેલેન્ડર", en: "Village Festival Calendar" }, path: "/stories#festivals" },
      ],
    },
    {
      title: { gu: "સહયોગ અને ભાગીદારી", en: "Community Support & CSR" },
      icon: Heart,
      links: [
        { label: { gu: "મદદ કરવાના ૪ રસ્તાઓ (સ્વયંસેવક/દાન)", en: "4 Ways to Help (Volunteer / Donate)" }, path: "/help" },
        { label: { gu: "CSR અને સંસ્થાકીય ભાગીદારી ફોર્મ", en: "CSR & Institutional Partnership Form" }, path: "/help#csr-inquiry-section" },
        { label: { gu: "અગ્રતા મૂડી પ્રોજેક્ટ્સ (DPR પેક)", en: "Priority Capital Projects (DPR Packs)" }, path: "/help#projects" },
      ],
    },
    {
      title: { gu: "ગવર્નન્સ અને કાનૂની જાહેરાતો (GIGW 3.0)", en: "Governance & Statutory Policies" },
      icon: ShieldCheck,
      links: [
        { label: { gu: "પંચાયત સંગઠન અને સુધારા ફોર્મ", en: "Panchayat Administration & Correction Form" }, path: "/about" },
        { label: { gu: "માહિતી અધિકાર અધિનિયમ ૨૦૦૫ (RTI)", en: "Right to Information Act 2005 Disclosures" }, path: "/about#rti" },
        { label: { gu: "નાગરિક અધિકારપત્ર (Citizen's Charter)", en: "Citizen's Charter & SLA Commitments" }, path: "/about#charter" },
        { label: { gu: "સુગમ્યતા નિવેદન (Accessibility Statement)", en: "Accessibility Statement (WCAG 2.1 AA)" }, path: "/about#accessibility" },
        { label: { gu: "સ્ક્રીન રીડર સુલભતા માર્ગદર્શિકા", en: "Screen Reader Access Guide" }, path: "/about#screen-reader" },
        { label: { gu: "ગોપનીયતા નીતિ (DPDP Act 2023)", en: "Privacy Policy (DPDP Act 2023)" }, path: "/about#privacy" },
        { label: { gu: "નિયમો અને શરતો (Terms of Service)", en: "Terms of Service" }, path: "/about#terms" },
        { label: { gu: "હાઇપરલિંકિંગ નીતિ", en: "Hyperlinking Policy" }, path: "/about#hyperlink" },
        { label: { gu: "કૉપિરાઇટ નીતિ", en: "Copyright & Attribution Policy" }, path: "/about#copyright" },
        { label: { gu: "અસ્વીકરણ (Disclaimer)", en: "Official Disclaimer" }, path: "/about#disclaimer" },
      ],
    },
    {
      title: { gu: "નાગરિક સહાય અને માર્ગદર્શિકા", en: "Citizen Help Hub & Guides" },
      icon: BookOpenCheck,
      links: [
        { label: { gu: "વારંવાર પૂછાતા પ્રશ્નો (FAQ)", en: "Bilingual FAQ Section" }, path: "/resources/faq" },
        { label: { gu: "ચકાસાયેલ કટોકટી સંપર્ક ડિરેક્ટરી", en: "Verified Emergency Directory" }, path: "/resources/emergency" },
        { label: { gu: "સરકારી કલ્યાણકારી યોજનાઓ", en: "Government Welfare Schemes" }, path: "/resources#schemes" },
        { label: { gu: "પંચાયત શબ્દકોશ (Glossary)", en: "Panchayat Terminology Glossary" }, path: "/resources#glossary" },
        { label: { gu: "નાગરિક પોર્ટલ ઉપયોગ માર્ગદર્શિકા", en: "Citizen Portal Usage Guide" }, path: "/resources#portal-guide" },
        { label: { gu: "દસ્તાવેજ અને પ્રમાણપત્ર ચેકલિસ્ટ", en: "Certificate & Document Checklist" }, path: "/resources#documents" },
        { label: { gu: "ગ્રામ સભા અને નાગરિક કેલેન્ડર", en: "Gram Sabha & Civic Calendar" }, path: "/resources#gram-sabha" },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-surface-bg pb-16">
      {/* ── Header ── */}
      <div className="bg-obsidian-900 text-white py-12 px-4 border-b border-white/10">
        <div className="max-w-[1720px] mx-auto text-center px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[{ label: lang === "gu" ? "સાઇટમેપ" : "Sitemap" }]}
            className="text-slate-300! justify-center mb-2"
          />
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
            {lang === "gu" ? "વેબસાઇટ સાઇટમેપ (Sitemap)" : "Portal Sitemap"}
          </h1>
          <p className="text-slate-300 text-xs sm:text-sm max-w-xl mx-auto mt-1.5 font-normal">
            {lang === "gu"
              ? "વેજાગામ પોર્ટલના તમામ વિભાગો, નાગરિક સેવાઓ અને વૈધાનિક દસ્તાવેજોની સંપૂર્ણ અનુક્રમણિકા."
              : "Comprehensive navigational hierarchy of all pages, citizen services, and statutory disclosures."}
          </p>
        </div>
      </div>

      <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {sections.map((section, idx) => {
            const Icon = section.icon;
            return (
              <div
                key={idx}
                className="bento-card p-6 sm:p-7 bg-white border border-slate-200 space-y-4"
              >
                <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
                  <div className="p-2.5 rounded-xl bg-orange-50 text-orange-700">
                    <Icon size={22} />
                  </div>
                  <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                    {section.title[lang]}
                  </h2>
                </div>

                <ul className="space-y-2.5 text-xs sm:text-sm">
                  {section.links.map((link, lIdx) => (
                    <li key={lIdx}>
                      <Link
                        to={link.path}
                        className="text-slate-700 hover:text-orange-700 hover:underline flex items-center justify-between py-1 group"
                      >
                        <span className="font-medium group-hover:font-semibold">
                          • {link.label[lang]}
                        </span>
                        <span className="text-[11px] font-mono text-slate-600 group-hover:text-orange-700">
                          {link.path}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Next Step */}
        <NextStepBanner
          title={
            lang === "gu"
              ? "ગામની સક્રિય સમસ્યાઓ અથવા મદદના પ્રોજેક્ટ્સ જોવા માંગો છો?"
              : "Ready to explore active village problems or projects?"
          }
          subtitle={
            lang === "gu"
              ? "તમારા વિસ્તારની સમસ્યા તપાસો અથવા વેજાગામના વિકાસ કાર્યોમાં સહયોગી બનો."
              : "Inspect neighborhood issues or partner with our rural community."
          }
          primaryAction={{
            label: lang === "gu" ? "સમસ્યાઓ જુઓ" : "Explore Grievances",
            to: "/problems",
          }}
          secondaryAction={{
            label: lang === "gu" ? "મુખ્ય પૃષ્ઠ પર પાછા જાઓ" : "Return to Home",
            to: "/",
          }}
        />
      </div>
    </div>
  );
};
