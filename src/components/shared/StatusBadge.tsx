import React from "react";
import type { BadgeLevel } from "../../types";
import { useTranslation } from "react-i18next";
import {
  Clock,
  CheckCircle2,
  FileText,
  Banknote,
  CheckCheck,
  AlertCircle,
  ShieldCheck,
} from "lucide-react";

interface StatusConfig {
  bg: string;
  text: string;
  border: string;
  icon: React.ReactNode;
  pulse?: boolean;
}

const badgeConfig: Record<BadgeLevel, StatusConfig> = {
  reported: {
    bg: "bg-slate-100",
    text: "text-slate-800",
    border: "border-slate-300",
    icon: <AlertCircle size={14} className="text-slate-700 shrink-0" aria-hidden="true" />,
    pulse: false,
  },
  verified: {
    bg: "bg-sky-50",
    text: "text-sky-900",
    border: "border-sky-300",
    icon: <CheckCircle2 size={14} className="text-sky-700 shrink-0" aria-hidden="true" />,
    pulse: false,
  },
  endorsed: {
    bg: "bg-amber-50",
    text: "text-amber-950",
    border: "border-amber-300",
    icon: <ShieldCheck size={14} className="text-amber-800 shrink-0" aria-hidden="true" />,
    pulse: false,
  },
  filed: {
    bg: "bg-orange-50",
    text: "text-orange-950",
    border: "border-orange-300",
    icon: <FileText size={14} className="text-orange-800 shrink-0" aria-hidden="true" />,
    pulse: true,
  },
  funded: {
    bg: "bg-teal-50",
    text: "text-teal-950",
    border: "border-teal-300",
    icon: <Banknote size={14} className="text-teal-800 shrink-0" aria-hidden="true" />,
    pulse: false,
  },
  resolved: {
    bg: "bg-emerald-50",
    text: "text-emerald-950",
    border: "border-emerald-400",
    icon: <CheckCheck size={14} className="text-emerald-800 shrink-0" aria-hidden="true" />,
    pulse: false,
  },
};

interface StatusBadgeProps {
  status: BadgeLevel;
  size?: "sm" | "md" | "lg";
  showIcon?: boolean;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  size = "md",
  showIcon = true,
}) => {
  const { t } = useTranslation();
  const config = badgeConfig[status] || badgeConfig.reported;

  const sizeClasses = {
    sm: "text-xs px-2.5 py-1 gap-1.5 font-bold",
    md: "text-xs px-3 py-1.5 gap-2 font-bold",
    lg: "text-sm px-4 py-2 gap-2 font-extrabold",
  };

  const statusLabel = t(`problems.${status}`);

  return (
    <span
      className={`inline-flex items-center rounded-full border shadow-2xs transition-colors ${config.bg} ${config.text} ${config.border} ${sizeClasses[size]}`}
      role="status"
      aria-label={`Status: ${statusLabel}`}
    >
      {showIcon && (
        <span className="relative flex items-center justify-center">
          {config.pulse && (
            <span className="absolute w-2 h-2 rounded-full bg-orange-500 opacity-60 animate-ping" />
          )}
          {config.icon}
        </span>
      )}
      <span>{statusLabel}</span>
    </span>
  );
};
