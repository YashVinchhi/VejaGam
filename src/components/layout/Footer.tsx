import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  Mail,
  Phone,
  MapPin,
  Shield,
  TrendingUp,
  Bell,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  Heart,
  Globe2,
} from "lucide-react";

export const Footer: React.FC = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language === "gu" ? "gu" : "en";

  const helplines = [
    { number: "1076", label: t("ux4g.cmHelpline"), desc: "Gujarat CM Grievance" },
    { number: "181", label: t("ux4g.womenHelpline"), desc: "Abhayam Women Helpline" },
    { number: "1551", label: t("ux4g.kisanCallCenter"), desc: "Kisan Agricultural Advisory" },
    { number: "1064", label: t("ux4g.antiCorruption"), desc: "Anti-Corruption Bureau" },
  ];

  return (
    <footer className="bg-[#050b17] text-slate-300 border-t-2 border-orange-500/80">
      {/* 1. Helpline Directory Strip */}
      <div className="bg-[#091326] border-b border-white/5 py-7">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
            <div>
              <h3 className="text-white font-extrabold text-sm tracking-wider uppercase flex items-center gap-2">
                <Phone size={16} className="text-amber-400" />
                {t("ux4g.helplines")}
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                {lang === "gu"
                  ? "સરકારી સહાયતા અને નાગરિક સુરક્ષા માટે અધિકૃત ૨૪x૭ ટોલ-ફ્રી નંબરો"
                  : "24x7 Official toll-free emergency and citizen grievance redressal helplines"}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold text-emerald-400 bg-emerald-950/80 border border-emerald-800/60 px-3 py-1 rounded-full flex items-center gap-1.5 shadow-2xs">
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" />
                24x7 Live Redressal Active
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            {helplines.map((h) => (
              <a
                key={h.number}
                href={`tel:${h.number}`}
                className="bg-white/5 hover:bg-white/10 p-3.5 rounded-2xl border border-white/10 transition-all duration-200 group text-left block hover:border-amber-400/50"
              >
                <div className="text-base sm:text-xl font-mono font-black text-amber-400 group-hover:text-white transition">
                  {h.number}
                </div>
                <div className="text-xs font-bold text-white mt-1 truncate">
                  {h.label}
                </div>
                <div className="text-[10px] text-slate-400 truncate">{h.desc}</div>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Main Footer Body */}
      <div className="max-w-7xl mx-auto px-4 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* About / Village Identity */}
          <div className="md:col-span-1 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#0c1a35] to-[#070f1e] border border-amber-400/40 flex items-center justify-center text-amber-400 font-black font-serif text-2xl shadow-sm">
                વે
              </div>
              <div>
                <h4 className="text-white font-extrabold text-base leading-tight">
                  {lang === "gu" ? "વેજાગામ ગ્રામ પંચાયત" : "Vejagam Gram Panchayat"}
                </h4>
                <p className="text-[11px] text-slate-400 font-medium">
                  {lang === "gu" ? "રાજકોટ તાલુકો, ગુજરાત" : "Rajkot Taluka, Gujarat"}
                </p>
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed font-normal">
              {t("footer.builtWith")}
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-[11px] text-slate-300">
              <ShieldCheck size={14} className="text-emerald-400 shrink-0" />
              <span>
                {lang === "gu"
                  ? "રાષ્ટ્રીય ડિજિટલ માપદંડો અને GIGW 3.0 મુજબ સંચાલિત"
                  : "National Web Standards & GIGW 3.0 Compliant"}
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
                <Link to="/village" className="hover:text-white transition hover:underline">
                  {t("nav.village")}
                </Link>
              </li>
              <li>
                <Link to="/problems" className="hover:text-white transition hover:underline">
                  {t("nav.problems")}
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
                  <span>{lang === "gu" ? "માહિતી અધિકાર (RTI Act 2005)" : "RTI Act 2005 Proactive Disclosure"}</span>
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
                  <span>Gujarat SWAGAT Portal</span>
                </a>
              </li>
              <li>
                <Link to="/admin" className="hover:text-amber-300 transition flex items-center gap-1.5 text-slate-400 hover:underline">
                  <Shield size={13} />
                  {t("nav.admin")}
                </Link>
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
                <span>Vejagam Gram Panchayat Bhavan, Babra / Rajkot Taluka, Gujarat</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={16} className="shrink-0 text-amber-400" />
                <span>panchayat@vejagam.org</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={16} className="shrink-0 text-amber-400" />
                <span>Talati / Mantri Office: +91-281-XXXXXXX</span>
              </li>
            </ul>
          </div>
        </div>

        {/* 3. Official National Portals Strip (GIGW 3.0 Mandate) */}
        <div className="border-t border-white/10 mt-10 pt-6">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-[11px] text-slate-400">
            <span className="font-bold text-slate-300">
              {lang === "gu" ? "અધિકૃત સરકારી પોર્ટલ્સ:" : "Official Government Portals:"}
            </span>
            <a
              href="https://india.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-amber-300 transition hover:underline"
            >
              National Portal of India (india.gov.in)
            </a>
            <span className="text-slate-600">•</span>
            <a
              href="https://digitalindia.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-amber-300 transition hover:underline"
            >
              Digital India
            </a>
            <span className="text-slate-600">•</span>
            <a
              href="https://panchayat.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-amber-300 transition hover:underline"
            >
              Ministry of Panchayati Raj
            </a>
            <span className="text-slate-600">•</span>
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
        <div className="border-t border-white/10 mt-6 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] text-slate-400">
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

          <div className="flex items-center gap-4 text-slate-400 font-mono">
            <span>
              {t("footer.lastUpdated")}: 17 Nov 2026
            </span>
            <span>•</span>
            <span>Visitors: 28,490</span>
          </div>
        </div>

        <div className="text-center text-[10px] text-slate-500 mt-6 font-medium">
          © 2026 Vejagam Gram Panchayat. Website Content Managed by Gram Panchayat Vejagam, Department of Panchayats, Rural Housing and Rural Development, Government of Gujarat.
        </div>
      </div>
    </footer>
  );
};
