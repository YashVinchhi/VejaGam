import React from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import type { Project } from "../../types";
import { StatusBadge } from "./StatusBadge";

interface ProjectCardProps {
  project: Project;
  showActions?: boolean;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, showActions = true }) => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language as "gu" | "en";

  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow">
      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-lg font-semibold text-gray-900">
            {project.title[lang]}
          </h3>
          <StatusBadge status={project.status} size="sm" />
        </div>
        <p className="text-gray-600 text-sm mb-4">{project.outcome[lang]}</p>
        <div className="grid grid-cols-2 gap-3 text-sm mb-4">
          <div className="flex flex-col">
            <span className="text-gray-500 text-xs">{t("help.peopleHelped")}</span>
            <span className="font-semibold text-gray-800">{project.beneficiaries.toLocaleString()}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-gray-500 text-xs">{t("help.costRange")}</span>
            <span className="font-semibold text-gray-800">{project.costRange}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-gray-500 text-xs">{t("help.timeline")}</span>
            <span className="font-semibold text-gray-800">{project.timeline}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-gray-500 text-xs">{t("help.partner")}</span>
            <span className="font-semibold text-gray-800">{project.implementingPartner}</span>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mb-4">
          <div className="flex justify-between text-xs text-gray-500 mb-1">
            <span>{t("home.progress")}</span>
            <span>{project.fundedPercent}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-primary-600 h-2 rounded-full transition-all"
              style={{ width: `${Math.max(project.fundedPercent, 2)}%` }}
            />
          </div>
        </div>

        {showActions && (
          <div className="flex gap-2">
            <Link
              to={`/help#${project.id}`}
              className="flex-1 bg-primary-700 text-white text-center py-2 px-4 rounded-lg text-sm font-medium hover:bg-primary-800 transition-colors"
            >
              {t("help.supportProject")}
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};
