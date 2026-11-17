import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import {
  FileText,
  Users,
  DollarSign,
  Clock,
  ShieldCheck,
  Heart,
  ArrowRight,
} from "lucide-react";
import type { Project } from "../../types";
import { StatusBadge } from "./StatusBadge";
import { useToast } from "../../context/ToastContext";

interface ProjectCardProps {
  project: Project;
  showActions?: boolean;
  onOpenPack?: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  showActions = true,
  onOpenPack,
}) => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language as "gu" | "en";
  const { showToast } = useToast();

  const [endorsed, setEndorsed] = useState(false);
  const [endorseCount, setEndorseCount] = useState(Math.floor(project.beneficiaries / 12) || 28);
  const [bouncing, setBouncing] = useState(false);

  const handleEndorse = () => {
    if (endorsed) {
      setEndorsed(false);
      setEndorseCount((c) => c - 1);
    } else {
      setEndorsed(true);
      setEndorseCount((c) => c + 1);
      setBouncing(true);
      setTimeout(() => setBouncing(false), 600);
      showToast(
        lang === "gu"
          ? `પ્રોજેક્ટ "${project.title[lang]}" ને તમારો ટેકો નોંધાયો છે!`
          : `Your endorsement recorded for "${project.title[lang]}"!`,
        "success"
      );
    }
  };

  return (
    <div className="bg-white rounded-lg border border-slate-200 shadow-sm flex flex-col justify-between overflow-hidden group hover:border-[#0b2545] transition-all">
      <div className="p-5 sm:p-6">
        {/* Top Header */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <h3 className="text-base sm:text-lg font-extrabold text-[#0b2545] leading-snug group-hover:text-orange-700 transition">
            {project.title[lang]}
          </h3>
          <StatusBadge status={project.status} size="sm" />
        </div>

        {/* Outcome Description */}
        <p className="text-slate-600 text-xs sm:text-sm mb-4 leading-relaxed line-clamp-2">
          {project.outcome[lang]}
        </p>

        {/* Progress Bar (Funded / Progress) */}
        <div className="mb-4">
          <div className="flex items-center justify-between text-xs font-bold mb-1.5">
            <span className="text-slate-500">{lang === "gu" ? "પ્રગતિ અને ભંડોળ" : "Execution Progress"}</span>
            <span className="text-[#0b2545] font-mono font-extrabold">{project.fundedPercent}%</span>
          </div>
          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-orange-600 to-amber-500 rounded-full transition-all duration-700"
              style={{ width: `${project.fundedPercent}%` }}
            />
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 gap-2.5 text-xs mb-2 bg-slate-50 p-3 rounded-lg border border-slate-200">
          <div>
            <span className="text-slate-400 block text-[10px] font-bold uppercase">{t("help.peopleHelped")}</span>
            <span className="font-extrabold text-slate-900 text-sm font-mono">
              {project.beneficiaries.toLocaleString()}
            </span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px] font-bold uppercase">{t("help.costRange")}</span>
            <span className="font-extrabold text-blue-900 text-sm">
              {project.costRange}
            </span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px] font-bold uppercase">{t("help.timeline")}</span>
            <span className="font-bold text-slate-700 truncate block">
              {project.timeline}
            </span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px] font-bold uppercase">{t("help.partner")}</span>
            <span className="font-bold text-slate-700 truncate block">
              {project.implementingPartner}
            </span>
          </div>
        </div>
      </div>

      {/* Action Footer (Fitts's Law: Ergonomic touch targets >= 44px; Von Restorff: Clear primary button) */}
      {showActions && (
        <div className="px-5 pb-5 pt-3.5 flex items-center justify-between gap-2 border-t border-slate-100">
          <button
            type="button"
            onClick={handleEndorse}
            className={`min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition ${
              endorsed
                ? "bg-rose-50 text-rose-700 border border-rose-300 shadow-xs"
                : "bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200"
            }`}
          >
            <Heart
              size={15}
              className={`${endorsed ? "fill-rose-500 text-rose-500" : "text-slate-400"} ${
                bouncing ? "animate-heart-pulse" : ""
              }`}
            />
            <span>{endorseCount}</span>
            <span className="hidden sm:inline">
              {lang === "gu" ? "ટેકો" : "Back"}
            </span>
          </button>

          <div className="flex items-center gap-2">
            {onOpenPack && (
              <button
                type="button"
                onClick={() => onOpenPack(project)}
                className="btn-secondary text-xs px-3.5 py-2 min-h-[44px] rounded-lg"
              >
                <FileText size={14} className="mr-1 text-slate-700" />
                <span>{lang === "gu" ? "પ્રોજેક્ટ પેક" : "Pack"}</span>
              </button>
            )}

            <Link
              to={`/problems/${project.problemId}`}
              className="von-restorff-primary text-xs px-4 py-2 min-h-[44px] rounded-lg inline-flex items-center gap-1 font-bold shadow-xs"
            >
              <span>{lang === "gu" ? "વિગત જુઓ" : "Inspect"}</span>
              <ArrowRight size={13} className="ml-1" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};
