import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, type LucideIcon } from "lucide-react";
import { useTranslation } from "react-i18next";

interface ActionItem {
  label: string;
  to: string;
  icon?: LucideIcon;
}

interface NextStepBannerProps {
  title: string;
  subtitle?: string;
  primaryAction: ActionItem;
  secondaryAction?: ActionItem;
  className?: string;
}

export const NextStepBanner: React.FC<NextStepBannerProps> = ({
  title,
  subtitle,
  primaryAction,
  secondaryAction,
  className = "",
}) => {
  const { i18n } = useTranslation();
  const PrimaryIcon = primaryAction.icon || ArrowRight;
  const SecondaryIcon = secondaryAction?.icon;

  return (
    <section
      aria-label={i18n.language === "gu" ? "આગળના પગલાં" : "Next Steps"}
      className={`bg-gradient-to-r from-slate-900 via-slate-800 to-[#070f1e] text-white rounded-3xl p-6 sm:p-8 border border-slate-700/60 shadow-lg mt-12 ${className}`}
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1.5 max-w-3xl">
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-orange-400">
            આગળનું પગલું / Next Step
          </span>
          <h2 className="text-lg sm:text-2xl font-black text-white tracking-tight">
            {title}
          </h2>
          {subtitle && (
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
              {subtitle}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Link
            to={primaryAction.to}
            className="btn-primary text-xs sm:text-sm font-bold py-3 px-6 shadow-md inline-flex items-center gap-2 group"
          >
            <span>{primaryAction.label}</span>
            <PrimaryIcon size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>

          {secondaryAction && (
            <Link
              to={secondaryAction.to}
              className="px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-bold border border-white/15 transition inline-flex items-center gap-2 min-h-[44px]"
            >
              {SecondaryIcon && <SecondaryIcon size={16} className="text-slate-300" />}
              <span>{secondaryAction.label}</span>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
};
