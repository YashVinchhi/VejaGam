import React from "react";
import type { BadgeLevel } from "../../types";
import { useTranslation } from "react-i18next";
import {
  Clock,
  CheckCircle,
  FileText,
  DollarSign,
  CheckCheck,
  AlertCircle,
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
    icon: <AlertCircle size={13} className="text-slate-600" />,
    pulse: true,
  },
  verified: {
    bg: "bg-sky-50",
    text: "text-sky-800",
    border: "border-sky-300",
    icon: <CheckCircle size={13} className="text-sky-600" />,
  },
  endorsed: {
    bg: "bg-emerald-50",
    text: "text-emerald-800",
    border: "border-emerald-300",
    icon: <CheckCheck size={13} className="text-emerald-600" />,
  },
  filed: {
    bg: "bg-orange-50",
    text: "text-orange-800",
    border: "border-orange-300",
    icon: <FileText size={13} className="text-orange-600" />,
    pulse: true,
  },
  funded: {
    bg: "bg-purple-50",
    text: "text-purple-800",
    border: "border-purple-300",
    icon: <DollarSign size={13} className="text-purple-600" />,
  },
  resolved: {
    bg: "bg-emerald-100",
    text: "text-emerald-950 font-bold",
    border: "border-emerald-400",
    icon: <CheckCheck size={14} className="text-emerald-700 font-bold" />,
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
    sm: "text-[11px] px-2.5 py-0.5 gap-1",
    md: "text-xs px-3 py-1 gap-1.5",
    lg: "text-sm px-3.5 py-1.5 gap-2 font-bold",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full font-semibold border shadow-2xs transition-all ${config.bg} ${config.text} ${config.border} ${sizeClasses[size]}`}
      role="status"
      aria-label={`Status: ${status}`}
    >
      {showIcon && (
        <span className="relative flex items-center justify-center">
          {config.pulse && (
            <span className="absolute w-2 h-2 rounded-full bg-current opacity-40 animate-ping" />
          )}
          {config.icon}
        </span>
      )}
      <span>{t(`problems.${status}`)}</span>
    </span>
  );
};
