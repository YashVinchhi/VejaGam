import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  Mail,
  Phone,
  MapPin,
  TrendingUp,
  Bell,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
import { VejagamLogo } from "../shared/VejagamLogo";

export const Footer: React.FC = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language === "gu" ? "gu" : "en";

  const helplines = [
    {
      number: "1076",
      label: t("ux4g.cmHelpline"),
      desc: lang === "gu" ? "ગુજરાત મુખ્યમંત્રી ફરિયાદ" : "Gujarat CM Grievance",
    },
    {
      number: "181",
      label: t("ux4g.womenHelpline"),
      desc: lang === "gu" ? "અભયમ મહિલા હેલ્પલાઇન" : "Abhayam Women Helpline",
    },
    {
      number: "1551",
      label: t("ux4g.kisanCallCenter"),
      desc: lang === "gu" ? "કિસાન કૃષિ સહાયતા" : "Kisan Agricultural Advisory",
    },
    {
      number: "1064",
      label: t("ux4g.antiCorruption"),
      desc: lang === "gu" ? "લાંચ રૂશ્વત વિરોધી બ્યુરો" : "Anti-Corruption Bureau",
    },
  ];

  return (
    <footer className="bg-[#0b2545] text-slate-200 border-t-3 border-orange-600 pb-24 lg:pb-12">
      {/* 1. Helpline Directory Strip */}
      <div className="bg-[#07192f] border-b border-white/10 py-5">
        <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-3">
            <div>
              <h3 className="text-white font-extrabold text-sm tracking-wider uppercase flex items-center gap-2">
                <Phone size={16} className="text-amber-400" aria-hidden="true" />
                {t("ux4g.helplines")}
              </h3>
              <p className="text-xs text-slate-300 mt-0.5">
                {lang === "gu"
                  ? "સરકારી સહાયતા અને નાગરિક સુરક્ષા માટે અધિકૃત ૨૪x૭ ટોલ-ફ્રી નંબરો"
                  : "24x7 Official toll-free emergency and citizen grievance redressal helplines"}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold text-emerald-300 bg-emerald-950/80 border border-emerald-700/60 px-3 py-1 rounded-md flex items-center gap-1.5 shadow-2xs">
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" />
                {lang === "gu" ? "૨૪x૭ ઈમરજન્સી હેલ્પલાઇન" : "24x7 Emergency Helplines"}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {helplines.map((h) => (
              <a
                key={h.number}
                href={`tel:${h.number}`}
                className="bg-white/5 hover:bg-white/10 p-3 rounded-lg border border-white/10 transition-colors group text-left block hover:border-amber-400/50 min-h-[44px]"
              >
                <div className="text-base sm:text-xl font-mono font-black text-amber-400 group-hover:text-white transition">
                  {h.number}
                </div>
                <div className="text-xs font-bold text-white mt-1 truncate">
                  {h.label}
                </div>
                <div className="text-[10px] text-slate-300 truncate">{h.desc}</div>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Main Footer Body */}
      <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* About / Village Initiative */}
          <div className="md:col-span-1 space-y-4">
            <div className="flex items-center gap-3">
              <VejagamLogo className="w-10 h-10 shrink-0 drop-shadow-xs" />
              <div>
                <h4 className="text-white font-extrabold text-base leading-tight">
                  {lang === "gu" ? "વેજાગામ ગ્રામ પંચાયત" : "Vejagam Gram Panchayat"}
                </h4>
                <p className="text-[11px] text-slate-300 font-medium">
                  {lang === "gu" ? "રાજકોટ તાલુકો, ગુજરાત" : "Rajkot Taluka, Gujarat"}
                </p>
              </div>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed font-normal">
              {lang === "gu"
                ? "વેજાગામ ગ્રામ પંચાયતના સહયોગમાં સંચાલિત ડિજિટલ નાગરિક પ્લેટફોર્મ. પુરાવા આધારિત સમસ્યા નિવારણ અને ગ્રામીણ પારદર્શિતા."
                : "A community digital platform operated in support of Vejagam Gram Panchayat. Evidence-backed grievance redressal and civic transparency."}
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-[11px] text-slate-300">
              <ShieldCheck size={14} className="text-emerald-400 shrink-0" />
              <span>
                {lang === "gu"
                  ? "WCAG 2.1 AA અને GIGW 3.0 માર્ગદર્શિકા મુજબ નિર્મિત; ઓડિટ ચાલુ છે."
                  : "Built to follow WCAG 2.1 AA and GIGW 3.0 guidelines; audit in progress."}
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-4">
              {lang === "gu" ? "મુખ્ય વિભાગો" : "Key Sections"}
            </h4>
            <ul className="space-y-2.5 text-xs font-medium">
              <li>
                <Link to="/problems" className="hover:text-white transition hover:underline">
                  {t("nav.problems")}
                </Link>
              </li>
              <li>
                <Link to="/village" className="hover:text-white transition hover:underline">
                  {t("nav.village")}
                </Link>
              </li>
              <li>
                <Link to="/help" className="hover:text-white transition hover:underline">
                  {t("nav.help")}
                </Link>
              </li>
              <li>
                <Link to="/stories" className="hover:text-white transition hover:underline">
                  {t("nav.stories")}
                </Link>
              </li>
              <li>
                <Link to="/resources#faq" className="hover:text-white transition hover:underline">
                  {lang === "gu" ? "પ્રશ્નોત્તરી અને સહાય (FAQ)" : "Citizen Guide & FAQ"}
                </Link>
              </li>
              <li>
                <Link to="/resources#emergency" className="hover:text-white transition hover:underline">
                  {lang === "gu" ? "કટોકટી સંપર્ક ડિરેક્ટરી" : "Emergency Contact Directory"}
                </Link>
              </li>
              <li>
                <Link to="/resources#schemes" className="hover:text-white transition hover:underline">
                  {lang === "gu" ? "સરકારી કલ્યાણ યોજનાઓ" : "Government Welfare Schemes"}
                </Link>
              </li>
              <li>
                <Link to="/resources#glossary" className="hover:text-white transition hover:underline">
                  {lang === "gu" ? "પંચાયત શબ્દકોશ" : "Panchayat Glossary"}
                </Link>
              </li>
              <li>
                <Link to="/resources#portal-guide" className="hover:text-white transition hover:underline">
                  {lang === "gu" ? "પોર્ટલ ઉપયોગ માર્ગદર્શિકા" : "Citizen Portal Guide"}
                </Link>
              </li>
              <li>
                <Link to="/resources#documents" className="hover:text-white transition hover:underline">
                  {lang === "gu" ? "દસ્તાવેજ ચેકલિસ્ટ" : "Document Checklist"}
                </Link>
              </li>
              <li>
                <Link to="/resources#gram-sabha" className="hover:text-white transition hover:underline">
                  {lang === "gu" ? "ગ્રામ સભા કેલેન્ડર" : "Gram Sabha Calendar"}
                </Link>
              </li>
              <li>
                <Link to="/report" className="text-amber-400 hover:text-white transition hover:underline font-bold">
                  {t("nav.reportProblem")} →
                </Link>
              </li>
            </ul>
          </div>

          {/* Transparency & Governance */}
          <div>
            <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-4">
              {lang === "gu" ? "પારદર્શિતા અને ગવર્નન્સ" : "Transparency & Governance"}
            </h4>
            <ul className="space-y-2.5 text-xs font-medium">
              <li>
                <Link to="/impact" className="hover:text-white transition flex items-center gap-1.5 hover:underline">
                  <TrendingUp size={13} className="text-emerald-400" />
                  {t("nav.impact")}
                </Link>
              </li>
              <li>
                <Link to="/updates" className="hover:text-white transition flex items-center gap-1.5 hover:underline">
                  <Bell size={13} className="text-sky-400" />
                  {t("nav.updates")}
                </Link>
              </li>
              <li>
                <Link to="/about#rti" className="hover:text-white transition flex items-center gap-1.5 hover:underline text-amber-300">
                  <ShieldCheck size={13} className="text-amber-400" />
                  <span>{lang === "gu" ? "માહિતી અધિકાર (RTI Act 2005)" : "RTI Act 2005 Disclosures"}</span>
                </Link>
              </li>
              <li>
                <Link to="/about#charter" className="hover:text-white transition flex items-center gap-1.5 hover:underline">
                  <CheckCircle2 size={13} className="text-emerald-400" />
                  <span>{lang === "gu" ? "નાગરિક અધિકારપત્ર (Citizen's Charter)" : "Citizen's Charter"}</span>
                </Link>
              </li>
              <li>
                <a
                  href="https://swagat.gujarat.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition flex items-center gap-1.5 hover:underline"
                >
                  <ExternalLink size={13} className="text-amber-400" />
                  <span>{lang === "gu" ? "ગુજરાત સ્વાગત પોર્ટલ" : "Gujarat SWAGAT Portal"}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-4">
              {t("footer.contact")}
            </h4>
            <ul className="space-y-3 text-xs text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="shrink-0 text-amber-400 mt-0.5" />
                <span>
                  {lang === "gu"
                    ? "વેજાગામ ગ્રામ પંચાયત ભવન, રાજકોટ તાલુકો, ગુજરાત"
                    : "Vejagam Gram Panchayat Bhavan, Rajkot Taluka, Gujarat"}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={16} className="shrink-0 text-amber-400" />
                <span>panchayat@vejagam.org</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={16} className="shrink-0 text-amber-400" />
                <span>
                  {lang === "gu"
                    ? "તલાટી / મંત્રી કચેરી: સોમ - શનિ, સવારે ૧૦:૦૦ - સાંજે ૫:૦૦"
                    : "Talati / Mantri Office: Mon - Sat 10:00 AM - 5:00 PM"}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* 3. Official National Portals Strip (GIGW 3.0 Mandate) */}
        <div className="border-t border-white/10 mt-8 pt-5">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-[11px] text-slate-300">
            <span className="font-bold text-white">
              {lang === "gu" ? "અધિકૃત સરકારી પોર્ટલ્સ:" : "Official Portals:"}
            </span>
            <a
              href="https://india.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-amber-300 transition hover:underline"
            >
              National Portal of India
            </a>
            <span className="text-slate-400" aria-hidden="true">•</span>
            <a
              href="https://digitalindia.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-amber-300 transition hover:underline"
            >
              Digital India
            </a>
            <span className="text-slate-400" aria-hidden="true">•</span>
            <a
              href="https://panchayat.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-amber-300 transition hover:underline"
            >
              Ministry of Panchayati Raj
            </a>
            <span className="text-slate-400" aria-hidden="true">•</span>
            <a
              href="https://gujaratindia.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-amber-300 transition hover:underline"
            >
              Gujarat State Portal
            </a>
          </div>
        </div>

        {/* 4. Mandatory Legal & GIGW Compliance Strip */}
        <div className="border-t border-white/10 mt-6 pt-5 flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] text-slate-300">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-medium">
            <Link to="/about#rti" className="hover:text-white hover:underline text-amber-300 font-bold">
              {lang === "gu" ? "માહિતી અધિકાર (RTI)" : "RTI Act 2005"}
            </Link>
            <span>•</span>
            <Link to="/about#charter" className="hover:text-white hover:underline">
              {lang === "gu" ? "નાગરિક અધિકારપત્ર" : "Citizen's Charter"}
            </Link>
            <span>•</span>
            <Link to="/about#privacy" className="hover:text-white hover:underline">
              {t("ux4g.privacyPolicy")}
            </Link>
            <span>•</span>
            <Link to="/about#terms" className="hover:text-white hover:underline">
              {t("ux4g.termsConditions")}
            </Link>
            <span>•</span>
            <Link to="/about#accessibility" className="hover:text-white hover:underline">
              {t("ux4g.accessibilityStatement")}
            </Link>
            <span>•</span>
            <Link to="/about#screen-reader" className="hover:text-white hover:underline">
              {lang === "gu" ? "સ્ક્રીન રીડર સુલભતા" : "Screen Reader Access"}
            </Link>
            <span>•</span>
            <Link to="/sitemap" className="hover:text-white hover:underline font-bold text-amber-300">
              {lang === "gu" ? "સાઇટમેપ" : "Sitemap"}
            </Link>
            <span>•</span>
            <Link to="/about#feedback" className="hover:text-white hover:underline">
              {lang === "gu" ? "પ્રતિસાદ / સંપર્ક" : "Feedback & Contact"}
            </Link>
            <span>•</span>
            <Link to="/about#hyperlink" className="hover:text-white hover:underline">
              {t("ux4g.hyperlinkPolicy")}
            </Link>
            <span>•</span>
            <Link to="/about#copyright" className="hover:text-white hover:underline">
              {t("ux4g.copyrightPolicy")}
            </Link>
            <span>•</span>
            <Link to="/about#disclaimer" className="hover:text-white hover:underline">
              {t("ux4g.disclaimer")}
            </Link>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 text-slate-300 font-mono text-xs">
            <span>
              {t("footer.lastUpdated")}: 17 Nov 2026
            </span>
            <span aria-hidden="true">•</span>
            <span>
              {lang === "gu" ? "મુલાકાતીઓ: ૨૮,૪૯૦" : "Visitors: 28,490"}
            </span>
          </div>
        </div>

        <div className="text-center text-[11px] text-slate-300 mt-6 font-medium">
          {lang === "gu"
            ? "© ૨૦૨૬ વેજાગામ ગ્રામ પંચાયત. રાજકોટ તાલુકો, ગુજરાત • સામુદાયિક ડિજિટલ નાગરિક પહેલ."
            : "© 2026 Vejagam Gram Panchayat. Community Digital Initiative in support of Vejagam Gram Panchayat, Rajkot Taluka, Gujarat."}
        </div>
      </div>
    </footer>
  );
};
