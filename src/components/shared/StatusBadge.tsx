import React from "react";
import type { BadgeLevel } from "../../types";
import { useTranslation } from "react-i18next";

const badgeConfig: Record<BadgeLevel, { color: string; icon: string }> = {
  reported: { color: "bg-gray-500", icon: "○" },
  verified: { color: "bg-blue-500", icon: "◉" },
  endorsed: { color: "bg-green-500", icon: "✓" },
  filed: { color: "bg-orange-500", icon: "▸" },
  funded: { color: "bg-purple-500", icon: "★" },
  resolved: { color: "bg-green-800", icon: "✔" },
};

interface StatusBadgeProps {
  status: BadgeLevel;
  size?: "sm" | "md" | "lg";
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, size = "md" }) => {
  const { t } = useTranslation();
  const config = badgeConfig[status];
  const sizeClasses = {
    sm: "text-xs px-2 py-0.5",
    md: "text-sm px-3 py-1",
    lg: "text-base px-4 py-1.5",
  };

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full text-white font-medium ${config.color} ${sizeClasses[size]}`}
      role="status"
      aria-label={`Status: ${status}`}
    >
      <span aria-hidden="true">{config.icon}</span>
      {t(`problems.${status}`)}
    </span>
  );
};
